import { HttpStatus } from "@nestjs/common";
import { DomainException } from "../../../../common/errors/domain.exception";

export class RoutineException extends DomainException {
  private constructor(code: string, message: string, status: number) { super(code, status, message); }
  static notFound(): RoutineException { return new RoutineException("ROUTINE_NOT_FOUND", "루틴을 찾을 수 없습니다.", HttpStatus.NOT_FOUND); }
  static forbidden(): RoutineException { return new RoutineException("ROUTINE_ACCESS_DENIED", "루틴에 접근할 권한이 없습니다.", HttpStatus.FORBIDDEN); }
  static invalidInput(): RoutineException { return new RoutineException("INVALID_ROUTINE", "루틴 정보가 올바르지 않습니다.", HttpStatus.BAD_REQUEST); }
  static exerciseNotFound(): RoutineException { return new RoutineException("ROUTINE_EXERCISE_NOT_FOUND", "루틴에 추가할 운동을 찾을 수 없습니다.", HttpStatus.NOT_FOUND); }
}
