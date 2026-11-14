import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { CurrentUser } from "../../../common/decorators/current-user.decorator";
import type { AuthenticatedUser } from "../../../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "../../../common/guards/jwt-auth.guard";
import { ExerciseService } from "../application/exercise.service";
import { CreateExerciseRequest } from "./dto/create-exercise.request";
import { ExerciseResponse, toExerciseResponse } from "./dto/exercise.response";
import { UpdateExerciseRequest } from "./dto/update-exercise.request";

@UseGuards(JwtAuthGuard)
@Controller("api/v1/exercises")
export class ExerciseController {
  constructor(private readonly exerciseService: ExerciseService) {}

  @Post()
  async create(@CurrentUser() user: AuthenticatedUser, @Body() request: CreateExerciseRequest): Promise<ExerciseResponse> {
    return toExerciseResponse(await this.exerciseService.create(user.userId, request));
  }

  @Get()
  async findAll(@CurrentUser() user: AuthenticatedUser): Promise<ExerciseResponse[]> {
    return (await this.exerciseService.findAll(user.userId)).map(toExerciseResponse);
  }

  @Get(":id")
  async findById(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string): Promise<ExerciseResponse> { return toExerciseResponse(await this.exerciseService.findById(user.userId, id)); }

  @Patch(":id")
  async update(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string, @Body() request: UpdateExerciseRequest): Promise<ExerciseResponse> {
    return toExerciseResponse(await this.exerciseService.update(user.userId, id, request));
  }

  @Delete(":id")
  async delete(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string): Promise<void> { await this.exerciseService.delete(user.userId, id); }
}
