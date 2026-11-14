import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../auth/infrastructure/prisma/prisma.service";
import type { AddWorkoutSummaryInput, WorkoutDailySummary, WorkoutDailySummaryRepositoryPort } from "../../domain/repositories/workout-daily-summary-repository.port";

@Injectable()
export class PrismaWorkoutDailySummaryRepository implements WorkoutDailySummaryRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async addCompletedSession(input: AddWorkoutSummaryInput): Promise<WorkoutDailySummary> {
    const activityDate = this.toUtcDate(input.completedAt);
    const record = await this.prisma.workoutDailySummary.upsert({
      where: { userId_activityDate: { userId: input.userId, activityDate } },
      create: { userId: input.userId, activityDate, sessionCount: 1, completedSetCount: input.completedSetCount, totalElapsedSeconds: input.elapsedSeconds, intensity: this.intensityFor(input.completedSetCount) },
      update: { sessionCount: { increment: 1 }, completedSetCount: { increment: input.completedSetCount }, totalElapsedSeconds: { increment: input.elapsedSeconds }, intensity: this.intensityFor(input.completedSetCount) },
    });
    return record;
  }

  async findByMonth(userId: string, year: number, month: number): Promise<WorkoutDailySummary[]> {
    const from = new Date(Date.UTC(year, month - 1, 1));
    const to = new Date(Date.UTC(year, month, 1));
    return this.prisma.workoutDailySummary.findMany({ where: { userId, activityDate: { gte: from, lt: to } }, orderBy: { activityDate: "asc" } });
  }

  private toUtcDate(date: Date): Date {
    const timezone = process.env.APP_TIMEZONE ?? "Asia/Seoul";
    const parts = new Intl.DateTimeFormat("en-CA", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return new Date(Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day)));
  }

  private intensityFor(completedSetCount: number): number {
    if (completedSetCount === 0) return 0;
    if (completedSetCount <= 2) return 1;
    if (completedSetCount <= 6) return 2;
    if (completedSetCount <= 12) return 3;
    return 4;
  }
}
