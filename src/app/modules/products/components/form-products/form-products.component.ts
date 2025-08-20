import { Component, effect, inject, Input, input, model, OnInit, output, WritableSignal } from '@angular/core';
import { Brand } from '../../../brands/models/brand.model';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { ProductType } from '../../../catalogs/models/product-type.model';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificationsService } from '../../../../services/notifications.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-form-products',
  standalone: true,
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './form-products.component.html',
  styleUrl: './form-products.component.css'
})
export class FormProductsComponent implements OnInit {
  @Input({ required: true }) productTypeSignal!: WritableSignal<number>;

  visibleModalInput = model.required<boolean>();
  brandList = input.required<Brand[]>();
  productTypes = input.required<ProductType[]>();
  product = input.required<Product>();

  productOutput = output<Product>();

  formProduct: FormGroup = new FormGroup({});
  private readonly _notificationsService = inject(NotificationsService);

  constructor() {
    this.initFormGroup();
    this.setProduct();
    this.reload();
  }

  ngOnInit(): void {
    this.setValueform();
  }

  close() {
    this.visibleModalInput.set(false);
    this.formProduct.reset();
    this.setValueform();
  }

  save(): void {
    if (!this.formProduct.valid) {
      this._notificationsService.warning("Favor de completar todos los campos requeridos [*].");
      return;
    }

    const productSignal = this.product();
    const product = this.getData();

    if (productSignal.id) {
      product.id = productSignal.id;
    }

    this.productOutput.emit(product);
    this.formProduct.reset();
    this.setValueform();
  }

  private initFormGroup(): void {
    this.formProduct = new FormGroup({
      product_code: new FormControl('', [
        Validators.required
      ]),
      product_description: new FormControl('', [
        Validators.required
      ]),
      product_type_id: new FormControl(null),
      product_brand_id: new FormControl(null, [
        Validators.required
      ]),
      product_stock: new FormControl(null),
      product_min_stock: new FormControl(null),
      product_notes: new FormControl(null),
      product_sale_price: new FormControl(null, [
        Validators.required
      ]),
      product_price_with_vat: new FormControl(null, [
        Validators.required
      ]),
      product_discounted_price: new FormControl(null, [
        Validators.required
      ]),
    });
  }

  private getData(): Product {
    const product = new Product();
    product.code = this.formProduct.value.product_code;
    product.description = this.formProduct.value.product_description;
    product.product_type_id = this.productTypeSignal();
    product.brand_id = this.formProduct.value.product_brand_id;
    product.min_stock = this.formProduct.value.product_min_stock;
    product.stock = this.formProduct.value.product_stock;
    product.notes = this.formProduct.value.product_notes;
    product.products_prices.sale_price = this.formProduct.value.product_sale_price;
    product.products_prices.price_with_vat = this.formProduct.value.product_price_with_vat;
    product.products_prices.discounted_price = this.formProduct.value.product_discounted_price;

    return product;
  }

  private setProduct(): void {
    effect(() => {
      const product = this.product();
      if (product.id > 0) {
        this.formProduct.controls['product_code'].setValue(product.code);
        this.formProduct.controls['product_description'].setValue(product.description);
        this.formProduct.controls['product_min_stock'].setValue(product.min_stock);
        this.formProduct.controls['product_stock'].setValue(product.stock);
        this.formProduct.controls['product_brand_id'].setValue(product.brand_id);
        this.formProduct.controls['product_type_id'].setValue(product.product_type_id);

        this.formProduct.controls['product_sale_price'].setValue(product.products_prices.sale_price);
        this.formProduct.controls['product_price_with_vat'].setValue(product.products_prices.price_with_vat);
        this.formProduct.controls['product_discounted_price'].setValue(product.products_prices.discounted_price);
      }
    });
  }

  private setValueform() {
    this.formProduct.controls['product_type_id'].setValue(this.productTypeSignal());
    this.formProduct.controls['product_type_id'].disable();
  }

  private reload(): void {
    effect(() => {
      const productType = this.productTypeSignal();

      if (productType) {
        this.setValueform();
      }
    });
  }

}
