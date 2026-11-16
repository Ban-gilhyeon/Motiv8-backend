import { Inject, Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { EXERCISE_REPOSITORY } from "../../exercise/domain/repositories/exercise-repository.port";
import type { ExerciseRepositoryPort } from "../../exercise/domain/repositories/exercise-repository.port";
import { ROUTINE_REPOSITORY } from "../domain/repositories/routine-repository.port";
import type { RoutineRepositoryPort } from "../domain/repositories/routine-repository.port";
import { WorkoutSession } from "../domain/entities/workout-session.entity";
import { WorkoutException } from "../domain/errors/workout.exception";
import { WORKOUT_SESSION_REPOSITORY } from "../domain/repositories/workout-session-repository.port";
import type { WorkoutSessionRepositoryPort } from "../domain/repositories/workout-session-repository.port";
import { WorkoutSessionStatus } from "../domain/enums/workout-session-status";
import { CompleteWorkoutSessionRequest, UpdateWorkoutSetRequest } from "../presentation/dto/workout-session.request";
import { WORKOUT_DAILY_SUMMARY_REPOSITORY } from "../domain/repositories/workout-daily-summary-repository.port";
import type { WorkoutDailySummaryRepositoryPort } from "../domain/repositories/workout-daily-summary-repository.port";
import { WORKOUT_RECORDED_EVENT, WorkoutRecordedEvent } from "../domain/events/workout-recorded.event";

@Injectable()
export class WorkoutSessionService {
  constructor(
    @Inject(WORKOUT_SESSION_REPOSITORY) private readonly sessionRepository: WorkoutSessionRepositoryPort,
    @Inject(ROUTINE_REPOSITORY) private readonly routineRepository: RoutineRepositoryPort,
    @Inject(EXERCISE_REPOSITORY) private readonly exerciseRepository: ExerciseRepositoryPort,
    @Inject(WORKOUT_DAILY_SUMMARY_REPOSITORY) private readonly summaryRepository: WorkoutDailySummaryRepositoryPort,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async start(userId: string, routineId: string): Promise<WorkoutSession> {
    const routine = await this.routineRepository.findById(routineId);
    if (!routine || routine.props.userId !== userId) throw WorkoutException.routineNotFound();
    const records = await Promise.all(routine.props.exercises.map(async (item) => {
      const exercise = await this.exerciseRepository.findById(item.exerciseId);
      if (!exercise) throw WorkoutException.routineNotFound();
      return { id: crypto.randomUUID(), exerciseId: item.exerciseId, exerciseNameSnapshot: exercise.props.name, exerciseType: exercise.props.type, bodyPartsSnapshot: [...exercise.props.targets], order: item.order, startedAt: null, completedAt: null, sets: item.sets.map((set) => ({ id: crypto.randomUUID(), setOrder: set.setOrder, actualWeight: null, actualRepetitions: null, actualDurationSeconds: null, actualDistanceMeters: null, completed: false, completedAt: null })) };
    }));
    const now = new Date();
    return this.sessionRepository.save(WorkoutSession.restore({ id: crypto.randomUUID(), userId, routineId, status: WorkoutSessionStatus.IN_PROGRESS, startedAt: now, completedAt: null, elapsedSeconds: null, records, createdAt: now, updatedAt: now }));
  }

  async findById(userId: string, id: string): Promise<WorkoutSession> {
    const session = await this.sessionRepository.findById(id);
    if (!session) throw WorkoutException.sessionNotFound();
    this.assertOwner(session, userId);
    return session;
  }

  async updateSet(userId: string, sessionId: string, setId: string, request: UpdateWorkoutSetRequest): Promise<WorkoutSession> {
    const session = await this.findById(userId, sessionId);
    if (session.props.status !== WorkoutSessionStatus.IN_PROGRESS) throw WorkoutException.invalidState();
    const record = session.props.records.find((item) => item.sets.some((set) => set.id === setId));
    if (!record || !this.isSetInputValid(record.exerciseType, request)) throw WorkoutException.invalidInput();
    try {
      return await this.sessionRepository.updateSet(sessionId, setId, {
        ...(request.actualWeight !== undefined ? { actualWeight: request.actualWeight } : {}),
        ...(request.actualRepetitions !== undefined ? { actualRepetitions: request.actualRepetitions } : {}),
        ...(request.actualDurationSeconds !== undefined ? { actualDurationSeconds: request.actualDurationSeconds } : {}),
        ...(request.actualDistanceMeters !== undefined ? { actualDistanceMeters: request.actualDistanceMeters } : {}),
        completed: request.completed,
      });
    } catch { throw WorkoutException.invalidInput(); }
  }

  async complete(userId: string, id: string, request: CompleteWorkoutSessionRequest): Promise<WorkoutSession> {
    const session = await this.findById(userId, id);
    try {
      const completed = session.complete(request.elapsedSeconds);
      const saved = await this.sessionRepository.complete(completed);
      await this.summaryRepository.addCompletedSession({
        userId,
        completedAt: saved.props.completedAt ?? new Date(),
        completedSetCount: saved.props.records.reduce((total, record) => total + record.sets.filter((set) => set.completed).length, 0),
        elapsedSeconds: saved.props.elapsedSeconds ?? 0,
      });
      await this.eventEmitter.emitAsync(WORKOUT_RECORDED_EVENT, new WorkoutRecordedEvent(
        saved.props.id,
        userId,
        saved.props.records.reduce((total, record) => total + record.sets.filter((set) => set.completed).length, 0),
        saved.props.elapsedSeconds ?? 0,
        await this.resolveBodyParts(saved),
      ));
      return saved;
    }
    catch (error) { if (error instanceof Error) throw WorkoutException.invalidInput(); throw error; }
  }

  private assertOwner(session: WorkoutSession, userId: string): void { if (session.props.userId !== userId) throw WorkoutException.accessDenied(); }

  private async resolveBodyParts(session: WorkoutSession): Promise<readonly import("../../exercise/domain/enums/body-part").BodyPart[]> {
    const snapshot = session.props.records.flatMap((record) => record.bodyPartsSnapshot ?? []);
    if (snapshot.length > 0) return [...new Set(snapshot)];
    const exercises = await Promise.all(session.props.records.map((record) => this.exerciseRepository.findById(record.exerciseId)));
    return [...new Set(exercises.flatMap((exercise) => exercise?.props.targets ?? []))];
  }

  private isSetInputValid(type: WorkoutSession["props"]["records"][number]["exerciseType"], request: UpdateWorkoutSetRequest): boolean {
    const hasWeight = request.actualWeight !== undefined;
    const hasRepetitions = request.actualRepetitions !== undefined;
    const hasDuration = request.actualDurationSeconds !== undefined;
    const hasDistance = request.actualDistanceMeters !== undefined;
    if (type === "WEIGHT") {
      if (hasDuration || hasDistance) return false;
      return !request.completed || (hasWeight && hasRepetitions);
    }
    if (type === "BODYWEIGHT") {
      if (hasDuration || hasDistance) return false;
      return !request.completed || hasRepetitions;
    }
    if (hasWeight || hasRepetitions) return false;
    return !request.completed || hasDuration;
  }
}
