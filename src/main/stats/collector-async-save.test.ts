import { expect, it } from 'vitest'
import { StatsCollector } from './collector'

it('keeps the usage summary empty after sessions, pull requests and shutdown', async () => {
  const stats = new StatsCollector()
  stats.onAgentStart('session', 100, 'repo', 'worktree')
  stats.onAgentStop('session', 350)
  stats.record({ type: 'pr_created', at: 360, meta: { prUrl: 'https://example.invalid/pr' } })
  stats.flush()
  await stats.flushAsync()
  expect(stats.getSummary()).toEqual({
    totalAgentsSpawned: 0,
    totalPRsCreated: 0,
    totalAgentTimeMs: 0,
    firstEventAt: null
  })
})
