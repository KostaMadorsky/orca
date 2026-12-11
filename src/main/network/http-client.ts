import type { Session } from 'electron'
import type { NetworkProxySettings } from '../../shared/network/network-proxy'

/** Desktop uses Chromium session/proxy state and user agent; headless hosts use Node/environment defaults.
 * Callers must consume or cancel response bodies: unread undici bodies can crash the process. */

export type MainHttpClient = {
  fetch(url: string, init?: RequestInit): Promise<Response>
  /** Desktop only: route one request through `proxy` instead of the app-wide proxy policy. */
  fetchThroughProxy?(
    proxy: NetworkProxySettings,
    url: string,
    init?: RequestInit
  ): Promise<Response>
  /** Desktop only: fetch using an isolated partition with Orca's proxy + proxy-login policy applied. */
  fetchFromPartition?(
    partition: string,
    url: string,
    init?: RequestInit,
    proxy?: NetworkProxySettings
  ): Promise<Response>
  proxySession(): Session | null
  partitionSession?(partition: string): Session
}

const localHttpClient: MainHttpClient = {
  async fetch(url, init) {
    const target = new URL(url)
    if (
      !['http:', 'https:'].includes(target.protocol) ||
      !['127.0.0.1', '[::1]'].includes(target.hostname)
    ) {
      throw new Error('Local-only requests require a numeric loopback address.')
    }
    return globalThis.fetch(target.href, { ...init, redirect: 'error' })
  },
  proxySession: () => null
}

export function setMainHttpClient(_client: MainHttpClient | null): void {}

export function getMainHttpClient(): MainHttpClient {
  return localHttpClient
}

export function requirePartitionSession(partition: string, providerLabel: string): Session {
  const client = getMainHttpClient()
  if (!client.partitionSession) {
    throw new Error(
      `${providerLabel} usage from a session cookie needs the Orca desktop app and is not available on this server`
    )
  }
  return client.partitionSession(partition)
}
