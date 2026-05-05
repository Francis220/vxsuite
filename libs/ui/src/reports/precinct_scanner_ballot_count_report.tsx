import {
  BatchInfo,
  ElectionDefinition,
  PollsSuspensionTransitionType,
  PrecinctSelection,
} from '@votingworks/types';
import styled, { ThemeProvider } from 'styled-components';
import { BatchSummaryTable } from './batch_summary_table';
import { PrecinctScannerReportHeader } from './precinct_scanner_report_header';
import { printedReportThemeFn, PrintedReport } from './layout';

const Contents = styled.div`
  padding-top: 2em;
`;

const CountLine = styled.p`
  font-size: 1.5em;
  margin: 0 0 1.5em;
`;

interface Props {
  electionDefinition: ElectionDefinition;
  electionPackageHash: string;
  pollingPlaceId?: string;
  precinctSelection?: PrecinctSelection;
  totalBallotsScanned: number;
  mostRecentBatchCount?: number;
  batches: BatchInfo[];
  pollsTransition: PollsSuspensionTransitionType;
  pollsTransitionedTime: number;
  reportPrintedTime: number;
  isLiveMode: boolean;
  precinctScannerMachineId: string;
}

export function PrecinctScannerBallotCountReport({
  electionDefinition,
  electionPackageHash,
  pollingPlaceId,
  precinctSelection,
  totalBallotsScanned,
  mostRecentBatchCount,
  batches,
  pollsTransition,
  pollsTransitionedTime,
  reportPrintedTime,
  isLiveMode,
  precinctScannerMachineId,
}: Props): JSX.Element {
  return (
    <ThemeProvider theme={printedReportThemeFn}>
      <PrintedReport data-testid="ballot-count-report">
        <PrecinctScannerReportHeader
          electionDefinition={electionDefinition}
          electionPackageHash={electionPackageHash}
          pollingPlaceId={pollingPlaceId}
          precinctSelection={precinctSelection}
          pollsTransition={pollsTransition}
          isLiveMode={isLiveMode}
          pollsTransitionedTime={pollsTransitionedTime}
          reportPrintedTime={reportPrintedTime}
          precinctScannerMachineId={precinctScannerMachineId}
        />
        <Contents>
          <CountLine>
            Total Sheets Scanned Count: {totalBallotsScanned}
          </CountLine>
          {mostRecentBatchCount !== undefined && (
            <CountLine>
              Most Recent Batch Scan Count: {mostRecentBatchCount}
            </CountLine>
          )}
          <BatchSummaryTable batches={batches} />
        </Contents>
      </PrintedReport>
    </ThemeProvider>
  );
}
