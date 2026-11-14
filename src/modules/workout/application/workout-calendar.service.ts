import { Inject, Injectable } from "@nestjs/common";
import { WORKOUT_DAILY_SUMMARY_REPOSITORY } from "../domain/repositories/workout-daily-summary-repository.port";
import type { WorkoutDailySummaryRepositoryPort } from "../domain/repositories/workout-daily-summary-repository.port";
import type { WorkoutCalendarResponse } from "../presentation/dto/workout-calendar.response";

@Injectable()
export class WorkoutCalendarService {
  constructor(@Inject(WORKOUT_DAILY_SUMMARY_REPOSITORY) private readonly repository: WorkoutDailySummaryRepositoryPort) {}

  async findByMonth(userId: string, year: number, month: number): Promise<WorkoutCalendarResponse> {
    const summaries = await this.repository.findByMonth(userId, year, month);
    const summaryByDate = new Map(summaries.map((summary) => [this.formatDate(summary.activityDate), summary]));
    const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
    const days = Array.from({ length: daysInMonth }, (_, index) => {
      const date = `${year}-${String(month).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`;
      const summary = summaryByDate.get(date);
      return { date, sessionCount: summary?.sessionCount ?? 0, completedSetCount: summary?.completedSetCount ?? 0, totalElapsedSeconds: summary?.totalElapsedSeconds ?? 0, intensity: summary?.intensity ?? 0, hasWorkout: Boolean(summary) };
    });
    return { year, month, days };
  }

  private formatDate(date: Date): string { return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`; }
}
