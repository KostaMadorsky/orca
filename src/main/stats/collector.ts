import type { StatsSummary } from '../../shared/diagnostics/process-stats-types'
import type { StatsEvent } from './types'

export class StatsCollector {
  onAgentStarted(_listener: (totalAgentsSpawned: number) => void): () => void {
    return () => {}
  }

  getTotalAgentsSpawned(): number {
    return 0
  }
  record(_event: StatsEvent): void {}
  onAgentStart(_key: string, _at: number, _repoId?: string, _worktreeId?: string): void {}
  onAgentStop(_key: string, _at: number): void {}
  hasCountedPR(_url: string): boolean {
    return false
  }

  getSummary(): StatsSummary {
    return { totalAgentsSpawned: 0, totalPRsCreated: 0, totalAgentTimeMs: 0, firstEventAt: null }
  }

  flush(): void {}
  async flushAsync(): Promise<void> {}
}
