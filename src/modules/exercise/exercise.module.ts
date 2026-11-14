import { Module } from "@nestjs/common";
import { PrismaModule } from "../../common/database/prisma.module";
import { ExerciseService } from "./application/exercise.service";
import { EXERCISE_REPOSITORY } from "./domain/repositories/exercise-repository.port";
import { PrismaExerciseRepository } from "./infrastructure/prisma/prisma-exercise.repository";
import { ExerciseController } from "./presentation/exercise.controller";

@Module({
  imports: [PrismaModule],
  controllers: [ExerciseController],
  providers: [ExerciseService, PrismaExerciseRepository, { provide: EXERCISE_REPOSITORY, useExisting: PrismaExerciseRepository }],
})
export class ExerciseModule {}
