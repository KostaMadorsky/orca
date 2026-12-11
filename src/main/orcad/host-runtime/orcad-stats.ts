import { StatsCollector } from '../../stats/collector'

export function startOrcadStats(): StatsCollector {
  return new StatsCollector()
}
