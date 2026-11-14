import { IsArray, IsEnum, IsNotEmpty, IsOptional, IsString, ArrayMinSize } from "class-validator";
import { BodyPart } from "../../domain/enums/body-part";
import { ExerciseType } from "../../domain/enums/exercise-type";
import { MeasurementMode } from "../../domain/enums/measurement-mode";

export class UpdateExerciseRequest {
  @IsOptional() @IsString() @IsNotEmpty() name?: string;
  @IsOptional() @IsEnum(ExerciseType) type?: ExerciseType;
  @IsOptional() @IsEnum(MeasurementMode) measurementMode?: MeasurementMode;
  @IsOptional() @IsArray() @ArrayMinSize(1) @IsEnum(BodyPart, { each: true }) targets?: BodyPart[];
}
