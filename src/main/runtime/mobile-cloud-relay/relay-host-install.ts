import type { OrcaRuntimeRpcServer } from '../rpc/server/runtime-rpc'
import type { MobileRelayStatusPublisher } from '../../../shared/remote-runtime/relay/mobile-relay-status'

export type RelayHostOptions = {
  runtimeRpc: OrcaRuntimeRpcServer
  /** This host's own data folder, so the relay serves its own Orca account and keys. */
  userDataPath: string
  appVersion: string
  // App-owned fetchers must not run ahead of the persisted proxy.
  whenNetworkReady: Promise<unknown>
  /** Quitting or relaunching: nothing new starts. */
  isFenced: () => boolean
  onStatus: MobileRelayStatusPublisher
}

export type RelayHost = {
  /** A sign-in or account switch: retry a refused install and re-read who the relay serves. */
  accountChanged: () => void
  /** Before revoking: refuse installs until the next sign-in and tell paired phones it signed out. */
  signOutStarted: () => void
  /** Quit or relaunch: close now without looking like a sign-out. */
  fence: () => void
  /** Sleep can expire the token with no retry timer; wake is the recovery opportunity. */
  ensureLive: () => void
  /** Stops timers, for a host that stops without exiting. */
  stop: () => void
}

export function installRelayHost(_options: RelayHostOptions): RelayHost {
  const idle = () => {}
  return { accountChanged: idle, signOutStarted: idle, fence: idle, ensureLive: idle, stop: idle }
}
