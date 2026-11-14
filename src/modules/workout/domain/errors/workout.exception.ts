import { HttpStatus } from "@nestjs/common";
import { DomainException } from "../../../../common/errors/domain.exception";

export class WorkoutException extends DomainException {
  private constructor(code: string, message: string, status: number) { super(code, status, message); }
  static sessionNotFound(): WorkoutException { return new WorkoutException("WORKOUT_SESSION_NOT_FOUND", "운동 세션을 찾을 수 없습니다.", HttpStatus.NOT_FOUND); }
  static accessDenied(): WorkoutException { return new WorkoutException("WORKOUT_ACCESS_DENIED", "운동 세션에 접근할 권한이 없습니다.", HttpStatus.FORBIDDEN); }
  static invalidState(): WorkoutException { return new WorkoutException("INVALID_WORKOUT_STATE", "운동 세션 상태가 올바르지 않습니다.", HttpStatus.CONFLICT); }
  static invalidInput(): WorkoutException { return new WorkoutException("INVALID_WORKOUT_RECORD", "운동 기록이 올바르지 않습니다.", HttpStatus.BAD_REQUEST); }
  static routineNotFound(): WorkoutException { return new WorkoutException("WORKOUT_ROUTINE_NOT_FOUND", "운동을 시작할 루틴을 찾을 수 없습니다.", HttpStatus.NOT_FOUND); }
}
