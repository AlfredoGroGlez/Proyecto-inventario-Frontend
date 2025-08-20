import { Component, inject, signal } from '@angular/core';
import { ListBrandsComponent } from '../list-brands/list-brands.component';
import { FormBrandsComponent } from '../form-brands/form-brands.component';
import { Brand } from '../../models/brand.model';
import { BrandsService } from '../../services/brands.service';
import { NotificationsService } from '../../../../services/notifications.service';
import { ApiResponse } from '../../../../models/api-response.model';

@Component({
  selector: 'app-main-brands',
  standalone: true,
  imports: [
    ListBrandsComponent,
    FormBrandsComponent,
  ],
  templateUrl: './main-brands.component.html',
  styleUrl: './main-brands.component.css'
})
export class MainBrandsComponent {
  visibleModal: boolean = false;
  newBrand = signal<Brand | null>(null);
  updateBrand = signal<Brand | null>(null);
  idDelete = signal<number>(0);
  brand: Brand = new Brand();

  private readonly _brandsService = inject(BrandsService);
  private readonly _notificationsService = inject(NotificationsService);

  openModal(): void {
    this.brand = new Brand();
    this.visibleModal = true;
  }

  insertBrand(brand: Brand): void {
    this.brand = new Brand();

    if (brand.id > 0) {
      this.update(brand);
      return;
    }

    this.insert(brand);
  }

  edit(id: number) {
    this.find(id);
  }

  delete(id: number) {
    this._notificationsService.swalConfirmDelete().then((confirmed) => {
      if (confirmed) {
        this.deleteBrand(id);
      }
    });
  }

  private insert(brand: Brand): void {
    this._brandsService.insert(brand).subscribe({
      next: response => {
        this.responseInsert(response);
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private update(brand: Brand): void {
    this._brandsService.update(brand).subscribe({
      next: response => {
        if (response.isCommit) {
          this._notificationsService.success(response.successMessage);
          this.visibleModal = false;
          this.updateBrand.set(response.item);
        }
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private find(id: number): void {
    this._brandsService.find(id).subscribe({
      next: response => {
        this.brand = response.dataList[0];
        this.visibleModal = true;
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private deleteBrand(id: number): void {
    this._brandsService.delete(id).subscribe({
      next: response => {
        if (response.isCommit) {
          this.idDelete.set(id);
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
      this.visibleModal = false;
      this.newBrand.set(response.item);
    }

    if (!response.isCommit) {
      this._notificationsService.info(response.errorMessage);
    }
  }

}

