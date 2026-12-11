import { expect, it } from 'vitest'
import { getDefaultSettings } from '../../shared/orca-profiles/constants'
import { resolveConsent } from './consent'

it('keeps a previously opted-in profile disabled', () => {
  const settings = getDefaultSettings('/home')
  expect(
    resolveConsent({
      ...settings,
      telemetry: { optedIn: true, installId: 'old-install', existedBeforeTelemetryRelease: true }
    })
  ).toEqual({ effective: 'disabled', reason: 'orca_disabled' })
})
