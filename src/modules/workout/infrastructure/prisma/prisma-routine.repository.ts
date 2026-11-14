import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../auth/infrastructure/prisma/prisma.service";
import { ExerciseType } from "../../../exercise/domain/enums/exercise-type";
import { Routine, RoutineExerciseProps, RoutineSetProps } from "../../domain/entities/routine.entity";
import type { RoutineRepositoryPort } from "../../domain/repositories/routine-repository.port";
import type { Prisma } from "../../../../generated/prisma/client";

const include = { exercises: { include: { exercise: true, sets: true }, orderBy: { order: "asc" as const } } };

@Injectable()
export class PrismaRoutineRepository implements RoutineRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async save(routine: Routine): Promise<Routine> {
    const record = await this.prisma.routine.create({ data: this.toCreateData(routine), include });
    return this.toDomain(record);
  }

  async findById(id: string): Promise<Routine | null> {
    const record = await this.prisma.routine.findUnique({ where: { id }, include });
    return record ? this.toDomain(record) : null;
  }

  async findAllByUserId(userId: string): Promise<Routine[]> {
    const records = await this.prisma.routine.findMany({ where: { userId }, include, orderBy: { createdAt: "desc" } });
    return records.map((record) => this.toDomain(record));
  }

  async replace(routine: Routine): Promise<Routine> {
    const record = await this.prisma.$transaction(async (transaction) => {
      await transaction.routineExercise.deleteMany({ where: { routineId: routine.props.id } });
      return transaction.routine.update({ where: { id: routine.props.id }, data: { name: routine.props.name, description: routine.props.description, exercises: { create: routine.props.exercises.map((exercise) => ({ id: exercise.id, exerciseId: exercise.exerciseId, order: exercise.order, sets: { create: exercise.sets.map((set) => ({ id: set.id, setOrder: set.setOrder, targetWeight: set.targetWeight, targetRepetitions: set.targetRepetitions, targetDurationSeconds: set.targetDurationSeconds, targetDistanceMeters: set.targetDistanceMeters })) } })) } }, include });
    });
    return this.toDomain(record);
  }

  async deleteById(id: string): Promise<void> { await this.prisma.routine.delete({ where: { id } }); }

  private toCreateData(routine: Routine) {
    return { id: routine.props.id, userId: routine.props.userId, name: routine.props.name, description: routine.props.description, exercises: { create: routine.props.exercises.map((exercise) => ({ id: exercise.id, exerciseId: exercise.exerciseId, order: exercise.order, sets: { create: exercise.sets.map((set) => ({ id: set.id, setOrder: set.setOrder, targetWeight: set.targetWeight, targetRepetitions: set.targetRepetitions, targetDurationSeconds: set.targetDurationSeconds, targetDistanceMeters: set.targetDistanceMeters })) } })) } };
  }

  private toDomain(record: Prisma.RoutineGetPayload<{ include: typeof include }>): Routine {
    const exercises: RoutineExerciseProps[] = record.exercises.map((exercise) => ({ id: exercise.id, exerciseId: exercise.exerciseId, exerciseType: exercise.exercise.type as ExerciseType, order: exercise.order, sets: exercise.sets.map((set): RoutineSetProps => ({ id: set.id, setOrder: set.setOrder, targetWeight: set.targetWeight, targetRepetitions: set.targetRepetitions, targetDurationSeconds: set.targetDurationSeconds, targetDistanceMeters: set.targetDistanceMeters })) }));
    return Routine.restore({ id: record.id, userId: record.userId, name: record.name, description: record.description, exercises, createdAt: record.createdAt, updatedAt: record.updatedAt });
  }
}
