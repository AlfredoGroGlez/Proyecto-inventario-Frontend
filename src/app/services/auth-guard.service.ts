import { inject, Injectable } from '@angular/core';
import { AuthService } from '../auth/services/auth.service';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService {

  private readonly _authService = inject(AuthService);
  private readonly _router = inject(Router);

  constructor() { }

  public canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    if (this._authService.isAuthenticated()) {
      return true;
    } else {
      this._authService.logout();
      return false;
    }
  }
}
