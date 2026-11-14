import { Inject, Injectable } from "@nestjs/common";
import { EXERCISE_REPOSITORY } from "../../exercise/domain/repositories/exercise-repository.port";
import type { ExerciseRepositoryPort } from "../../exercise/domain/repositories/exercise-repository.port";
import { Routine } from "../domain/entities/routine.entity";
import { RoutineException } from "../domain/errors/routine.exception";
import { ROUTINE_REPOSITORY } from "../domain/repositories/routine-repository.port";
import type { RoutineRepositoryPort } from "../domain/repositories/routine-repository.port";
import { CreateRoutineRequest, UpdateRoutineRequest } from "../presentation/dto/routine.request";

@Injectable()
export class RoutineService {
  constructor(
    @Inject(ROUTINE_REPOSITORY) private readonly routineRepository: RoutineRepositoryPort,
    @Inject(EXERCISE_REPOSITORY) private readonly exerciseRepository: ExerciseRepositoryPort,
  ) {}

  async create(userId: string, request: CreateRoutineRequest): Promise<Routine> {
    const routine = await this.buildRoutine(userId, request);
    return this.routineRepository.save(routine);
  }

  findAll(userId: string): Promise<Routine[]> { return this.routineRepository.findAllByUserId(userId); }

  async findById(userId: string, id: string): Promise<Routine> {
    const routine = await this.routineRepository.findById(id);
    if (!routine) throw RoutineException.notFound();
    this.assertOwner(routine, userId);
    return routine;
  }

  async update(userId: string, id: string, request: UpdateRoutineRequest): Promise<Routine> {
    await this.findById(userId, id);
    return this.routineRepository.replace(await this.buildRoutine(userId, request, id));
  }

  async delete(userId: string, id: string): Promise<void> {
    await this.findById(userId, id);
    await this.routineRepository.deleteById(id);
  }

  private async buildRoutine(userId: string, request: CreateRoutineRequest, id: string = crypto.randomUUID()): Promise<Routine> {
    const exercises = await Promise.all(request.exercises.map(async (item) => {
      const exercise = await this.exerciseRepository.findById(item.exerciseId);
      if (!exercise || (!exercise.props.isSystem && exercise.props.userId !== userId)) throw RoutineException.exerciseNotFound();
      return { id: crypto.randomUUID(), exerciseId: item.exerciseId, exerciseType: exercise.props.type, order: item.order, sets: item.sets.map((set) => ({ id: crypto.randomUUID(), setOrder: set.setOrder, targetWeight: set.targetWeight ?? null, targetRepetitions: set.targetRepetitions ?? null, targetDurationSeconds: set.targetDurationSeconds ?? null, targetDistanceMeters: set.targetDistanceMeters ?? null })) };
    }));
    try { return Routine.create({ id, userId, name: request.name, description: request.description ?? null, exercises }); }
    catch (error) { if (error instanceof Error) throw RoutineException.invalidInput(); throw error; }
  }

  private assertOwner(routine: Routine, userId: string): void { if (routine.props.userId !== userId) throw RoutineException.forbidden(); }
}
