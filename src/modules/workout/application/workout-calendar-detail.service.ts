import { Inject, Injectable } from "@nestjs/common";
import { WORKOUT_SESSION_REPOSITORY } from "../domain/repositories/workout-session-repository.port";
import type { WorkoutSessionRepositoryPort } from "../domain/repositories/workout-session-repository.port";
import type { WorkoutCalendarDetailResponse } from "../presentation/dto/workout-calendar-detail.response";

@Injectable()
export class WorkoutCalendarDetailService {
  constructor(@Inject(WORKOUT_SESSION_REPOSITORY) private readonly repository: WorkoutSessionRepositoryPort) {}

  async findByDate(userId: string, date: string): Promise<WorkoutCalendarDetailResponse> {
    const from = this.localDateToUtc(date);
    const to = this.localDateToUtc(this.nextDate(date));
    const sessions = await this.repository.findCompletedByDate(userId, from, to);
    return {
      date,
      totalElapsedSeconds: sessions.reduce((total, session) => total + (session.props.elapsedSeconds ?? 0), 0),
      sessions: sessions.map((session) => ({
        sessionId: session.props.id,
        startedAt: session.props.startedAt,
        completedAt: session.props.completedAt as Date,
        elapsedSeconds: session.props.elapsedSeconds ?? 0,
        exercises: session.props.records.map((record) => ({
          exerciseId: record.exerciseId,
          exerciseName: record.exerciseNameSnapshot,
          exerciseType: record.exerciseType,
          order: record.order,
          sets: record.sets.map((set) => ({
            setOrder: set.setOrder,
            actualWeight: set.actualWeight,
            actualRepetitions: set.actualRepetitions,
            actualDurationSeconds: set.actualDurationSeconds,
            actualDistanceMeters: set.actualDistanceMeters,
            completed: set.completed,
          })),
        })),
      })),
    };
  }

  private nextDate(date: string): string {
    const [year, month, day] = date.split("-").map(Number);
    const next = new Date(Date.UTC(year, month - 1, day + 1));
    return `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}-${String(next.getUTCDate()).padStart(2, "0")}`;
  }

  private localDateToUtc(date: string): Date {
    const [year, month, day] = date.split("-").map(Number);
    const utcCandidate = new Date(Date.UTC(year, month - 1, day));
    const timezone = process.env.APP_TIMEZONE ?? "Asia/Seoul";
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(utcCandidate);
    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    const localAsUtc = Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day), Number(values.hour), Number(values.minute), Number(values.second));
    return new Date(utcCandidate.getTime() - (localAsUtc - utcCandidate.getTime()));
  }
}
