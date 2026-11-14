import { Profile } from "../entities/profile.entity";

export const PROFILE_REPOSITORY = Symbol("PROFILE_REPOSITORY");

export type ProfileStatsDelta = {
  readonly shoulder: number;
  readonly arm: number;
  readonly chest: number;
  readonly back: number;
  readonly abs: number;
  readonly lowerBody: number;
  readonly endurance: number;
  readonly passion: number;
};

export interface ProfileRepositoryPort {
  findByUserId(userId: string): Promise<Profile | null>;
  save(profile: Profile): Promise<Profile>;
  addExperience(profileId: string, amount: number, sourceType: string, sourceId: string): Promise<Profile | null>;
  addWorkoutGrowth(profileId: string, amount: number, stats: ProfileStatsDelta, sourceType: string, sourceId: string): Promise<Profile | null>;
  updateLevel(profileId: string, level: number): Promise<Profile>;
}
