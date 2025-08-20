import { inject, Injectable } from '@angular/core';
import { GlobalService } from '../../services/global.service';
import { catchError, Observable, throwError } from 'rxjs';
import { ApiResponse } from '../../models/api-response.model';
import { UserMenu } from '../models/user-menu.model';

@Injectable({
  providedIn: 'root'
})
export class LayoutSecurityService {

  private readonly _globalServices = inject(GlobalService);

  constructor() { }

  public getUserMenu(): Observable<ApiResponse<UserMenu>> {
    return this._globalServices.getDataFromAPI<UserMenu>('security/user-menu').pipe(
      catchError(error => {
        console.error('Error -- StationService -- index:', error);
        return throwError(() => new Error('Error -- StationService -- index'));
      })
    );
  }
}
