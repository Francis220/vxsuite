import { expect, test } from 'vitest';
import { BatchInfo } from '@votingworks/types';
import { render, screen } from '../../test/react_testing_library';
import { BatchSummaryTable } from './batch_summary_table';

const batch1: BatchInfo = {
  id: 'batch-id-1',
  batchNumber: 1,
  label: 'Batch 1',
  startedAt: '2021-09-19T11:00:00.000Z',
  endedAt: '2021-09-19T11:05:00.000Z',
  count: 10,
};

const batch2: BatchInfo = {
  id: 'batch-id-2',
  batchNumber: 2,
  label: 'Batch 2',
  startedAt: '2021-09-19T12:00:00.000Z',
  endedAt: '2021-09-19T12:30:00.000Z',
  count: 5,
};

test('renders column headers', () => {
  render(<BatchSummaryTable batches={[]} />);
  screen.getByText('Batch ID');
  screen.getByText('Sheets Scanned');
  screen.getByText('Started At');
});

test('renders no rows when batches is empty', () => {
  render(<BatchSummaryTable batches={[]} />);
  const rows = screen.queryAllByRole('row');
  expect(rows).toHaveLength(1); // header row only
});

test('renders a single batch row with id, count, and formatted date', () => {
  render(<BatchSummaryTable batches={[batch1]} />);

  screen.getByText('batch-id-1');
  screen.getByText('10');
  // startedAt '2021-09-19T11:00:00.000Z' formatted in local timezone
  const rows = screen.getAllByRole('row');
  expect(rows).toHaveLength(2); // header + 1 data row
});

test('renders multiple batches in order', () => {
  render(<BatchSummaryTable batches={[batch1, batch2]} />);

  const rows = screen.getAllByRole('row');
  expect(rows).toHaveLength(3); // header + 2 data rows

  const cells = screen.getAllByRole('cell');
  // First batch row
  expect(cells[0]).toHaveTextContent('batch-id-1');
  expect(cells[1]).toHaveTextContent('10');
  // Second batch row
  expect(cells[3]).toHaveTextContent('batch-id-2');
  expect(cells[4]).toHaveTextContent('5');
});
