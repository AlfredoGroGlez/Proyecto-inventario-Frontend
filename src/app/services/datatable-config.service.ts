import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DatatableConfigService {

  defaultActions = [
    { icon: 'fa-edit', tooltip: 'Editar', color: 'color-edit', event: 'edit' },
    { icon: 'fa-trash-alt', tooltip: 'Eliminar', color: 'color-delete', event: 'delete' }
  ];

  constructor() { }
}
