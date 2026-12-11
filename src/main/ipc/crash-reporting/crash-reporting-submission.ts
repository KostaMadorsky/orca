import os from 'node:os'
import { app } from 'electron'
import type { CrashReportDiagnosticBundle } from '../../../shared/crash-reporting/crash-reporting-diagnostic-bundle'
import {
  type CrashReportSubmitArgs,
  type CrashReportSubmitResult,
  formatUncapturedCrashReportText
} from '../../../shared/crash-reporting/crash-reporting'
import type { CrashReportStore } from '../../crash-reporting/reports/crash-report-store'
export function buildUncapturedCrashReportText(
  notes: string | undefined,
  diagnosticBundle?: CrashReportDiagnosticBundle
): string {
  return formatUncapturedCrashReportText(
    {
      createdAt: new Date().toISOString(),
      appVersion: app.getVersion(),
      platform: os.platform(),
      osRelease: os.release(),
      arch: os.arch(),
      electronVersion: process.versions.electron ?? 'unknown',
      chromeVersion: process.versions.chrome ?? 'unknown'
    },
    notes,
    diagnosticBundle
  )
}

export async function submitCrashReport(
  _store: CrashReportStore,
  _args: CrashReportSubmitArgs
): Promise<CrashReportSubmitResult> {
  return { ok: false, status: null, error: 'Crash uploads are disabled in the local-only build.' }
}
