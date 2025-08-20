export class ApiResponse<T> {
    entityID?: number;
    isCommit: boolean = false;
    rowAffected: number = 0;
    successMessage: string = '';
    errorID?: number;
    errorMessage: string = '';
    dataList: Array<T> = [];
    clave: string = '';
    serie: string = '';
    item: T | any = null;

    constructor(init?: Partial<ApiResponse<T>>) {
        Object.assign(this, init);
    }
}