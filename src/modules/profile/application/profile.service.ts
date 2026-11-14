import { Inject, Injectable } from "@nestjs/common";
import { Profile } from "../domain/entities/profile.entity";
import { PROFILE_REPOSITORY } from "../domain/repositories/profile-repository.port";
import type { ProfileRepositoryPort } from "../domain/repositories/profile-repository.port";
import { LevelPolicy } from "./components/level-policy";
import { ProfileException } from "../domain/errors/profile.exception";
import { BodyPart } from "../../exercise/domain/enums/body-part";
import type { WorkoutRecordedEvent } from "../../workout/domain/events/workout-recorded.event";

@Injectable()
export class ProfileService {
  constructor(@Inject(PROFILE_REPOSITORY) private readonly repository: ProfileRepositoryPort) {}

  async createForUser(userId: string): Promise<Profile> {
    return this.repository.save(Profile.create({ id: crypto.randomUUID(), userId }));
  }

  async findByUserId(userId: string): Promise<Profile> {
    const profile = await this.repository.findByUserId(userId);
    if (!profile) throw ProfileException.notFound();
    return profile;
  }

  async addExperience(userId: string, amount: number, sourceType: string, sourceId: string): Promise<Profile | null> {
    if (amount <= 0) throw ProfileException.experienceMustBePositive();
    const profile = await this.findByUserId(userId);
    const updated = await this.repository.addExperience(profile.props.id, amount, sourceType, sourceId);
    if (!updated) return profile;
    const level = LevelPolicy.levelFor(updated.props.totalExperience);
    const leveledProfile = await this.repository.updateLevel(updated.props.id, level);
    return Profile.restore(leveledProfile.props);
  }

  async applyWorkoutGrowth(event: WorkoutRecordedEvent): Promise<Profile | null> {
    const profile = await this.findByUserId(event.userId);
    const amount = event.completedSetCount * 10;
    const stats = { shoulder: 0, arm: 0, chest: 0, back: 0, abs: 0, lowerBody: 0, endurance: 0, passion: 1 };
    for (const bodyPart of event.bodyParts) {
      if (bodyPart === BodyPart.SHOULDER) stats.shoulder += event.completedSetCount;
      if (bodyPart === BodyPart.ARM) stats.arm += event.completedSetCount;
      if (bodyPart === BodyPart.CHEST) stats.chest += event.completedSetCount;
      if (bodyPart === BodyPart.BACK) stats.back += event.completedSetCount;
      if (bodyPart === BodyPart.ABS) stats.abs += event.completedSetCount;
      if (bodyPart === BodyPart.LOWER_BODY) stats.lowerBody += event.completedSetCount;
      if (bodyPart === BodyPart.ENDURANCE) stats.endurance += event.completedSetCount;
    }
    const updated = await this.repository.addWorkoutGrowth(profile.props.id, amount, stats, "WORKOUT_SESSION", event.sessionId);
    if (!updated) return profile;
    const level = LevelPolicy.levelFor(updated.props.totalExperience);
    return Profile.restore((await this.repository.updateLevel(updated.props.id, level)).props);
  }
}
