import { CommonModule } from '@angular/common';
import { Component, effect, inject, Input, OnInit, output, Signal, WritableSignal } from '@angular/core';
import { GenericTableComponent } from '../../../mat-table/components/generic-table/generic-table.component';
import { ProductsService } from '../../services/products.service';
import { ProductGrid } from '../../models/product-grid.model';
import { DatatableConfigService } from '../../../../services/datatable-config.service';

@Component({
  selector: 'app-list-products',
  standalone: true,
  imports: [
    CommonModule,
    GenericTableComponent
  ],
  templateUrl: './list-products.component.html',
  styleUrl: './list-products.component.css'
})
export class ListProductsComponent implements OnInit {
  @Input({ required: true }) deleteProductSignal!: WritableSignal<number>;
  @Input({ required: true }) updateProductSignal!: Signal<ProductGrid | null>;
  @Input({ required: true }) newProductSignal!: Signal<ProductGrid | null>;
  @Input({ required: true }) productTypeSignal!: WritableSignal<number>;

  idEdit = output<number>();
  idDelete = output<number>();

  dataSource: ProductGrid[] = [];
  actions: any;

  columnConfig = [
    { field: 'id', label: 'ID' },
    { field: 'code', label: 'Clave' },
    { field: 'description', label: 'Producto' },
    { field: 'brand_name', label: 'Marca' },
    { field: 'price_with_vat', label: 'Precio con IVA' },
    { field: 'discounted_price', label: 'Precio con descuento' },
    { field: 'sale_price', label: 'Precio venta' },
    { field: 'actions', label: 'Acciones', isAction: true }
  ];

  private readonly _productsService = inject(ProductsService);
  private readonly _datatableConfigService = inject(DatatableConfigService);

  constructor() {
    this.deleteItem();
    this.updateItem();
    this.newItem();
    this.reload();
  }

  ngOnInit(): void {
    this.init();
  }

  edit(id: number) {
    this.idEdit.emit(id);
  }

  delete(id: number): void {
    this.idDelete.emit(id);
  }

  private init(): void {
    this.loadProducts();
    this.actions = this._datatableConfigService.defaultActions;
  }

  private loadProducts(): void {
    this._productsService.getAll(this.productTypeSignal()).subscribe({
      next: response => {
        this.dataSource = response.dataList;
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private deleteItem(): void {
    effect(() => {
      const deleteProduct: number = this.deleteProductSignal();
      if (deleteProduct > 0) {
        const index: number = this.dataSource.findIndex(item => item.id === deleteProduct);
        if (index !== -1) {
          this.dataSource.splice(index, 1);
          this.dataSource = [...this.dataSource]
        }

        this.deleteProductSignal.set(0)
      }
    });
  }

  private updateItem(): void {
    effect(() => {
      const updateProduct = this.updateProductSignal();

      if (updateProduct) {
        const update = this.dataSource.findIndex(el => el.id == updateProduct.id)

        let updateList = [...this.dataSource];
        updateList[update] = updateProduct;
        this.dataSource = updateList;
      }
    });
  }

  private newItem(): void {
    effect(() => {
      const newProduct = this.newProductSignal();

      if (newProduct) {
        this.dataSource = [...this.dataSource, newProduct];
      }
    });

  }

  private reload(): void {
    effect(() => {
      const updateProduct = this.productTypeSignal();

      if (updateProduct) {
        this.loadProducts();
      }
    });
  }

}
