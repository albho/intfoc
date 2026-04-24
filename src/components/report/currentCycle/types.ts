import { type PhaseType } from '../../../pomodoro';

export const PhaseBarSchedule = {
  Past: 'Past',
  Current: 'Current',
  Future: 'Future',
} as const;

export type PhaseBarScheduleType =
  (typeof PhaseBarSchedule)[keyof typeof PhaseBarSchedule];

export interface PhaseBarIF {
  phaseType: PhaseType;
  targetSec: number;
  elapsedSec: number;
  schedule: PhaseBarScheduleType;
}
