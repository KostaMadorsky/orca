import { ipcMain } from 'electron'
import type { Store } from '../persistence/loading-store/store'

export function registerTelemetryHandlers(_store: Store): void {
  ipcMain.handle('telemetry:assignBrowserExtensionsBanner', () => ({ status: 'not_enrolled' }))
  ipcMain.handle('telemetry:track', () => false)
  ipcMain.handle('telemetry:setOptIn', () => {})
  ipcMain.handle('telemetry:acknowledgeBanner', () => {})
  ipcMain.handle('telemetry:getConsentState', () => ({
    effective: 'disabled',
    reason: 'orca_disabled'
  }))
}
