import { BodyPart } from "../enums/body-part";
import { ExerciseType } from "../enums/exercise-type";
import { MeasurementMode } from "../enums/measurement-mode";
import { Exercise } from "./exercise.entity";

describe("Exercise", () => {
  it("중복된 타겟 부위를 하나로 정리하고 운동을 생성한다", () => {
    const exercise = Exercise.create({
      id: "exercise-id",
      name: " 벤치프레스 ",
      type: ExerciseType.WEIGHT,
      measurementMode: MeasurementMode.WEIGHT_AND_REPETITION,
      isSystem: false,
      userId: "user-id",
      targets: [BodyPart.CHEST, BodyPart.CHEST],
    });

    expect(exercise.props.name).toBe("벤치프레스");
    expect(exercise.props.targets).toEqual([BodyPart.CHEST]);
  });

  it("운동 유형과 측정 방식이 다르면 생성하지 않는다", () => {
    expect(() => Exercise.create({
      id: "exercise-id",
      name: "러닝",
      type: ExerciseType.CARDIO,
      measurementMode: MeasurementMode.WEIGHT_AND_REPETITION,
      isSystem: false,
      userId: "user-id",
      targets: [BodyPart.ENDURANCE],
    })).toThrow("운동 유형과 측정 방식이 일치하지 않습니다.");
  });
});
