import { ipcMain } from 'electron'
import type { OrcaRuntimeRpcServer } from '../runtime/rpc/server/runtime-rpc'
import type { DesktopPairingNotification } from '../../shared/remote-runtime/pairing/desktop-pairing-notification'
import type { MobileRelayStatusDetail } from '../../shared/remote-runtime/relay/mobile-relay-status'

const LAZY_MOBILE_CHANNELS = [
  'mobile:listNetworkInterfaces',
  'mobile:getPairingQR',
  'mobile:getRuntimePairingUrl',
  'mobile:listDevices',
  'mobile:listRuntimeAccessGrants',
  'mobile:revokeDevice',
  'mobile:revokeRuntimeAccess',
  'mobile:getWindowsFirewallStatus',
  'mobile:repairWindowsFirewall',
  'mobile:openWindowsNetworkSettings',
  'mobile:getRelayStatus'
] as const

export function registerLazyMobileHandlers(
  _rpcServer: OrcaRuntimeRpcServer,
  dependencies: {
    getRelayStatus: () => MobileRelayStatusDetail
    consumePendingUnpairedDeviceAuthFailure: (webContentsId: number) => boolean
    consumePendingPairingNotifications: (webContentsId: number) => DesktopPairingNotification[]
  }
): void {
  ipcMain.handle('mobile:consumePendingUnpairedDeviceAuthFailure', (event) => {
    if (event.sender.isDestroyed() || event.sender.getType() !== 'window') {
      return false
    }
    return dependencies.consumePendingUnpairedDeviceAuthFailure(event.sender.id)
  })
  ipcMain.handle('mobile:consumePendingPairingNotifications', (event) => {
    if (event.sender.isDestroyed() || event.sender.getType() !== 'window') {
      return []
    }
    return dependencies.consumePendingPairingNotifications(event.sender.id)
  })
  for (const channel of LAZY_MOBILE_CHANNELS) {
    ipcMain.handle(channel, () => {
      if (
        channel === 'mobile:listNetworkInterfaces' ||
        channel === 'mobile:listDevices' ||
        channel === 'mobile:listRuntimeAccessGrants'
      ) {
        return []
      }
      if (channel === 'mobile:getRelayStatus') {
        return dependencies.getRelayStatus()
      }
      throw new Error('Mobile pairing is disabled in the local-only build.')
    })
  }
}
