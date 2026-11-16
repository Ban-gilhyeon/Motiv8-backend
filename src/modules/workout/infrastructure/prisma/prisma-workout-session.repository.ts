import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../auth/infrastructure/prisma/prisma.service";
import { ExerciseType } from "../../../exercise/domain/enums/exercise-type";
import { BodyPart } from "../../../exercise/domain/enums/body-part";
import { WorkoutSession, WorkoutRecordProps, WorkoutSetRecordProps } from "../../domain/entities/workout-session.entity";
import { WorkoutSessionStatus } from "../../domain/enums/workout-session-status";
import type { WorkoutSessionRepositoryPort } from "../../domain/repositories/workout-session-repository.port";
import type { Prisma } from "../../../../generated/prisma/client";

const include = { records: { include: { exercise: true, sets: { orderBy: { setOrder: "asc" as const } } }, orderBy: { order: "asc" as const } } };

@Injectable()
export class PrismaWorkoutSessionRepository implements WorkoutSessionRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async save(session: WorkoutSession): Promise<WorkoutSession> {
    const record = await this.prisma.workoutSession.create({ data: { id: session.props.id, userId: session.props.userId, routineId: session.props.routineId, status: session.props.status, startedAt: session.props.startedAt, records: { create: session.props.records.map((item) => ({ id: item.id, exerciseId: item.exerciseId, exerciseNameSnapshot: item.exerciseNameSnapshot, exerciseType: item.exerciseType, bodyPartsSnapshot: [...(item.bodyPartsSnapshot ?? [])], order: item.order, sets: { create: item.sets.map((set) => ({ id: set.id, setOrder: set.setOrder })) } })) } }, include });
    return this.toDomain(record);
  }

  async findById(id: string): Promise<WorkoutSession | null> {
    const record = await this.prisma.workoutSession.findUnique({ where: { id }, include });
    return record ? this.toDomain(record) : null;
  }

  async findCompletedByDate(userId: string, from: Date, to: Date): Promise<WorkoutSession[]> {
    const records = await this.prisma.workoutSession.findMany({
      where: { userId, status: WorkoutSessionStatus.COMPLETED, completedAt: { gte: from, lt: to } },
      orderBy: { completedAt: "asc" },
      include,
    });
    return records.map((record) => this.toDomain(record));
  }

  async updateSet(sessionId: string, setId: string, input: Partial<Omit<WorkoutSetRecordProps, "id" | "setOrder" | "completedAt">> & { completedAt?: Date | null }): Promise<WorkoutSession> {
    await this.prisma.workoutSetRecord.update({ where: { id: setId, workoutRecord: { sessionId } }, data: { ...input, completedAt: input.completed ? input.completedAt ?? new Date() : null } });
    const record = await this.prisma.workoutSession.findUniqueOrThrow({ where: { id: sessionId }, include });
    return this.toDomain(record);
  }

  async complete(session: WorkoutSession): Promise<WorkoutSession> {
    const record = await this.prisma.workoutSession.update({ where: { id: session.props.id }, data: { status: session.props.status, completedAt: session.props.completedAt, elapsedSeconds: session.props.elapsedSeconds }, include });
    return this.toDomain(record);
  }

  private toDomain(record: Prisma.WorkoutSessionGetPayload<{ include: typeof include }>): WorkoutSession {
    const records: WorkoutRecordProps[] = record.records.map((item) => ({ id: item.id, exerciseId: item.exerciseId, exerciseNameSnapshot: item.exerciseNameSnapshot, exerciseType: item.exerciseType as ExerciseType, bodyPartsSnapshot: item.bodyPartsSnapshot.map((bodyPart) => bodyPart as BodyPart), order: item.order, startedAt: item.startedAt, completedAt: item.completedAt, sets: item.sets.map((set): WorkoutSetRecordProps => ({ id: set.id, setOrder: set.setOrder, actualWeight: set.actualWeight, actualRepetitions: set.actualRepetitions, actualDurationSeconds: set.actualDurationSeconds, actualDistanceMeters: set.actualDistanceMeters, completed: set.completed, completedAt: set.completedAt })) }))
    return WorkoutSession.restore({ id: record.id, userId: record.userId, routineId: record.routineId, status: record.status as WorkoutSessionStatus, startedAt: record.startedAt, completedAt: record.completedAt, elapsedSeconds: record.elapsedSeconds, records, createdAt: record.createdAt, updatedAt: record.updatedAt });
  }
}
