import { Controller, Get, Param, UseGuards } from "@nestjs/common";
import { CurrentUser } from "../../../common/decorators/current-user.decorator";
import type { AuthenticatedUser } from "../../../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "../../../common/guards/jwt-auth.guard";
import { WorkoutCalendarDetailService } from "../application/workout-calendar-detail.service";
import { WorkoutCalendarDetailParams } from "./dto/workout-calendar-detail.request";
import type { WorkoutCalendarDetailResponse } from "./dto/workout-calendar-detail.response";

@UseGuards(JwtAuthGuard)
@Controller("api/v1/workout-calendar")
export class WorkoutCalendarDetailController {
  constructor(private readonly service: WorkoutCalendarDetailService) {}

  @Get(":date")
  findByDate(@CurrentUser() user: AuthenticatedUser, @Param() params: WorkoutCalendarDetailParams): Promise<WorkoutCalendarDetailResponse> {
    return this.service.findByDate(user.userId, params.date);
  }
}
