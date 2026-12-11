import type * as events from '../../shared/telemetry/telemetry-event-classification'
import type { OptInVia } from '../../shared/telemetry/schemas/telemetry-property-schemas'
import type { Store } from '../persistence/loading-store/store'
import type { GlobalSettings } from '../../shared/settings/global-settings-types'

// Preserve the producer contract without creating identifiers, queues, timers or transports.
const TELEMETRY_ENABLED = false
export const isTelemetryEnabled = (): boolean => TELEMETRY_ENABLED
export const isTelemetryInitialized = (): boolean => true
export const telemetrySettings = (): GlobalSettings['telemetry'] | undefined => undefined
export function initTelemetry(_store: Store, _schedule: (start: () => void) => void): void {}
export function onTelemetryAvailable(_listener: () => void): () => void {
  return () => {}
}
export function track<N extends events.EventName>(_name: N, _props: events.EventProps<N>): boolean {
  return false
}
export async function setOptIn(_via: OptInVia, _optedIn: boolean): Promise<void> {}
export async function persistBannerAcknowledgeWithoutEmitting(): Promise<void> {}
export function trackAppOpenedOnce(): void {}
export async function shutdownTelemetry(): Promise<void> {}
