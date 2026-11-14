import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../auth/infrastructure/prisma/prisma.service";
import { Exercise } from "../../domain/entities/exercise.entity";
import { BodyPart } from "../../domain/enums/body-part";
import { ExerciseType } from "../../domain/enums/exercise-type";
import { MeasurementMode } from "../../domain/enums/measurement-mode";
import type { ExerciseRepositoryPort } from "../../domain/repositories/exercise-repository.port";
import type { ExerciseType as PrismaExerciseType, MeasurementMode as PrismaMeasurementMode, BodyPart as PrismaBodyPart } from "../../../../generated/prisma/enums";

@Injectable()
export class PrismaExerciseRepository implements ExerciseRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async save(exercise: Exercise): Promise<Exercise> {
    const record = await this.prisma.exercise.create({
      data: {
        id: exercise.props.id, name: exercise.props.name, type: exercise.props.type,
        measurementMode: exercise.props.measurementMode, isSystem: exercise.props.isSystem,
        userId: exercise.props.userId,
        targets: { create: exercise.props.targets.map((bodyPart) => ({ bodyPart })) },
      }, include: { targets: true },
    });
    return this.toDomain(record);
  }

  async findById(id: string): Promise<Exercise | null> {
    const record = await this.prisma.exercise.findUnique({ where: { id }, include: { targets: true } });
    return record ? this.toDomain(record) : null;
  }

  async findAll(userId: string): Promise<Exercise[]> {
    const records = await this.prisma.exercise.findMany({ where: { OR: [{ isSystem: true }, { userId }] }, include: { targets: true }, orderBy: { name: "asc" } });
    return records.map((record) => this.toDomain(record));
  }

  async update(exercise: Exercise): Promise<Exercise> {
    const record = await this.prisma.$transaction(async (transaction) => {
      await transaction.exerciseTarget.deleteMany({ where: { exerciseId: exercise.props.id } });
      return transaction.exercise.update({ where: { id: exercise.props.id }, data: { name: exercise.props.name, type: exercise.props.type, measurementMode: exercise.props.measurementMode, targets: { create: exercise.props.targets.map((bodyPart) => ({ bodyPart })) } }, include: { targets: true } });
    });
    return this.toDomain(record);
  }

  async deleteById(id: string): Promise<void> { await this.prisma.exercise.delete({ where: { id } }); }

  async existsByName(name: string, userId: string | null, excludeId?: string): Promise<boolean> {
    return (await this.prisma.exercise.count({ where: { name, userId, ...(excludeId ? { NOT: { id: excludeId } } : {}) } })) > 0;
  }

  private toDomain(record: { id: string; name: string; type: PrismaExerciseType; measurementMode: PrismaMeasurementMode; isSystem: boolean; userId: string | null; createdAt: Date; updatedAt: Date; targets: { bodyPart: PrismaBodyPart }[] }): Exercise {
    return Exercise.restore({ ...record, type: record.type as ExerciseType, measurementMode: record.measurementMode as MeasurementMode, targets: record.targets.map((target) => target.bodyPart as BodyPart) });
  }
}
