import { ExerciseType } from "../../../exercise/domain/enums/exercise-type";

export type RoutineSetProps = {
  readonly id: string;
  readonly setOrder: number;
  readonly targetWeight: number | null;
  readonly targetRepetitions: number | null;
  readonly targetDurationSeconds: number | null;
  readonly targetDistanceMeters: number | null;
};

export type RoutineExerciseProps = {
  readonly id: string;
  readonly exerciseId: string;
  readonly exerciseType: ExerciseType;
  readonly order: number;
  readonly sets: readonly RoutineSetProps[];
};

export type RoutineProps = {
  readonly id: string;
  readonly userId: string;
  readonly name: string;
  readonly description: string | null;
  readonly exercises: readonly RoutineExerciseProps[];
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

export class Routine {
  private constructor(readonly props: RoutineProps) {}

  static create(props: Omit<RoutineProps, "createdAt" | "updatedAt">): Routine {
    const name = props.name.trim();
    if (!name || props.exercises.length === 0) throw new Error("루틴명과 운동이 필요합니다.");
    const orders = props.exercises.map((exercise) => exercise.order);
    if (new Set(orders).size !== orders.length) throw new Error("운동 순서는 중복될 수 없습니다.");
    for (const exercise of props.exercises) {
      if (exercise.sets.length === 0) throw new Error("운동에는 최소 한 개의 세트가 필요합니다.");
      const setOrders = exercise.sets.map((set) => set.setOrder);
      if (new Set(setOrders).size !== setOrders.length) throw new Error("세트 순서는 중복될 수 없습니다.");
      for (const set of exercise.sets) {
        if ([set.targetWeight, set.targetRepetitions, set.targetDurationSeconds, set.targetDistanceMeters].some((value) => value !== null && value < 0)) throw new Error("목표값은 음수일 수 없습니다.");
        if (exercise.exerciseType === ExerciseType.WEIGHT && (set.targetWeight === null || set.targetRepetitions === null)) throw new Error("웨이트 운동은 무게와 반복 횟수가 필요합니다.");
        if (exercise.exerciseType === ExerciseType.BODYWEIGHT && set.targetRepetitions === null) throw new Error("맨몸 운동은 반복 횟수가 필요합니다.");
        if (exercise.exerciseType === ExerciseType.CARDIO && set.targetDurationSeconds === null) throw new Error("유산소 운동은 시간이 필요합니다.");
      }
    }
    const now = new Date();
    return new Routine({ ...props, name, createdAt: now, updatedAt: now });
  }

  static restore(props: RoutineProps): Routine { return new Routine(props); }
}
