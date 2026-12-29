import { Scenario } from '../types';
import { FIRE_SCENARIOS, MEDICAL_SCENARIOS } from './scenariosFireMedical';
import { TRAFFIC_SCENARIOS, CRIME_SCENARIOS } from './scenariosTrafficCrime';
import {
  WATER_DISASTER_SCENARIOS,
  COMPREHENSIVE_SCENARIOS,
} from './scenariosWaterComprehensive';
import { WEATHER_TIME_SCENARIOS } from './scenariosWeatherTime';
import { SEASONAL_SCENARIOS } from './scenariosSeasonal';

export const ALL_SCENARIOS: Scenario[] = [
  ...FIRE_SCENARIOS,
  ...MEDICAL_SCENARIOS,
  ...TRAFFIC_SCENARIOS,
  ...CRIME_SCENARIOS,
  ...WATER_DISASTER_SCENARIOS,
  ...COMPREHENSIVE_SCENARIOS,
  ...WEATHER_TIME_SCENARIOS,
  ...SEASONAL_SCENARIOS,
];
