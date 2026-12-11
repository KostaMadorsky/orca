import { ipcMain, type BrowserWindow } from 'electron'
import type { Store } from '../../persistence/loading-store/store'
import type { SshConnectionStore } from '../../ssh/targets/ssh-connection-store'
import type { OrcaRuntimeService } from '../../runtime/orca-runtime'
import { SSH_APPLICATION_REQUESTS } from '../../ssh/application/ssh-application-requests'

export async function registerSshHandlers(
  _store: Store,
  _getMainWindow: () => BrowserWindow | null,
  _runtime?: OrcaRuntimeService,
  _hostInitialization?: Promise<void>
): Promise<void> {
  for (const channel of SSH_APPLICATION_REQUESTS) {
    ipcMain.removeHandler(channel)
    ipcMain.handle(channel, () => {
      if (channel === 'ssh:listRemovedTargetLabels') {
        return {}
      }
      if (channel.startsWith('ssh:list')) {
        return []
      }
      throw new Error('SSH is disabled in the local-only build.')
    })
  }
}

export function getSshConnectionStore(): SshConnectionStore | null {
  return null
}
