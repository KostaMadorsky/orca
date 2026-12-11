export type UploadBundleOptions = {
  readonly tokenEndpoint: string
  readonly payload: string
  readonly bundleSubmissionId: string
}

export type UploadBundleResult = {
  readonly ticketId: string
}

export type DeleteBundleOptions = {
  readonly tokenEndpoint: string
  readonly ticketId: string
}

export async function uploadBundle(_opts: UploadBundleOptions): Promise<UploadBundleResult> {
  throw new Error('Diagnostic uploads are disabled in the local-only build.')
}

export async function deleteBundle(_opts: DeleteBundleOptions): Promise<void> {
  throw new Error('Remote diagnostics are disabled in the local-only build.')
}
