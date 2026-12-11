import { expect, it } from 'vitest'
import { getOrcaCloudAuthConfig, isOrcaCloudDevAuthEnabled } from './profile-cloud-auth-config'

it('refuses cloud accounts for packaged and development builds, including endpoint overrides', () => {
  const overrides = {
    ORCA_CLOUD_API_URL: 'https://example.invalid',
    ORCA_CLOUD_CLIENT_ID: 'test',
    ORCA_CLOUD_DEV_AUTH: '1'
  }
  for (const packaged of [true, false]) {
    expect(getOrcaCloudAuthConfig(overrides, packaged)).toMatchObject({ configured: false })
    expect(isOrcaCloudDevAuthEnabled(overrides, packaged)).toBe(false)
  }
})
