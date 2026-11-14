import { Module } from "@nestjs/common";
import { PrismaModule } from "../../common/database/prisma.module";
import { EXERCISE_REPOSITORY } from "../exercise/domain/repositories/exercise-repository.port";
import { PrismaExerciseRepository } from "../exercise/infrastructure/prisma/prisma-exercise.repository";
import { RoutineService } from "./application/routine.service";
import { ROUTINE_REPOSITORY } from "./domain/repositories/routine-repository.port";
import { PrismaRoutineRepository } from "./infrastructure/prisma/prisma-routine.repository";
import { RoutineController } from "./presentation/routine.controller";
import { WorkoutSessionService } from "./application/workout-session.service";
import { WORKOUT_SESSION_REPOSITORY } from "./domain/repositories/workout-session-repository.port";
import { PrismaWorkoutSessionRepository } from "./infrastructure/prisma/prisma-workout-session.repository";
import { WorkoutSessionController } from "./presentation/workout-session.controller";

@Module({
  imports: [PrismaModule],
  controllers: [RoutineController, WorkoutSessionController],
  providers: [RoutineService, WorkoutSessionService, PrismaRoutineRepository, PrismaExerciseRepository, PrismaWorkoutSessionRepository, { provide: ROUTINE_REPOSITORY, useExisting: PrismaRoutineRepository }, { provide: EXERCISE_REPOSITORY, useExisting: PrismaExerciseRepository }, { provide: WORKOUT_SESSION_REPOSITORY, useExisting: PrismaWorkoutSessionRepository }],
})
export class WorkoutModule {}
