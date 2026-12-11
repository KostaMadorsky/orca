import type { ConnectorCloud } from '../../connector-cloud/connector-cloud'

export const isMainProcessCloudFenced = (): boolean => true
export function installMainProcessConnectorCloud(_serve: boolean): void {}
export function refreshSharedBotHosts(): void {}
export function mainProcessConnectorCloud(): ConnectorCloud | null {
  return null
}
export function fenceMainProcessCloudOnQuit(): void {}
export function connectMainProcessConnectorCloud(): void {}
