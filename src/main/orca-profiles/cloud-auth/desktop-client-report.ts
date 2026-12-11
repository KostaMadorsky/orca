import type { UpdateStatus } from '../../../shared/updater/update-status-types'
import type { OrcaCloudCapabilities } from '../../../shared/orca-profiles/orca-cloud-capabilities'
import type { OrcaCloudSessionIdentity } from '../cloud-session/profile-cloud-session-store'

export function setDesktopReportUpdateStatus(_read: () => UpdateStatus): void {}
export function collectAuthorizedDesktopReport(
  _capabilities: OrcaCloudCapabilities,
  _identity: OrcaCloudSessionIdentity | undefined
): Record<string, string> | undefined {
  return undefined
}
