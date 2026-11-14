import { Body, Controller, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { CurrentUser } from "../../../common/decorators/current-user.decorator";
import type { AuthenticatedUser } from "../../../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "../../../common/guards/jwt-auth.guard";
import { WorkoutSessionService } from "../application/workout-session.service";
import { CompleteWorkoutSessionRequest, UpdateWorkoutSetRequest } from "./dto/workout-session.request";
import { WorkoutSessionResponse, toWorkoutSessionResponse } from "./dto/workout-session.response";

@UseGuards(JwtAuthGuard)
@Controller("api/v1/workout-sessions")
export class WorkoutSessionController {
  constructor(private readonly service: WorkoutSessionService) {}
  @Post() async start(@CurrentUser() user: AuthenticatedUser, @Body("routineId") routineId: string): Promise<WorkoutSessionResponse> { return toWorkoutSessionResponse(await this.service.start(user.userId, routineId)); }
  @Get(":id") async findById(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string): Promise<WorkoutSessionResponse> { return toWorkoutSessionResponse(await this.service.findById(user.userId, id)); }
  @Patch(":sessionId/sets/:setId") async updateSet(@CurrentUser() user: AuthenticatedUser, @Param("sessionId") sessionId: string, @Param("setId") setId: string, @Body() request: UpdateWorkoutSetRequest): Promise<WorkoutSessionResponse> { return toWorkoutSessionResponse(await this.service.updateSet(user.userId, sessionId, setId, request)); }
  @Post(":id/complete") async complete(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string, @Body() request: CompleteWorkoutSessionRequest): Promise<WorkoutSessionResponse> { return toWorkoutSessionResponse(await this.service.complete(user.userId, id, request)); }
}
