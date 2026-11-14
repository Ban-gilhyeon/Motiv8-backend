import { Inject, Injectable } from "@nestjs/common";
import { Exercise } from "../domain/entities/exercise.entity";
import { ExerciseException } from "../domain/errors/exercise.exception";
import { EXERCISE_REPOSITORY } from "../domain/repositories/exercise-repository.port";
import type { ExerciseRepositoryPort } from "../domain/repositories/exercise-repository.port";
import { CreateExerciseRequest } from "../presentation/dto/create-exercise.request";
import { UpdateExerciseRequest } from "../presentation/dto/update-exercise.request";

@Injectable()
export class ExerciseService {
  constructor(@Inject(EXERCISE_REPOSITORY) private readonly repository: ExerciseRepositoryPort) {}

  async create(userId: string, request: CreateExerciseRequest): Promise<Exercise> {
    if (await this.repository.existsByName(request.name.trim(), userId)) throw ExerciseException.duplicateName();
    try {
      return await this.repository.save(Exercise.create({ id: crypto.randomUUID(), name: request.name, type: request.type, measurementMode: request.measurementMode, isSystem: false, userId, targets: request.targets }));
    } catch (error) {
      if (this.isDomainInputError(error)) throw ExerciseException.invalidInput();
      throw error;
    }
  }

  findAll(userId: string): Promise<Exercise[]> { return this.repository.findAll(userId); }

  async findById(userId: string, id: string): Promise<Exercise> {
    const exercise = await this.repository.findById(id);
    if (!exercise) throw ExerciseException.notFound();
    if (!exercise.props.isSystem && exercise.props.userId !== userId) throw ExerciseException.forbidden();
    return exercise;
  }

  async update(userId: string, id: string, request: UpdateExerciseRequest): Promise<Exercise> {
    const current = await this.findById(userId, id);
    this.assertOwner(current, userId);
    const name = request.name ?? current.props.name;
    if (await this.repository.existsByName(name.trim(), userId, id)) throw ExerciseException.duplicateName();
    try {
      return await this.repository.update(Exercise.create({ id, name, type: request.type ?? current.props.type, measurementMode: request.measurementMode ?? current.props.measurementMode, isSystem: false, userId, targets: request.targets ?? [...current.props.targets] }));
    } catch (error) {
      if (this.isDomainInputError(error)) throw ExerciseException.invalidInput();
      throw error;
    }
  }

  async delete(userId: string, id: string): Promise<void> {
    const exercise = await this.findById(userId, id);
    this.assertOwner(exercise, userId);
    await this.repository.deleteById(id);
  }

  private assertOwner(exercise: Exercise, userId: string): void {
    if (exercise.props.isSystem || exercise.props.userId !== userId) throw ExerciseException.forbidden();
  }

  private isDomainInputError(error: unknown): boolean {
    return error instanceof Error && (error.message.includes("필요합니다") || error.message.includes("일치하지 않습니다"));
  }
}
