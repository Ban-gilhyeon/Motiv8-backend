import { ExerciseType } from "../../../exercise/domain/enums/exercise-type";
import { WorkoutSessionStatus } from "../enums/workout-session-status";

export type WorkoutSetRecordProps = {
  readonly id: string;
  readonly setOrder: number;
  readonly actualWeight: number | null;
  readonly actualRepetitions: number | null;
  readonly actualDurationSeconds: number | null;
  readonly actualDistanceMeters: number | null;
  readonly completed: boolean;
  readonly completedAt: Date | null;
};

export type WorkoutRecordProps = {
  readonly id: string;
  readonly exerciseId: string;
  readonly exerciseNameSnapshot: string;
  readonly exerciseType: ExerciseType;
  readonly order: number;
  readonly startedAt: Date | null;
  readonly completedAt: Date | null;
  readonly sets: readonly WorkoutSetRecordProps[];
};

export type WorkoutSessionProps = {
  readonly id: string;
  readonly userId: string;
  readonly routineId: string | null;
  readonly status: WorkoutSessionStatus;
  readonly startedAt: Date;
  readonly completedAt: Date | null;
  readonly elapsedSeconds: number | null;
  readonly records: readonly WorkoutRecordProps[];
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

export class WorkoutSession {
  private constructor(readonly props: WorkoutSessionProps) {}

  static restore(props: WorkoutSessionProps): WorkoutSession { return new WorkoutSession(props); }

  complete(completedAt = new Date()): WorkoutSession {
    if (this.props.status !== WorkoutSessionStatus.IN_PROGRESS) throw new Error("진행 중인 세션만 완료할 수 있습니다.");
    if (this.props.records.some((record) => record.sets.some((set) => !set.completed))) throw new Error("완료되지 않은 세트가 있습니다.");
    const elapsedSeconds = Math.max(0, Math.floor((completedAt.getTime() - this.props.startedAt.getTime()) / 1000));
    return WorkoutSession.restore({ ...this.props, status: WorkoutSessionStatus.COMPLETED, completedAt, elapsedSeconds, updatedAt: completedAt });
  }
}
