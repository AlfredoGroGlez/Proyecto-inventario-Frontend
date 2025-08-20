import { Component, effect, inject, input, Input, OnInit, output, Signal, WritableSignal } from '@angular/core';
import { Brand } from '../../models/brand.model';
import { BrandsService } from '../../services/brands.service';
import { DatatableConfigService } from '../../../../services/datatable-config.service';
import { CommonModule } from '@angular/common';
import { GenericTableComponent } from '../../../mat-table/components/generic-table/generic-table.component';

@Component({
  selector: 'app-list-brands',
  standalone: true,
  imports: [
    CommonModule,
    GenericTableComponent
  ],
  templateUrl: './list-brands.component.html',
  styleUrl: './list-brands.component.css'
})
export class ListBrandsComponent implements OnInit {
  @Input({ required: true }) newBrandSignal!: Signal<Brand | null>;
  @Input({ required: true }) updateBrandSignal!: Signal<Brand | null>;
  @Input({ required: true }) deleteBrandSignal!: WritableSignal<number>;

  idEdit = output<number>();
  idDelete = output<number>();
  dataSource: Brand[] = [];

  columnConfig = [
    { field: 'id', label: 'ID' },
    { field: 'name', label: 'Marca' },
    { field: 'description', label: 'Descripción' },
    { field: 'actions', label: 'Acciones', isAction: true }
  ];

  actions: any;

  private readonly _brandsService = inject(BrandsService);
  private readonly _datatableConfigService = inject(DatatableConfigService);

  constructor() {
    this.newItem();
    this.updateItem();
    this.deleteItem();
  }

  ngOnInit(): void {
    this.init();
  }

  edit(userId: number) {
    this.idEdit.emit(userId);
  }

  delete(userId: number): void {
    this.idDelete.emit(userId);
  }

  private init() {
    this.getAll();
    this.actions = this._datatableConfigService.defaultActions;
  }

  private getAll(): void {
    this._brandsService.getAll().subscribe({
      next: response => {
        this.dataSource = response.dataList;
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });
  }

  private newItem(): void {
    effect(() => {
      const brand = this.newBrandSignal();
      if (brand) {
        this.dataSource = [...this.dataSource, brand];
      }
    });
  }

  private deleteItem(): void {
    effect(() => {
      const deleteBrand: number = this.deleteBrandSignal();
      if (deleteBrand > 0) {
        const index: number = this.dataSource.findIndex(item => item.id === deleteBrand);
        if (index !== -1) {
          this.dataSource.splice(index, 1);
          this.dataSource = [...this.dataSource]
        }

        this.deleteBrandSignal.set(0)
      }
    });
  }

  private updateItem(): void {
    effect(() => {
      const updateBrand = this.updateBrandSignal();
      if (updateBrand) {
        const update = this.dataSource.findIndex(el => el.id === updateBrand.id)

        let updateList = [...this.dataSource];
        updateList[update] = updateBrand;
        this.dataSource = updateList;
      }
    });
  }
}
