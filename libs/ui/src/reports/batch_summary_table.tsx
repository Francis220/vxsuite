import { BatchInfo } from '@votingworks/types';
import { formatFullDateTimeZone } from '@votingworks/utils';
import { DateTime } from 'luxon';
import styled from 'styled-components';
import { TD, TH } from '../table';
import { ReportTable } from './layout';

const Container = styled.div`
  margin-top: 2em;
  page-break-inside: avoid;
`;

const SectionTitle = styled.p`
  font-size: 1.5em;
  margin: 0 0 0.25em;
`;

const BatchTable = styled(ReportTable)`
  width: auto;
  text-align: left;

  & th,
  & td {
    padding: 0.25rem 0.5rem;
  }
`;

interface Props {
  batches: BatchInfo[];
}

export function BatchSummaryTable({ batches }: Props): JSX.Element {
  return (
    <Container>
      <SectionTitle>Batch Summary</SectionTitle>
      <BatchTable>
        <thead>
          <tr>
            <TH>Batch ID</TH>
            <TH narrow>Sheets Scanned</TH>
            <TH>Polls Opened / Resumed</TH>
            <TH>Polls Closed / Paused</TH>
          </tr>
        </thead>
        <tbody>
          {batches.map((batch) => (
            <tr key={batch.id}>
              <TD>{batch.id}</TD>
              <TD narrow>{batch.count}</TD>
              <TD>
                {formatFullDateTimeZone(DateTime.fromISO(batch.startedAt), {
                  includeSeconds: true,
                  includeWeekday: false,
                })}
              </TD>
              <TD>
                {batch.endedAt
                  ? formatFullDateTimeZone(DateTime.fromISO(batch.endedAt), {
                      includeSeconds: true,
                      includeWeekday: false,
                    })
                  : '—'}
              </TD>
            </tr>
          ))}
        </tbody>
      </BatchTable>
    </Container>
  );
}
