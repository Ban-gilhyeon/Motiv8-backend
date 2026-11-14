import { Routine } from "../entities/routine.entity";

export const ROUTINE_REPOSITORY = Symbol("ROUTINE_REPOSITORY");

export interface RoutineRepositoryPort {
  save(routine: Routine): Promise<Routine>;
  findById(id: string): Promise<Routine | null>;
  findAllByUserId(userId: string): Promise<Routine[]>;
  replace(routine: Routine): Promise<Routine>;
  deleteById(id: string): Promise<void>;
}
