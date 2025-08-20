import { inject, Injectable } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { catchError, Observable, throwError } from 'rxjs';
import { ApiResponse } from '../../../models/api-response.model';
import { ProductType } from '../models/product-type.model';

@Injectable({
  providedIn: 'root'
})
export class CatalogsService {

  private readonly _globalServices = inject(GlobalService);

  constructor() { }

  public getProductType(): Observable<ApiResponse<ProductType>> {
    return this._globalServices.getDataFromAPI<ProductType>('catalogs/get-product-type').pipe(
      catchError(error => {
        console.error('Error -- CatalogsService -- getProductType:', error);
        return throwError(() => new Error('Error -- CatalogsService -- getProductType'));
      })
    );
  }
}
