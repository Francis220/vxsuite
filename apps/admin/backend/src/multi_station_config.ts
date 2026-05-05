import { readFileSync } from 'node:fs';
import {
  BooleanEnvironmentVariableName,
  isFeatureFlagEnabled,
} from '@votingworks/utils';

const LOCAL_ETHERNET_STATE_PATH = '/vx/config/local-ethernet-state';

/**
 * Multi-station adjudication is enabled only when both:
 *   1. The REACT_APP_VX_ENABLE_MULTI_STATION_ADMIN feature flag is set, AND
 *   2. /vx/config/local-ethernet-state exists with the content "enable".
 *
 * The file lets ops toggle the feature on a built machine without a rebuild —
 * editing the file and rebooting picks up the new value at process start.
 */
export function isMultiStationAdjudicationEnabled(): boolean {
  if (
    !isFeatureFlagEnabled(
      BooleanEnvironmentVariableName.ENABLE_MULTI_STATION_ADMIN
    )
  ) {
    return false;
  }
  try {
    return readFileSync(LOCAL_ETHERNET_STATE_PATH, 'utf-8').trim() === 'enable';
  } catch {
    return false;
  }
}
