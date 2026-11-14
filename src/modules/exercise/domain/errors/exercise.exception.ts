import { HttpStatus } from "@nestjs/common";
import { DomainException } from "../../../../common/errors/domain.exception";

export class ExerciseException extends DomainException {
  private constructor(code: string, message: string, status: number) { super(code, status, message); }
  static notFound(): ExerciseException { return new ExerciseException("EXERCISE_NOT_FOUND", "운동 종목을 찾을 수 없습니다.", HttpStatus.NOT_FOUND); }
  static duplicateName(): ExerciseException { return new ExerciseException("EXERCISE_NAME_ALREADY_EXISTS", "이미 사용 중인 운동명입니다.", HttpStatus.CONFLICT); }
  static forbidden(): ExerciseException { return new ExerciseException("EXERCISE_ACCESS_DENIED", "운동 종목에 접근할 권한이 없습니다.", HttpStatus.FORBIDDEN); }
  static invalidInput(): ExerciseException { return new ExerciseException("INVALID_EXERCISE", "운동 종목 정보가 올바르지 않습니다.", HttpStatus.BAD_REQUEST); }
}
