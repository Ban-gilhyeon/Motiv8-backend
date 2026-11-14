import { jest } from "@jest/globals";
import { WorkoutSessionService } from "./workout-session.service";
import { WorkoutSession } from "../domain/entities/workout-session.entity";
import { WorkoutSessionStatus } from "../domain/enums/workout-session-status";
import { ExerciseType } from "../../exercise/domain/enums/exercise-type";
import type { WorkoutSessionRepositoryPort } from "../domain/repositories/workout-session-repository.port";
import type { RoutineRepositoryPort } from "../domain/repositories/routine-repository.port";
import type { ExerciseRepositoryPort } from "../../exercise/domain/repositories/exercise-repository.port";

describe("WorkoutSessionService", () => {
  it("웨이트 세트를 무게·반복 없이 완료할 수 없다", async () => {
    const now = new Date();
    const session = WorkoutSession.restore({ id: "session-id", userId: "user-id", routineId: null, status: WorkoutSessionStatus.IN_PROGRESS, startedAt: now, completedAt: null, elapsedSeconds: null, createdAt: now, updatedAt: now, records: [{ id: "record-id", exerciseId: "exercise-id", exerciseNameSnapshot: "벤치프레스", exerciseType: ExerciseType.WEIGHT, order: 1, startedAt: null, completedAt: null, sets: [{ id: "set-id", setOrder: 1, actualWeight: null, actualRepetitions: null, actualDurationSeconds: null, actualDistanceMeters: null, completed: false, completedAt: null }] }] });
    const sessionRepository = { findById: jest.fn().mockResolvedValue(session), updateSet: jest.fn() } as unknown as WorkoutSessionRepositoryPort;
    const service = new WorkoutSessionService(sessionRepository, {} as RoutineRepositoryPort, {} as ExerciseRepositoryPort);

    await expect(service.updateSet("user-id", "session-id", "set-id", { completed: true })).rejects.toThrow("운동 기록이 올바르지 않습니다.");
    expect(sessionRepository.updateSet).not.toHaveBeenCalled();
  });
});
