import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtemp, readFile, readdir } from 'node:fs/promises'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { join, normalize, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { extractFile, listPackage } from '@electron/asar'
import { chromium } from 'playwright-core'

const build = resolve('dist/win-unpacked')
const archive = join(build, 'resources/app.asar')
const telemetryEndpoint =
  /(?:us|eu)\.i\.posthog\.com|orca\.dev\/(?:v1\/feedback|diagnostics\/token)/
const entries = listPackage(archive).map((entry) => entry.replaceAll('\\', '/').replace(/^\//, ''))
const mainChunks = entries.filter((entry) => entry.startsWith('out/main/') && entry.endsWith('.js'))
assert(mainChunks.includes('out/main/index.js'))
for (const chunk of mainChunks) {
  assert.doesNotMatch(
    extractFile(archive, normalize(chunk)).toString('utf8'),
    telemetryEndpoint,
    chunk
  )
}

const profile = await mkdtemp(join(tmpdir(), 'orca-privacy-smoke-'))
const log = join(profile, 'network.json')
const probe = createServer()
probe.listen(0, '127.0.0.1')
await once(probe, 'listening')
const port = probe.address().port
await new Promise((resolveClose) => probe.close(resolveClose))
const child = spawn(
  join(build, 'Orca.exe'),
  [
    `--user-data-dir=${profile}`,
    `--log-net-log=${log}`,
    '--remote-debugging-address=127.0.0.1',
    `--remote-debugging-port=${port}`
  ],
  { windowsHide: true, env: { ...process.env, ORCA_BACKGROUND_LAUNCH: '1' }, stdio: 'inherit' }
)
const closed = once(child, 'exit')
let browser
try {
  const deadline = Date.now() + 120_000
  while (!browser && Date.now() < deadline && child.exitCode === null) {
    try {
      browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`, { timeout: 3000 })
    } catch {}
    if (!browser) {
      await delay(500)
    }
  }
  assert(browser, 'Packaged Orca did not start its debugging endpoint')
  let page
  while (!page && Date.now() < deadline) {
    for (const candidate of browser.contexts().flatMap((context) => context.pages())) {
      const ready = await candidate
        .evaluate(async () => Boolean(await window.api?.telemetryGetConsentState?.()))
        .catch(() => false)
      if (ready) {
        page = candidate
        break
      }
    }
    if (!page) {
      await delay(500)
    }
  }
  assert(page, 'Packaged Orca did not finish registering the desktop privacy controls')
  const result = await page.evaluate(async () => {
    await window.api.telemetrySetOptIn(true)
    return {
      consent: await window.api.telemetryGetConsentState(),
      captured: await window.api.telemetryTrack('telemetry_opted_in', { via: 'settings' }),
      stats: await window.api.stats.getSummary(),
      feedback: await window.api.feedback.submit({
        feedback: 'synthetic privacy check',
        githubLogin: null,
        githubEmail: null
      })
    }
  })
  assert.equal(result.consent.effective, 'disabled')
  assert.equal(result.captured, false)
  assert.deepEqual(result.stats, {
    totalAgentsSpawned: 0,
    totalPRsCreated: 0,
    totalAgentTimeMs: 0,
    firstEventAt: null
  })
  assert.equal(result.feedback.ok, false)
  void page.evaluate(() => window.api.app.quit()).catch(() => {})
  const timeout = setTimeout(() => child.kill(), 60_000)
  try {
    assert.equal((await closed)[0], 0)
  } finally {
    clearTimeout(timeout)
  }
  const netLog = JSON.parse(await readFile(log, 'utf8'))
  assert(netLog.events.length > 0, 'Empty Chromium network log')
  assert.doesNotMatch(JSON.stringify(netLog.events), telemetryEndpoint)
  const files = await readdir(profile, { recursive: true })
  assert(
    !files.some((file) => /(?:^|[\\/])orca-(?:stats|usage-worktree-history)\.json$/.test(file))
  )
  console.log('Packaged privacy controls, Chromium startup traffic and profile files checked.')
} finally {
  await browser?.close().catch(() => {})
  if (child.exitCode === null) {
    child.kill()
  }
}
