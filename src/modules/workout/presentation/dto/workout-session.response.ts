import { WorkoutSession } from "../../domain/entities/workout-session.entity";

export type WorkoutSessionResponse = WorkoutSession["props"];

export const toWorkoutSessionResponse = (session: WorkoutSession): WorkoutSessionResponse => session.props;
