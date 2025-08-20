import { inject, Injectable } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { catchError, Observable, throwError } from 'rxjs';
import { ApiResponse } from '../../../models/api-response.model';
import { Product } from '../models/product.model';
import { ProductGrid } from '../models/product-grid.model';
import { ProductSale } from '../models/product-sale.model';
import { ProductSaleGrid } from '../models/product-sale-grid.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private readonly _globalServices = inject(GlobalService);

  constructor() { }

  public getAll(product_type_id: number): Observable<ApiResponse<ProductGrid>> {
    return this._globalServices.getDataFromAPI<ProductGrid>(`products/get-all/${product_type_id}`).pipe(
      catchError(error => {
        console.error('Error -- ProductsService -- getAll:', error);
        return throwError(() => new Error('Error -- ProductsService -- getAll'));
      })
    );
  }

  public insert(product: Product): Observable<ApiResponse<Product>> {
    return this._globalServices.postDataToAPI<Product>('products', product).pipe(
      catchError(error => {
        console.error('Error -- ProductsService -- insert:', error);
        return throwError(() => new Error('Error -- ProductsService -- insert'));
      })
    );
  }

  public find(id: number): Observable<ApiResponse<Product>> {
    return this._globalServices.getDataFromAPI<Product>(`products/${id}`).pipe(
      catchError(error => {
        console.error('Error -- ProductsService -- find:', error);
        return throwError(() => new Error('Error -- ProductsService -- find'));
      })
    );
  }

  public delete(id: number): Observable<ApiResponse<Product>> {
    return this._globalServices.getDataFromAPI<Product>(`products/delete/${id}`).pipe(
      catchError(error => {
        console.error('Error -- ProductsService -- delete:', error);
        return throwError(() => new Error('Error -- ProductsService -- delete'));
      })
    );
  }

  public update(product: Product): Observable<ApiResponse<Product>> {
    return this._globalServices.postDataToAPI<Product>('products/update', product).pipe(
      catchError(error => {
        console.error('Error -- ProductsService -- update:', error);
        return throwError(() => new Error('Error -- ProductsService -- update'));
      })
    );
  }

  public search(product: string | null): Observable<ApiResponse<Product>> {
    return this._globalServices.getDataFromAPI<Product>(`products/search/${product}`).pipe(
      catchError(error => {
        console.error('Error -- ProductsService -- search:', error);
        return throwError(() => new Error('Error -- ProductsService -- search'));
      })
    );
  }

  public sale(productSale: ProductSale): Observable<ApiResponse<ProductSale>> {
    return this._globalServices.postDataToAPI<ProductSale>('products/sale', productSale).pipe(
      catchError(error => {
        console.error('Error -- ProductsService -- sale:', error);
        return throwError(() => new Error('Error -- ProductsService -- sale'));
      })
    );
  }

  public getProductsSales(date: string, typeQuery: number): Observable<ApiResponse<ProductSaleGrid>> {
    return this._globalServices.getDataFromAPI<ProductSaleGrid>(`products/get-products-sales/${date}/${typeQuery}`).pipe(
      catchError(error => {
        console.error('Error -- ProductsService -- getProductsSales:', error);
        return throwError(() => new Error('Error -- ProductsService -- getProductsSales'));
      })
    );
  }

}
