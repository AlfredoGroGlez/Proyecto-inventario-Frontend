import { Component, inject, OnInit, output } from '@angular/core';
import { User } from '../../../../auth/models/user.model';
import { UsersService } from '../../services/users.service';
import { DatatableConfigService } from '../../../../services/datatable-config.service';
import { GridActionResponse, GridResponse } from '../../../../models/grid-response.model';
import { GenericTableComponent } from '../../../mat-table/components/generic-table/generic-table.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-users',
  standalone: true,
  imports: [
    CommonModule,
    GenericTableComponent
  ],
  templateUrl: './list-users.component.html',
  styleUrl: './list-users.component.css'
})
export class ListUsersComponent implements OnInit {
  userList: User[] = [];
  IdActionOutput = output<{ data: GridResponse }>();

  columnConfig = [
    { field: 'id', label: 'ID' },
    { field: 'name', label: 'Nombre' },
    { field: 'user', label: 'Usuario' },
    { field: 'email', label: 'Correo' },
    { field: 'actions', label: 'Acciones', isAction: true }
  ];

  actions: any;

  private readonly _usersService = inject(UsersService);
  private readonly _datatableConfigService = inject(DatatableConfigService);

  ngOnInit(): void {
    this.init();
  }

  details(id: any) {

    this.IdActionOutput.emit({
      data: {
        idRecord: id,
        actionToExecute: GridActionResponse.READ
      }
    })
  }

  deleteRecord(id: any) {
    this.IdActionOutput.emit({
      data: {
        idRecord: id,
        actionToExecute: GridActionResponse.DELETE
      }
    })
  }

  private init(): void {
    this.loadUsers();
    this.actions = this._datatableConfigService.defaultActions;
  }

  private loadUsers(): void {
    this._usersService.index().subscribe({
      next: response => {
        this.userList = response.dataList;
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });

  }
}
