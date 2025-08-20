import { Component, inject, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { ListUsersComponent } from '../list-users/list-users.component';
import { User } from '../../../../auth/models/user.model';
import { FormUsersComponent } from '../form-users/form-users.component';
import { GridActionResponse, GridResponse } from '../../../../models/grid-response.model';

@Component({
  selector: 'app-main-users',
  standalone: true,
  imports: [
    ListUsersComponent,
    FormUsersComponent
  ],
  templateUrl: './main-users.component.html',
  styleUrl: './main-users.component.css'
})
export class MainUsersComponent implements OnInit {

  userList: User[] = [];
  visibleModal: boolean = false;

  private readonly _usersService = inject(UsersService);

  ngOnInit(): void {
    this.init();
  }

  openModal(): void {
    this.visibleModal = true;
  }

  actionGrid(data: GridResponse): void {
    const action: number | undefined = data.actionToExecute;

    if (action === GridActionResponse.READ) {
      this.handleReadAction(data);
    } else if (action === GridActionResponse.DELETE) {
      this.handleDeleteAction(data);
    }
  }

  handleDeleteAction(data: GridResponse) {
    throw new Error('Method not implemented.');
  }

  handleReadAction(data: GridResponse) {
    this.visibleModal = true;
  }

  private init(): void {
    this.loadUsers();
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
