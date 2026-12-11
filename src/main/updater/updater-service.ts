import type { BrowserWindow } from 'electron'
import type {
  LinuxPackageInstallInstructions,
  UpdateCheckOptions,
  UpdateStatus
} from '../../shared/updater/update-status-types'
import type {
  RemoteServerUpdateInstallOptions,
  RemoteServerUpdateInstallResult,
  RemoteServerUpdaterSnapshot,
  RemoteServerUpdateSupport
} from '../../shared/remote-runtime/host-catalog/remote-server-update'
import type { ReleaseBuild, ReleaseChannel } from '../../shared/updater/release-channel'
import type { ReleaseBuildListOptions } from './releases/updater-release-build-cache'
import type { UpdaterSetupOptions } from './lifecycle/updater-setup'
import type { UpdateInstallMode } from './lifecycle/updater-state'
import { app } from 'electron'

export function resolveUpdateInstallMode(isServeMode: boolean): UpdateInstallMode {
  return isServeMode ? 'unsupported-headless-serve' : 'interactive'
}

export function getUpdateStatus(): UpdateStatus {
  return { state: 'idle' }
}

export function getRemoteServerUpdateSupport(): RemoteServerUpdateSupport {
  return {
    installMode: 'unsupported-headless-serve',
    automatic: false,
    reason: 'disabled-by-host-policy'
  }
}

export function getRemoteServerUpdaterSnapshot(runtimeId: string): RemoteServerUpdaterSnapshot {
  return {
    appVersion: app.getVersion(),
    runtimeId,
    support: getRemoteServerUpdateSupport(),
    status: getUpdateStatus()
  }
}

export function checkForRemoteServerUpdate(
  runtimeId: string,
  _options?: UpdateCheckOptions
): RemoteServerUpdaterSnapshot {
  return getRemoteServerUpdaterSnapshot(runtimeId)
}

export function downloadRemoteServerUpdate(runtimeId: string): RemoteServerUpdaterSnapshot {
  return getRemoteServerUpdaterSnapshot(runtimeId)
}

export function installRemoteServerUpdate(
  _runtimeId: string,
  _options?: RemoteServerUpdateInstallOptions
): RemoteServerUpdateInstallResult {
  throw new Error('Updates are disabled in the local-only build.')
}

export function checkForUpdates(): void {}

export function checkForUpdatesFromMenu(_options?: UpdateCheckOptions): void {}

export function applyAutomaticUpdatesSetting(): void {}

export function downloadUpdate(): void {}

export function quitAndInstall(): void {}

export async function snoozeRequiredUpdate(): Promise<void> {}

export function isQuittingForUpdate(): boolean {
  return false
}

export function isNativeUpdateInstallUnderWay(): boolean {
  return false
}

export function applyTeamPolicyBeforeQuit(): void {}

export async function getLinuxPackageInstallInstructions(): Promise<LinuxPackageInstallInstructions> {
  throw new Error('Updates are disabled in the local-only build.')
}

export async function showLinuxPackage(): Promise<void> {}

export async function listAvailableReleaseBuilds(
  _channel: ReleaseChannel,
  _options?: ReleaseBuildListOptions
): Promise<ReleaseBuild[]> {
  return []
}

export function dismissNudge(): void {}

export function dismissAvailableUpdate(): void {}

export function setupAutoUpdater(
  _mainWindow: BrowserWindow | null,
  _opts?: UpdaterSetupOptions
): void {}
