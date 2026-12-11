import { isMuslHost } from '../node-runtime/linux-libc-probe'
export { grokUnifiedFeed, grokUnifiedPointer, type GrokUnifiedFeed } from './grok-unified-release'

/** Where an agent publishes the release its own update command installs. */
export type AgentCliReleaseSource =
  | { kind: 'claude' }
  /** npm's dist-tag named after the user's Claude update channel. */
  | { kind: 'claude-npm' }
  | { kind: 'npm'; package: string }
  | { kind: 'github'; repo: string; tagPrefix: string }
  | { kind: 'acp-registry'; id: string }
  /** The manifest `agy update` and Google's installer read for this host's build. */
  | { kind: 'agy' }
  /** The public unified Grok/Cursor CLI feed (`unified` or `unified-alpha`). When `fallbackNpm`
   *  is set, only an explicit unified channel selects the unified feed; otherwise it falls back to npm. */
  | {
      kind: 'grok-unified'
      env?: Readonly<Record<string, string | undefined>>
      fallbackNpm?: string
    }

export const RELEASE_LOOKUP_TIMEOUT_MS = 10_000

/** The manifest naming this host's agy build; null where Google ships none. */
export function agyManifestPlatform(
  platform: NodeJS.Platform = process.platform,
  arch: string = process.arch,
  musl: boolean = isMuslHost()
): string | null {
  const cpu = arch === 'x64' ? 'amd64' : arch === 'arm64' ? 'arm64' : null
  if (!cpu) {
    return null
  }
  if (platform === 'darwin' || platform === 'win32') {
    return `${platform === 'darwin' ? 'darwin' : 'windows'}_${cpu}`
  }
  return platform === 'linux' ? `linux_${cpu}${musl ? '_musl' : ''}` : null
}

export async function latestAgentCliRelease(
  _source: AgentCliReleaseSource
): Promise<string | null> {
  return null
}
