import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { CurrentUser } from "../../../common/decorators/current-user.decorator";
import type { AuthenticatedUser } from "../../../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "../../../common/guards/jwt-auth.guard";
import { RoutineService } from "../application/routine.service";
import { CreateRoutineRequest, UpdateRoutineRequest } from "./dto/routine.request";
import { RoutineResponse, toRoutineResponse } from "./dto/routine.response";

@UseGuards(JwtAuthGuard)
@Controller("api/v1/routines")
export class RoutineController {
  constructor(private readonly routineService: RoutineService) {}
  @Post() async create(@CurrentUser() user: AuthenticatedUser, @Body() request: CreateRoutineRequest): Promise<RoutineResponse> { return toRoutineResponse(await this.routineService.create(user.userId, request)); }
  @Get() async findAll(@CurrentUser() user: AuthenticatedUser): Promise<RoutineResponse[]> { return (await this.routineService.findAll(user.userId)).map(toRoutineResponse); }
  @Get(":id") async findById(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string): Promise<RoutineResponse> { return toRoutineResponse(await this.routineService.findById(user.userId, id)); }
  @Patch(":id") async update(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string, @Body() request: UpdateRoutineRequest): Promise<RoutineResponse> { return toRoutineResponse(await this.routineService.update(user.userId, id, request)); }
  @Delete(":id") async delete(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string): Promise<void> { await this.routineService.delete(user.userId, id); }
}
