export enum GridActionResponse {
    CREATE = 1,
    READ = 2,
    UPDATE = 3,
    DELETE = 4
}

export class GridResponse {
    idRecord?: number;
    actionToExecute?: GridActionResponse | number;
}