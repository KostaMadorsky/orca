import { expect, it } from 'vitest'
import { uploadBundle } from './diagnostic-bundle-upload'

it('rejects submissions even when a caller supplies an endpoint', async () => {
  await expect(
    uploadBundle({
      tokenEndpoint: 'http://127.0.0.1',
      bundleSubmissionId: 'example',
      payload: 'example'
    })
  ).rejects.toThrow('disabled in the local-only build')
})
