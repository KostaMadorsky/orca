import type { AutomationUsageClient } from '../../shared/backend/backend-service-contract'

export function createDisabledUsageClients(): {
  claudeUsage: AutomationUsageClient
  codexUsage: AutomationUsageClient
} {
  const client: AutomationUsageClient = {
    async getAutomationRunUsage() {
      throw new Error('Usage collection is disabled in this build.')
    }
  }
  return { claudeUsage: client, codexUsage: client }
}
