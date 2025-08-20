import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { GlobalService } from '../../../services/global.service';
import { User } from '../../../auth/models/user.model';
import { ApiResponse } from '../../../models/api-response.model';


@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private readonly _globalServices = inject(GlobalService);

  constructor() { }

  public index(): Observable<ApiResponse<User>> {
    return this._globalServices.getDataFromAPI<User>('users').pipe(
      catchError(error => {
        console.error('Error -- StationService -- index:', error);
        return throwError(() => new Error('Error -- StationService -- index'));
      })
    );
  }

}
