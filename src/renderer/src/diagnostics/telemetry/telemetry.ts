import type {
  EventName,
  EventProps
} from '../../../../shared/telemetry/telemetry-event-classification'
import type { TelemetryConsentState } from '../../../../shared/telemetry/telemetry-consent-types'
export const PRIVACY_URL = 'https://orca.dev/docs/telemetry'

export function recordAdmittedTerminalUserInput(): void {}

export function track<N extends EventName>(_name: N, _props: EventProps<N>): void {}

export async function trackWithResult<N extends EventName>(
  _name: N,
  _props: EventProps<N>
): Promise<boolean | void> {
  return false
}

export async function setOptIn(_optedIn: boolean): Promise<void> {}

export async function getConsentState(): Promise<TelemetryConsentState> {
  return { effective: 'disabled', reason: 'orca_disabled' }
}

export async function acknowledgeBanner(): Promise<void> {}
