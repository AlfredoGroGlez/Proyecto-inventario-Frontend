import { inject, Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';

@Injectable({
    providedIn: 'root'
})
export class NotificationsService {

    private readonly _toastr = inject(ToastrService);

    constructor() { }

    error(message: string): void {
        this._toastr.error(message, 'Error', {
            timeOut: 5000,
            progressBar: true,
            closeButton: true,
        });
    }

    success(message: string): void {
        this._toastr.success(message, 'Éxito', {
            timeOut: 5000,
            progressBar: true,
            closeButton: true,
        });
    }

    warning(message: string): void {
        this._toastr.warning(message, 'Advertencia', {
            timeOut: 5000,
            progressBar: true,
            closeButton: true,
        });
    }

    info(message: string): void {
        this._toastr.info(message, 'Alerta', {
            timeOut: 5000,
            progressBar: true,
            closeButton: true,
        });
    }

    swalConfirmDelete(): Promise<boolean> {
        return Swal.fire({
            //title: '¿Estás seguro?',
            text: 'Favor de confirmar la eliminación del registro',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then((result) => result.isConfirmed);
    }
}
