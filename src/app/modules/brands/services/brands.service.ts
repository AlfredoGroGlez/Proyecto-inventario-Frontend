import { inject, Injectable } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { Brand } from '../models/brand.model';
import { ApiResponse } from '../../../models/api-response.model';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BrandsService {

  private readonly _globalServices = inject(GlobalService);

  constructor() { }

  public getAll(): Observable<ApiResponse<Brand>> {
    return this._globalServices.getDataFromAPI<Brand>('catalogs/brands/get-all').pipe(
      catchError(error => {
        console.error('Error -- BrandsService -- getAll:', error);
        return throwError(() => new Error('Error -- BrandsService -- getAll'));
      })
    );
  }

  public getSelect(): Observable<ApiResponse<Brand>> {
    return this._globalServices.getDataFromAPI<Brand>('catalogs/brands/get-select').pipe(
      catchError(error => {
        console.error('Error -- BrandsService -- getAll:', error);
        return throwError(() => new Error('Error -- BrandsService -- getAll'));
      })
    );
  }


  public insert(brand: Brand): Observable<ApiResponse<Brand>> {
    return this._globalServices.postDataToAPI<Brand>('catalogs/brands', brand).pipe(
      catchError(error => {
        console.error('Error -- BrandsService -- insert:', error);
        return throwError(() => new Error('Error -- BrandsService -- insert'));
      })
    );
  }

  public find(id: number): Observable<ApiResponse<Brand>> {
    return this._globalServices.getDataFromAPI<Brand>(`catalogs/brands/${id}`).pipe(
      catchError(error => {
        console.error('Error -- BrandsService -- getAll:', error);
        return throwError(() => new Error('Error -- BrandsService -- getAll'));
      })
    );
  }

  public delete(id: number): Observable<ApiResponse<Brand>> {
    return this._globalServices.getDataFromAPI<Brand>(`catalogs/brands/delete/${id}`).pipe(
      catchError(error => {
        console.error('Error -- BrandsService -- getAll:', error);
        return throwError(() => new Error('Error -- BrandsService -- getAll'));
      })
    );
  }

  public update(brand: Brand): Observable<ApiResponse<Brand>> {
    return this._globalServices.postDataToAPI<Brand>('catalogs/brands/update', brand).pipe(
      catchError(error => {
        console.error('Error -- BrandsService -- insert:', error);
        return throwError(() => new Error('Error -- BrandsService -- insert'));
      })
    );
  }
}
