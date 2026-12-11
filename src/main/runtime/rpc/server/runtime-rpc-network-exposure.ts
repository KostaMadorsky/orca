import { RuntimeRpcLifecycle } from './runtime-rpc-lifecycle'
import { WS_BIND_HOST_LOOPBACK } from './runtime-rpc-pairing-types'

export class RuntimeRpcNetworkExposure extends RuntimeRpcLifecycle {
  getNetworkExposureBindHost(): string {
    return WS_BIND_HOST_LOOPBACK
  }

  getBoundWebSocketHost(): string | null {
    return this.wsBoundHost
  }

  async ensureNetworkExposure(): Promise<void> {
    throw new Error('Network pairing is disabled in the local-only build.')
  }
}
