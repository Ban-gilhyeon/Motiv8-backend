import { jest } from "@jest/globals";
import { ExerciseService } from "./exercise.service";
import { Exercise } from "../domain/entities/exercise.entity";
import { ExerciseType } from "../domain/enums/exercise-type";
import { MeasurementMode } from "../domain/enums/measurement-mode";
import { BodyPart } from "../domain/enums/body-part";
import type { ExerciseRepositoryPort } from "../domain/repositories/exercise-repository.port";

describe("ExerciseService", () => {
  it("타인의 커스텀 운동 상세 조회를 차단한다", async () => {
    const exercise = Exercise.create({ id: "exercise-id", name: "운동", type: ExerciseType.WEIGHT, measurementMode: MeasurementMode.WEIGHT_AND_REPETITION, isSystem: false, userId: "owner-id", targets: [BodyPart.CHEST] });
    const repository = { findById: jest.fn().mockResolvedValue(exercise) } as unknown as ExerciseRepositoryPort;
    const service = new ExerciseService(repository);

    await expect(service.findById("other-user-id", "exercise-id")).rejects.toThrow("접근할 권한이 없습니다.");
  });
});
