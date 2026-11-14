import { Injectable } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";
import { WORKOUT_RECORDED_EVENT, WorkoutRecordedEvent } from "../../workout/domain/events/workout-recorded.event";
import { ProfileService } from "./profile.service";

@Injectable()
export class WorkoutRecordedHandler {
  constructor(private readonly profileService: ProfileService) {}

  @OnEvent(WORKOUT_RECORDED_EVENT)
  async handle(event: WorkoutRecordedEvent): Promise<void> {
    await this.profileService.applyWorkoutGrowth(event);
  }
}
