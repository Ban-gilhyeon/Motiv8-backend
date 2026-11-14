import { BodyPart } from "../../domain/enums/body-part";
import { ExerciseType } from "../../domain/enums/exercise-type";
import { MeasurementMode } from "../../domain/enums/measurement-mode";

export type ExerciseResponse = {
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

export const toExerciseResponse = (exercise: { props: ExerciseResponse }): ExerciseResponse => exercise.props;
