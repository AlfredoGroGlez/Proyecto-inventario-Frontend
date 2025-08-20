import { inject, Injectable } from '@angular/core';
import { catchError, finalize, map, Observable, throwError } from 'rxjs';
import { URL_SERVICIOS } from '../../config/app.config';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ApiResponse } from '../models/api-response.model';
import { AuthService } from '../auth/services/auth.service';
import { LoadingService } from './loading.service';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  private readonly _http = inject(HttpClient);
  private readonly _authservice = inject(AuthService);
  private readonly _loadingService = inject(LoadingService);

  constructor() { }

  /**
   * @summary Realiza la petición por el verbo GET hacia la API RESETful en LARAVEL.
   * @param urlService Url de endpoint.
   * @returns Retorna un objeto del tipo ApiResponse<T>.
   */
  public getDataFromAPI<T>(urlService: string): Observable<ApiResponse<T>> {
    this._loadingService.show();

    const headers = new HttpHeaders({ 'Authorization': 'Bearer ' + this._authservice.token });

    return this._http.get<ApiResponse<T>>(this.getUrlApi(urlService), { headers: headers }).pipe(
      map((response) => new ApiResponse<T>(response)), // Extraer la data si está envuelta
      catchError(this.handleError),// Siempre se ejecuta al final
      finalize(() => this._loadingService.hide())
    );
  }

  /**
   * @summary Realiza la petición por el verbo POST hacia la API RESETful en LARAVEL.
   * @param urlService Url de endpoint.
   * @returns Retorna un objeto del tipo ApiResponse<T>.
   */
  public postDataToAPI<T>(urlService: string, body: any): Observable<ApiResponse<T>> {
    this._loadingService.show();

    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + this._authservice.token,
      'Content-Type': 'application/json' // Asegúrate de que el servidor espere JSON
    });

    return this._http.post<ApiResponse<T>>(this.getUrlApi(urlService), body, { headers: headers }).pipe(
      map((response) => new ApiResponse<T>(response)), // Extraer la data si está envuelta
      catchError(this.handleError), // Manejo de errores
      finalize(() => this._loadingService.hide())
    );
  }

  /**
   * @summary Realiza la petición por el verbo POST con archivos hacia la API RESETful en LARAVEL.
   * @param urlService Url de endpoint.
   * @returns Retorna un objeto del tipo ApiResponse<T>.
   */
  public postDataFileToAPI<T>(urlService: string, body: any): Observable<ApiResponse<T>> {
    let headers = new HttpHeaders({
      'Authorization': 'Bearer ' + this._authservice.token
    });

    // No establecer Content-Type si se envía FormData
    if (!(body instanceof FormData)) {
      headers = headers.set('Content-Type', 'application/json');
    }

    return this._http.post<ApiResponse<T>>(this.getUrlApi(urlService), body, { headers }).pipe(
      map(response => new ApiResponse<T>(response)),
      catchError(this.handleError)
    );
  }

  private getUrlApi(urlService: string): string {
    return URL_SERVICIOS + '/' + urlService;
  }

  private handleError(error: any): Observable<any> {
    console.error('API Error:', error);
    return throwError(() => new Error(error));
  }

}
