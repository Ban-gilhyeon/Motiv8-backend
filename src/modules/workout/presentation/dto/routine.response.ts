import { Routine } from "../../domain/entities/routine.entity";

export type RoutineResponse = Routine["props"];

export const toRoutineResponse = (routine: Routine): RoutineResponse => routine.props;
