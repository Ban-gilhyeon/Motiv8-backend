import { IsBoolean, IsInt, IsNumber, IsOptional, Min } from "class-validator";

export class CompleteWorkoutSessionRequest {
  @IsInt()
  @Min(0)
  elapsedSeconds!: number;
}

export class UpdateWorkoutSetRequest {
  @IsOptional() @IsNumber() @Min(0) actualWeight?: number;
  @IsOptional() @IsInt() @Min(1) actualRepetitions?: number;
  @IsOptional() @IsInt() @Min(1) actualDurationSeconds?: number;
  @IsOptional() @IsNumber() @Min(0) actualDistanceMeters?: number;
  @IsBoolean() completed!: boolean;
}
