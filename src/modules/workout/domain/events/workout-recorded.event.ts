import { BodyPart } from "../../../exercise/domain/enums/body-part";

export const WORKOUT_RECORDED_EVENT = "workout.recorded";

export class WorkoutRecordedEvent {
  constructor(
    readonly sessionId: string,
    readonly userId: string,
    readonly completedSetCount: number,
    readonly elapsedSeconds: number,
    readonly bodyParts: readonly BodyPart[],
  ) {}
}
