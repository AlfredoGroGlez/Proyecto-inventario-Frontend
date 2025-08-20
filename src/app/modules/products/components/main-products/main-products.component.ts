import { Component, inject, signal } from '@angular/core';
import { FormProductsComponent } from '../form-products/form-products.component';
import { BrandsService } from '../../../brands/services/brands.service';
import { Brand } from '../../../brands/models/brand.model';
import { CatalogsService } from '../../../catalogs/services/catalogs.service';
import { ProductType } from '../../../catalogs/models/product-type.model';
import { ListProductsComponent } from '../list-products/list-products.component';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product.model';
import { ApiResponse } from '../../../../models/api-response.model';
import { NotificationsService } from '../../../../services/notifications.service';
import { ProductGrid } from '../../models/product-grid.model';
import { ProductsSettings } from '../../global/products-settings';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-main-products',
  standalone: true,
  imports: [
    FormProductsComponent,
    ListProductsComponent
  ],
  templateUrl: './main-products.component.html',
  styleUrl: './main-products.component.css'
})
export class MainProductsComponent {
  visibleModal: boolean = false;

  updateProduct = signal<ProductGrid | null>(null);
  newProduct = signal<ProductGrid | null>(null);
  idDeleteProduct = signal<number>(0);
  product_type_id = signal<number>(0)

  brandList: Brand[] = [];
  productTypes: ProductType[] = [];
  product: Product = new Product();

  title: string = '';
  iconTitle: string = '';

  private readonly _brandsService = inject(BrandsService);
  private readonly _catalogsService = inject(CatalogsService);
  private readonly _productsService = inject(ProductsService);
  private readonly _notificationsService = inject(NotificationsService);
  private readonly _activatedRoute = inject(ActivatedRoute);

  constructor() {
    this._activatedRoute.params.subscribe(async (param) => {
      this.getTitle(param['typeId']);
    });
  }

  getTitle(typeId: string): void {
    switch (typeId) {
      case 'spare-parts':
        this.title = 'Refacciones';
        this.iconTitle = 'fa-wrench';
        this.product_type_id.set(ProductsSettings.IdProductTypes.spareParts);
        break;
      case 'car-tire':
        this.title = 'Llantas';
        this.iconTitle = 'fa-record-vinyl';
        this.product_type_id.set(ProductsSettings.IdProductTypes.carTire);
        break;
      case 'olis':
        this.title = 'Aceites';
        this.iconTitle = 'fa-vial';
        this.product_type_id.set(ProductsSettings.IdProductTypes.olis);
        break;

    }
  }

  openModal(): void {
    this.visibleModal = true;
    this.loadCatalogs();
  }

  insertBrand(product: Product): void {
    this.product = new Product();

    if (product.id > 0) {
      this.update(product);
      return;
    }

    this.insert(product);
  }

  edit(id: number) {
    this.find(id);
  }

  delete(id: number) {
    this._notificationsService.swalConfirmDelete().then((confirmed) => {
      if (confirmed) {
        this.deleteProduct(id);
      }
    });
  }

  private loadCatalogs(): void {
    this.getBrandSelect();
    this.getProductType();
  }

  private getBrandSelect(): void {
    this._brandsService.getSelect().subscribe({
      next: response => {
        this.brandList = response.dataList;
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private getProductType(): void {
    this._catalogsService.getProductType().subscribe({
      next: response => {
        this.productTypes = response.dataList;
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private insert(product: Product): void {
    this._productsService.insert(product).subscribe({
      next: response => {
        this.responseInsert(response);
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private find(id: number): void {
    this._productsService.find(id).subscribe({
      next: response => {
        this.product = response.dataList[0];
        this.openModal();
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private deleteProduct(id: number): void {
    this._productsService.delete(id).subscribe({
      next: response => {

        if (!response.isCommit) {
          this._notificationsService.info(response.errorMessage);
          return;
        }

        this.idDeleteProduct.set(id);
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private update(product: Product): void {
    this._productsService.update(product).subscribe({
      next: response => {
        if (response.isCommit) {
          this._notificationsService.success(response.successMessage);
          this.visibleModal = false;
          this.updateProduct.set(response.item);
        }
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private responseInsert<T>(response: ApiResponse<T>): void {
    if (response.isCommit) {
      this._notificationsService.success(response.successMessage);
      this.newProduct.set(response.item);
      this.visibleModal = false;
    }

    if (!response.isCommit) {
      this._notificationsService.info(response.errorMessage);
    }
  }

}
