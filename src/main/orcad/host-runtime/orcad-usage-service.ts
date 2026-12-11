import type { AutomationUsageClient } from '../../../shared/backend/backend-service-contract'

export type OrcadUsageClients = {
  claudeUsage: AutomationUsageClient
  codexUsage: AutomationUsageClient
}

export { createDisabledUsageClients as installOrcadUsageService } from '../../usage/disabled-usage-clients'
