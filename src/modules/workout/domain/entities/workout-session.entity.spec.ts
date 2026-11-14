import { ExerciseType } from "../../../exercise/domain/enums/exercise-type";
import { WorkoutSessionStatus } from "../enums/workout-session-status";
import { WorkoutSession } from "./workout-session.entity";

describe("WorkoutSession", () => {
  it("모든 세트가 완료되면 세션을 완료하고 경과 시간을 계산한다", () => {
    const startedAt = new Date("2026-11-14T00:00:00.000Z");
    const session = WorkoutSession.restore({
      id: "session-id", userId: "user-id", routineId: "routine-id", status: WorkoutSessionStatus.IN_PROGRESS,
      startedAt, completedAt: null, elapsedSeconds: null, createdAt: startedAt, updatedAt: startedAt,
      records: [{ id: "record-id", exerciseId: "exercise-id", exerciseNameSnapshot: "스쿼트", exerciseType: ExerciseType.WEIGHT, order: 1, startedAt: null, completedAt: null, sets: [{ id: "set-id", setOrder: 1, actualWeight: 60, actualRepetitions: 10, actualDurationSeconds: null, actualDistanceMeters: null, completed: true, completedAt: startedAt }] }],
    });

    const completed = session.complete(1800, new Date("2026-11-14T00:30:00.000Z"));

    expect(completed.props.status).toBe(WorkoutSessionStatus.COMPLETED);
    expect(completed.props.elapsedSeconds).toBe(1800);
  });

  it("완료되지 않은 세트가 있으면 세션을 완료하지 않는다", () => {
    const now = new Date();
    const session = WorkoutSession.restore({
      id: "session-id", userId: "user-id", routineId: null, status: WorkoutSessionStatus.IN_PROGRESS,
      startedAt: now, completedAt: null, elapsedSeconds: null, createdAt: now, updatedAt: now,
      records: [{ id: "record-id", exerciseId: "exercise-id", exerciseNameSnapshot: "스쿼트", exerciseType: ExerciseType.WEIGHT, order: 1, startedAt: null, completedAt: null, sets: [{ id: "set-id", setOrder: 1, actualWeight: null, actualRepetitions: null, actualDurationSeconds: null, actualDistanceMeters: null, completed: false, completedAt: null }] }],
    });

    expect(() => session.complete(100)).toThrow("완료되지 않은 세트가 있습니다.");
  });
});
