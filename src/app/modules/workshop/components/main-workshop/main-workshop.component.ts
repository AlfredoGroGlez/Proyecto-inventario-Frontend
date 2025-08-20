import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { NgSelectModule } from '@ng-select/ng-select';
import { debounceTime, filter, switchMap } from 'rxjs';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { ProductsService } from '../../../products/services/products.service';
import { Product } from '../../../products/models/product.model';
import { NotificationsService } from '../../../../services/notifications.service';
import { ProductSale } from '../../../products/models/product-sale.model';
import { ListWorkshopComponent } from '../list-workshop/list-workshop.component';

@Component({
  selector: 'app-main-workshop',
  standalone: true,
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatAutocompleteModule,
    ListWorkshopComponent

  ],
  templateUrl: './main-workshop.component.html',
  styleUrl: './main-workshop.component.css'
})
export class MainWorkshopComponent implements OnInit {
  productCtrl = new FormControl('');
  numItems = new FormControl(1);
  filteredProducts: any[] = [];
  product: Product = new Product();

  product_id: number = 0;
  progress: number = 100;
  intervalId: any;

  private readonly _productsService = inject(ProductsService);
  private readonly _notificationsService = inject(NotificationsService);

  ngOnInit() {
    this.productCtrl.valueChanges.pipe(
      debounceTime(300),
      filter(value => typeof value === 'string' && value.length >= 3),
      switchMap(query => this._productsService.search(query))
    ).subscribe({
      next: results => {
        this.filteredProducts = results.dataList;
      },
      error: err => {
        this.resetAutocomplete();
        this.filteredProducts = [];
      }
    });
  }

  displaySelected(product: any) {
    this.filteredProducts = [];
    this.product_id = product ? product.id : 0;

    return product ? product.code + ' - - ' + product.description : '';
  }

  onProductSelected(product: any) {
    if (product) {
      this.productById(product.id)
    }
  }

  onEnterKey() {
    const scannedCode = this.productCtrl.value;
    if (scannedCode) {
      this._productsService.search(scannedCode).subscribe({
        next: response => {
          if (response.isCommit) {
            this.productById(response.dataList[0].id)
            this.resetAutocomplete();
          }
        },
        error: error => {
          console.error('Error en la petición:', error);
        }
      });
    }
  }

  startTimer() {
    this.progress = 100;
    const duration: number = 5000;
    const interval: number = 100;
    const decrement: number = 100 / (duration / interval);

    this.intervalId = setInterval(() => {
      this.progress -= decrement;
      if (this.progress <= 0) {
        this.addProduct();

        this.progress = 0;
        clearInterval(this.intervalId);
      }
    }, interval);
  }

  stopTimer(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      this.resetAutocomplete();
      this._notificationsService.info("Eliminado");
    }
  }

  private productById(id: number): void {
    this._productsService.find(id).subscribe({
      next: response => {
        this.product = response.dataList[0];
        this.startTimer();
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private addProduct(): void {
    const productSale: ProductSale = this.getProductSale();

    this._productsService.sale(productSale).subscribe({
      next: response => {
        if (response.isCommit) {
          this.resetAutocomplete();
          this._notificationsService.success(response.successMessage);
        }
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });

  }

  private resetAutocomplete(): void {
    this.product = new Product();
    this.productCtrl.reset();
    this.numItems.setValue(1);
    this.filteredProducts = [];
  }

  private getNumItems(): number | null {
    let numItems = this.numItems.value;
    if (numItems == null) return 1;

    return numItems;
  }

  private getProductSale(): ProductSale {
    const numItems = this.getNumItems();

    const productSale: ProductSale = new ProductSale();
    productSale.product_id = this.product.id;
    productSale.quantity = numItems;
    productSale.sale_price = parseInt(this.product.products_prices.sale_price.toString());
    productSale.is_active = true;
    return productSale;
  }

}
