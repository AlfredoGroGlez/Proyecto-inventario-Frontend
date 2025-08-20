import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
    providedIn: 'root'
})
export class AuthenticatedGuard {

    private readonly _authService = inject(AuthService);
    private readonly _router = inject(Router);

    constructor() { }

    public canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        if (this._authService.isAuthenticated()) {
            return this._router.navigate(['/home']);
        } else {
            return true;
        }
    }
}
