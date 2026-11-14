import { Module } from "@nestjs/common";
import { PrismaModule } from "../../common/database/prisma.module";
import { EXERCISE_REPOSITORY } from "../exercise/domain/repositories/exercise-repository.port";
import { PrismaExerciseRepository } from "../exercise/infrastructure/prisma/prisma-exercise.repository";
import { RoutineService } from "./application/routine.service";
import { ROUTINE_REPOSITORY } from "./domain/repositories/routine-repository.port";
import { PrismaRoutineRepository } from "./infrastructure/prisma/prisma-routine.repository";
import { RoutineController } from "./presentation/routine.controller";

@Module({
  imports: [PrismaModule],
  controllers: [RoutineController],
  providers: [RoutineService, PrismaRoutineRepository, PrismaExerciseRepository, { provide: ROUTINE_REPOSITORY, useExisting: PrismaRoutineRepository }, { provide: EXERCISE_REPOSITORY, useExisting: PrismaExerciseRepository }],
})
export class WorkoutModule {}
