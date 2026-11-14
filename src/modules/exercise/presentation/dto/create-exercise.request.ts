import { IsArray, IsEnum, IsNotEmpty, IsString, ArrayMinSize } from "class-validator";
import { BodyPart } from "../../domain/enums/body-part";
import { ExerciseType } from "../../domain/enums/exercise-type";
import { MeasurementMode } from "../../domain/enums/measurement-mode";

export class CreateExerciseRequest {
  @IsString() @IsNotEmpty() name!: string;
  @IsEnum(ExerciseType) type!: ExerciseType;
  @IsEnum(MeasurementMode) measurementMode!: MeasurementMode;
  @IsArray() @ArrayMinSize(1) @IsEnum(BodyPart, { each: true }) targets!: BodyPart[];
}
