import { Matches } from "class-validator";

export class WorkoutCalendarQuery {
  @Matches(/^\d{4}$/)
  year!: string;

  @Matches(/^(0?[1-9]|1[0-2])$/)
  month!: string;

  get yearNumber(): number { return Number(this.year); }
  get monthNumber(): number { return Number(this.month); }
}
