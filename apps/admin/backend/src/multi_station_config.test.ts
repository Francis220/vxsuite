import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import * as fs from 'node:fs';
import {
  BooleanEnvironmentVariableName,
  getFeatureFlagMock,
} from '@votingworks/utils';
import { isMultiStationAdjudicationEnabled } from './multi_station_config';

const featureFlagMock = getFeatureFlagMock();
vi.mock(import('@votingworks/utils'), async (importActual) => ({
  ...(await importActual()),
  isFeatureFlagEnabled: (flag: BooleanEnvironmentVariableName) =>
    featureFlagMock.isEnabled(flag),
}));

vi.mock('node:fs', () => ({
  readFileSync: vi.fn(),
}));

beforeEach(() => {
  featureFlagMock.resetFeatureFlags();
  vi.mocked(fs.readFileSync).mockReset();
});

afterEach(() => {
  featureFlagMock.resetFeatureFlags();
});

test('returns false when the env var feature flag is disabled', () => {
  vi.mocked(fs.readFileSync).mockReturnValue('enable');
  expect(isMultiStationAdjudicationEnabled()).toEqual(false);
  // File is never consulted because the env-var gate short-circuits.
  expect(fs.readFileSync).not.toHaveBeenCalled();
});

test('returns false when the env var is enabled but the file is missing', () => {
  featureFlagMock.enableFeatureFlag(
    BooleanEnvironmentVariableName.ENABLE_MULTI_STATION_ADMIN
  );
  vi.mocked(fs.readFileSync).mockImplementation(() => {
    throw Object.assign(new Error('ENOENT'), { code: 'ENOENT' });
  });
  expect(isMultiStationAdjudicationEnabled()).toEqual(false);
});

test('returns false when the file contents are not "enable"', () => {
  featureFlagMock.enableFeatureFlag(
    BooleanEnvironmentVariableName.ENABLE_MULTI_STATION_ADMIN
  );
  vi.mocked(fs.readFileSync).mockReturnValue('disable');
  expect(isMultiStationAdjudicationEnabled()).toEqual(false);

  vi.mocked(fs.readFileSync).mockReturnValue('something else');
  expect(isMultiStationAdjudicationEnabled()).toEqual(false);
});

test('returns true when the env var is enabled and the file says "enable"', () => {
  featureFlagMock.enableFeatureFlag(
    BooleanEnvironmentVariableName.ENABLE_MULTI_STATION_ADMIN
  );
  vi.mocked(fs.readFileSync).mockReturnValue('enable\n');
  expect(isMultiStationAdjudicationEnabled()).toEqual(true);
});
