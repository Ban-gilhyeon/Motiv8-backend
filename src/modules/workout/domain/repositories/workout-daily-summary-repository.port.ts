export const WORKOUT_DAILY_SUMMARY_REPOSITORY = Symbol("WORKOUT_DAILY_SUMMARY_REPOSITORY");

export type WorkoutDailySummary = {
  readonly id: string;
  readonly userId: string;
  readonly activityDate: Date;
  readonly sessionCount: number;
  readonly completedSetCount: number;
  readonly totalElapsedSeconds: number;
  readonly intensity: number;
};

export type AddWorkoutSummaryInput = {
  readonly userId: string;
  readonly completedAt: Date;
  readonly completedSetCount: number;
  readonly elapsedSeconds: number;
};

export interface WorkoutDailySummaryRepositoryPort {
  addCompletedSession(input: AddWorkoutSummaryInput): Promise<WorkoutDailySummary>;
  findByMonth(userId: string, year: number, month: number): Promise<WorkoutDailySummary[]>;
}
