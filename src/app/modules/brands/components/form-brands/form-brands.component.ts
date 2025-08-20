import { Component, effect, inject, input, model, output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Brand } from '../../models/brand.model';
import { NotificationsService } from '../../../../services/notifications.service';

@Component({
  selector: 'app-form-brands',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './form-brands.component.html',
  styleUrl: './form-brands.component.css'
})
export class FormBrandsComponent {
  visibleModalInput = model.required<boolean>();
  brand = input.required<Brand>();
  brandOutput = output<Brand>();

  formBrands: FormGroup = new FormGroup({});

  private readonly _notificationsService = inject(NotificationsService);

  constructor() {
    this.initFormGroup();
    this.setBrand();
  }

  closeModal() {
    this.visibleModalInput.set(false);
  }

  save() {
    if (!this.formBrands.valid) {
      this._notificationsService.warning("Favor de completar todos los campos requeridos [*].");
      return;
    }

    const brandSignal = this.brand();
    const brand = this.getData();

    if (brandSignal.id > 0) {
      brand.id = brandSignal.id;
    }

    this.brandOutput.emit(brand);
    this.formBrands.reset();
  }

  private initFormGroup() {
    this.formBrands = new FormGroup({
      brand_name: new FormControl('', [
        Validators.required
      ]),
      brand_description: new FormControl('')
    });
  }

  private getData(): Brand {
    const brand = new Brand();
    brand.name = this.formBrands.value.brand_name;
    brand.description = this.formBrands.value.brand_description

    return brand;
  }

  private setBrand() {
    effect(() => {
      const brand = this.brand();
      if (brand.id > 0) {
        this.formBrands.controls['brand_name'].setValue(brand.name)
        this.formBrands.controls['brand_description'].setValue(brand.description)
      }
    });
  }
}
