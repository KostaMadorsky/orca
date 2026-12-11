import { expect, it } from 'vitest'
import { createDisabledUsageClients } from '../usage/disabled-usage-clients'

it('declines usage collection for either agent', async () => {
  for (const client of Object.values(createDisabledUsageClients())) {
    await expect(
      client.getAutomationRunUsage({
        terminalSessionId: 'synthetic',
        worktreeId: 'repo',
        startedAt: 1,
        completedAt: 2
      })
    ).rejects.toThrow('Usage collection is disabled')
  }
})
