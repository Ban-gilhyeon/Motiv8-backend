export type WorkoutCalendarDayResponse = {
  readonly date: string;
  readonly sessionCount: number;
  readonly completedSetCount: number;
  readonly totalElapsedSeconds: number;
  readonly intensity: number;
  readonly hasWorkout: boolean;
};

export type WorkoutCalendarResponse = {
  readonly year: number;
  readonly month: number;
  readonly days: readonly WorkoutCalendarDayResponse[];
};
