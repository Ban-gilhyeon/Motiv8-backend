import { ExerciseType } from "../../../exercise/domain/enums/exercise-type";

export type WorkoutCalendarSetDetailResponse = {
  readonly setOrder: number;
  readonly actualWeight: number | null;
  readonly actualRepetitions: number | null;
  readonly actualDurationSeconds: number | null;
  readonly actualDistanceMeters: number | null;
  readonly completed: boolean;
};

export type WorkoutCalendarExerciseDetailResponse = {
  readonly exerciseId: string;
  readonly exerciseName: string;
  readonly exerciseType: ExerciseType;
  readonly order: number;
  readonly sets: readonly WorkoutCalendarSetDetailResponse[];
};

export type WorkoutCalendarDetailResponse = {
  readonly date: string;
  readonly totalElapsedSeconds: number;
  readonly sessions: readonly {
    readonly sessionId: string;
    readonly startedAt: Date;
    readonly completedAt: Date;
    readonly elapsedSeconds: number;
    readonly exercises: readonly WorkoutCalendarExerciseDetailResponse[];
  }[];
};
