import { BatchInfo } from '@votingworks/types';
import { formatFullDateTimeZone } from '@votingworks/utils';
import { DateTime } from 'luxon';
import styled from 'styled-components';
import { TD, TH } from '../table';
import { H2 } from '../typography';
import { ReportTable } from './layout';

const Container = styled.div`
  margin-top: 2em;
  page-break-inside: avoid;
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
      <H2>Batch Summary</H2>
      <BatchTable>
        <thead>
          <tr>
            <TH>Batch ID</TH>
            <TH narrow>Sheets Scanned</TH>
            <TH>Started At</TH>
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
                })}
              </TD>
            </tr>
          ))}
        </tbody>
      </BatchTable>
    </Container>
  );
}
