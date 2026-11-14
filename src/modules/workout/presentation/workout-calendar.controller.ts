import { Controller, Get, Query, UseGuards } from "@nestjs/common";
import { CurrentUser } from "../../../common/decorators/current-user.decorator";
import type { AuthenticatedUser } from "../../../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "../../../common/guards/jwt-auth.guard";
import { WorkoutCalendarService } from "../application/workout-calendar.service";
import { WorkoutCalendarQuery } from "./dto/workout-calendar.request";
import type { WorkoutCalendarResponse } from "./dto/workout-calendar.response";

@UseGuards(JwtAuthGuard)
@Controller("api/v1/workout-calendar")
export class WorkoutCalendarController {
  constructor(private readonly service: WorkoutCalendarService) {}

  @Get()
  findByMonth(@CurrentUser() user: AuthenticatedUser, @Query() query: WorkoutCalendarQuery): Promise<WorkoutCalendarResponse> {
    return this.service.findByMonth(user.userId, Number(query.year), Number(query.month));
  }
}
