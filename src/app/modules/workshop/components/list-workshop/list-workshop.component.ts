import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { GenericTableComponent } from '../../../mat-table/components/generic-table/generic-table.component';
import { ProductsService } from '../../../products/services/products.service';
import { ProductSaleGrid } from '../../../products/models/product-sale-grid.model';

@Component({
  selector: 'app-list-workshop',
  standalone: true,
  imports: [
    CommonModule,
    GenericTableComponent
  ],
  templateUrl: './list-workshop.component.html',
  styleUrl: './list-workshop.component.css'
})
export class ListWorkshopComponent implements OnInit {
  dataSource: ProductSaleGrid[] = [];
  actions: any;

  columnConfig = [
    { field: 'id', label: 'ID' },
    { field: 'product_name', label: 'Producto' },
    { field: 'product_code', label: 'Código de producto' },
    { field: 'quantity', label: 'Cantidad' }
  ];

  private readonly _productsService = inject(ProductsService);

  ngOnInit(): void {
    this.loadProductsSales();
  }

  private loadProductsSales(): void {
    const date = this.getDate();

    this._productsService.getProductsSales(date, 2).subscribe({
      next: response => {
        this.dataSource = response.dataList;
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private getDate(): string {
    const fecha = new Date();

    const year = fecha.getFullYear();
    const month = String(fecha.getMonth() + 1).padStart(2, '0');
    const day = String(fecha.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
