import { WorkoutSession, WorkoutSetRecordProps } from "../entities/workout-session.entity";

export const WORKOUT_SESSION_REPOSITORY = Symbol("WORKOUT_SESSION_REPOSITORY");

export interface WorkoutSessionRepositoryPort {
  save(session: WorkoutSession): Promise<WorkoutSession>;
  findById(id: string): Promise<WorkoutSession | null>;
  findCompletedByDate(userId: string, from: Date, to: Date): Promise<WorkoutSession[]>;
  updateSet(sessionId: string, setId: string, input: Partial<Omit<WorkoutSetRecordProps, "id" | "setOrder" | "completedAt">> & { completedAt?: Date | null }): Promise<WorkoutSession>;
  complete(session: WorkoutSession): Promise<WorkoutSession>;
}
