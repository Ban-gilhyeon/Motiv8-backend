import { Type } from "class-transformer";
import { ArrayMinSize, IsArray, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min, ValidateNested } from "class-validator";

export class RoutineSetRequest {
  @IsInt() @Min(1) setOrder!: number;
  @IsOptional() @IsNumber() @Min(0) targetWeight?: number;
  @IsOptional() @IsInt() @Min(1) targetRepetitions?: number;
  @IsOptional() @IsInt() @Min(1) targetDurationSeconds?: number;
  @IsOptional() @IsNumber() @Min(0) targetDistanceMeters?: number;
}

export class RoutineExerciseRequest {
  @IsString() @IsNotEmpty() exerciseId!: string;
  @IsInt() @Min(1) order!: number;
  @IsArray() @ArrayMinSize(1) @ValidateNested({ each: true }) @Type(() => RoutineSetRequest) sets!: RoutineSetRequest[];
}

export class CreateRoutineRequest {
  @IsString() @IsNotEmpty() name!: string;
  @IsOptional() @IsString() description?: string;
  @IsArray() @ArrayMinSize(1) @ValidateNested({ each: true }) @Type(() => RoutineExerciseRequest) exercises!: RoutineExerciseRequest[];
}

export class UpdateRoutineRequest extends CreateRoutineRequest {}
