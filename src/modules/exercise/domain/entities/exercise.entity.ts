import { BodyPart } from "../enums/body-part";
import { ExerciseType } from "../enums/exercise-type";
import { MeasurementMode } from "../enums/measurement-mode";

export type ExerciseProps = {
  readonly id: string;
  readonly name: string;
  readonly type: ExerciseType;
  readonly measurementMode: MeasurementMode;
  readonly isSystem: boolean;
  readonly userId: string | null;
  readonly targets: readonly BodyPart[];
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

export class Exercise {
  private constructor(readonly props: ExerciseProps) {}

  static create(props: Pick<ExerciseProps, "id" | "name" | "type" | "measurementMode" | "isSystem" | "userId" | "targets">): Exercise {
    const name = props.name.trim();
    const targets = [...new Set(props.targets)];
    if (!name || targets.length === 0) throw new Error("운동명과 타겟 부위가 필요합니다.");
    if (!Exercise.isMeasurementModeValid(props.type, props.measurementMode)) throw new Error("운동 유형과 측정 방식이 일치하지 않습니다.");
    const now = new Date();
    return new Exercise({ ...props, name, targets, createdAt: now, updatedAt: now });
  }

  static restore(props: ExerciseProps): Exercise { return new Exercise(props); }

  private static isMeasurementModeValid(type: ExerciseType, mode: MeasurementMode): boolean {
    if (type === ExerciseType.WEIGHT) return mode === MeasurementMode.WEIGHT_AND_REPETITION;
    if (type === ExerciseType.BODYWEIGHT) return mode === MeasurementMode.BODYWEIGHT_AND_REPETITION;
    return mode === MeasurementMode.DURATION || mode === MeasurementMode.DISTANCE_AND_DURATION;
  }
}
