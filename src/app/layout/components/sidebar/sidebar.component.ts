import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';
import { User } from '../../../auth/models/user.model';
import { LayoutSecurityService } from '../../services/layout-security.service';
import { UserMenu } from '../../models/user-menu.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

declare var $: any;

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent implements OnInit, AfterViewInit {

  public fullName: string = '';
  public userMenuList: UserMenu[] = [];

  private readonly _authService = inject(AuthService);
  private readonly _layoutSecurityService = inject(LayoutSecurityService);

  $: any;

  ngOnInit(): void {
    this.init();
  }

  ngAfterViewInit(): void {
    // Espera que el DOM esté listo
    setTimeout(() => {
      $('[data-widget="treeview"]').Treeview?.('init');
    }, 0);
  }

  logout(): void {
    this._authService.logout();
  }

  private init(): void {
    this.getUserName();
    this.getUserMenu();
  }

  private getUserName(): void {
    let getUser: any = this._authService.getUser();
    const user: User = JSON.parse(getUser);

    let userName = user.name.split(' ');
    this.fullName = `${userName[0]} ${userName[1]}`
  }

  private getUserMenu(): void {
    this._layoutSecurityService.getUserMenu().subscribe({
      next: response => {
        this.userMenuList = response.dataList;
      },
      error: error => {
        console.error('Error en la petición:', error);
      }
    });

  }


}
