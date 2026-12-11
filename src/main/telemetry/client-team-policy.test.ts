import { expect, it } from 'vitest'
import { isTelemetryEnabled, setOptIn, track } from './client'

it('cannot enable event capture through the settings API', async () => {
  await setOptIn('settings', true)
  expect(isTelemetryEnabled()).toBe(false)
  expect(track('telemetry_opted_in', { via: 'settings' })).toBe(false)
})
