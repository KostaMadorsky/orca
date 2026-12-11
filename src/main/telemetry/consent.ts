import type { GlobalSettings } from '../../shared/settings/global-settings-types'
import type { TelemetryConsentState } from '../../shared/telemetry/telemetry-consent-types'

export type ConsentState = TelemetryConsentState

export function resolveConsent(_settings: GlobalSettings): ConsentState {
  return { effective: 'disabled', reason: 'orca_disabled' }
}

export function isBeforeSharingResumed(
  _telemetry: GlobalSettings['telemetry'] | undefined,
  _day: string
): boolean {
  return true
}
