import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, finalize, map, Observable, of, Subscription } from 'rxjs';
import { URL_SERVICIOS } from '../../../config/app.config';
import { LoadingService } from '../../services/loading.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { User } from '../models/user.model';
import { NotificationsService } from '../../services/notifications.service';

export type UserType = User | undefined;

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  currentUserSubject: BehaviorSubject<UserType>;

  private readonly unsubscribe: Subscription[] = [];
  private readonly _router = inject(Router);
  private readonly _http = inject(HttpClient);
  private readonly _loadingService = inject(LoadingService);
  private readonly _notificationsService = inject(NotificationsService);

  constructor() {
    this.currentUserSubject = new BehaviorSubject<UserType>(undefined);
  }

  public token: any;
  public user: any;

  public initAuth(): Promise<boolean> {
    return new Promise((resolve) => {
      const subscr = this.getUserByToken().subscribe({
        next: (user) => resolve(!!user),
        error: () => resolve(false)
      });
      this.unsubscribe.push(subscr);
    });
  }


  public login(user: string, password: string): Observable<boolean | undefined> {
    this._loadingService.show();
    return this._http.post(`${URL_SERVICIOS}${'/auth/login'}`, { user, password }).pipe(
      map((auth: any) => {
        return this.setAuthFromLocalStorage(auth);
      }),
      catchError((err) => {
        this.serverOut(err);
        return of(undefined);
      }),
      finalize(() => this._loadingService.hide())
    );
  }

  public getUserByToken(): Observable<any> {
    const auth = this.getAuthFromLocalStorage();
    if (!auth) return of(undefined);

    return of(auth).pipe(
      map((user: any) => {
        if (user) {
          this.user = user; // <- asegúrate que se asigna aquí
          this.token = localStorage.getItem('access_token'); // <- también aquí
          this.currentUserSubject.next(user);
        } else {
          this.logout();
        }
        return user;
      })
    );
  }

  public logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    this.token = null;
    this.currentUserSubject.next(undefined);
    this._router.navigate(['auth/login']);
  }

  public isAuthenticated(): boolean {
    const token = this.getToken();

    if (!token) {

      return false;
    }

    const payload = JSON.parse(atob(token.split('.')[1]))
    const exp = payload.exp * 1000;
    return Date.now() < exp;
  }

  private setAuthFromLocalStorage(auth: any): boolean {

    if (auth && auth.access_token) {
      this.setToken(auth.access_token)
      this.setUser(auth.user);
      return true;
    }

    return false;
  }

  private getAuthFromLocalStorage(): User | undefined {
    try {
      const lsValue = this.getUser();
      if (!lsValue) return undefined;

      this.token = this.getToken();
      this.user = JSON.parse(lsValue);

      return this.user;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }

  private setToken(token: string) {
    this.token = token;
    localStorage.setItem("access_token", token);
  }

  private serverOut(err: any) {
    if (err.status == 500 || err.status == 0) {
      this._notificationsService.error("Servidor fuera de servicio, favor de intentar más tarde.");
    }
  }

  public getToken(): string | null {
    return localStorage.getItem("access_token")
  }

  private setUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  public getUser(): string | null {
    return localStorage.getItem("user")
  }

}
