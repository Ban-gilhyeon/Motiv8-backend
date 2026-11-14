import { Exercise } from "../entities/exercise.entity";

export const EXERCISE_REPOSITORY = Symbol("EXERCISE_REPOSITORY");

export type CreateExerciseRecord = Omit<Exercise["props"], "createdAt" | "updatedAt">;

export interface ExerciseRepositoryPort {
  save(exercise: Exercise): Promise<Exercise>;
  findById(id: string): Promise<Exercise | null>;
  findAll(userId: string): Promise<Exercise[]>;
  update(exercise: Exercise): Promise<Exercise>;
  deleteById(id: string): Promise<void>;
  existsByName(name: string, userId: string | null, excludeId?: string): Promise<boolean>;
}
