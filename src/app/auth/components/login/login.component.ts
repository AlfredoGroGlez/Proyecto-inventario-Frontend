import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { first } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  public loginForm: FormGroup = new FormGroup({});
  public submitted = false;

  public defaultAuth: any = {
    user: 'Alfredo.Guerrero',
    password: '12345678',
  };

  private readonly _router = inject(Router);
  private readonly _authService = inject(AuthService);

  constructor() {
    this.initForm();
  }

  public login(): void {
    this.submitted = true;
    if (this.loginForm.invalid) return;

    this.submitted = false;

    this._authService.login(this.loginForm.value.user, this.loginForm.value.password)
      .pipe(first())
      .subscribe((user: any) => {
        if (user) {
          this._router.navigate(['/home']); // redirige a ruta protegida
        } else {
          //this.hasError = true;
        }
      });
  }

  private initForm(): void {
    this.loginForm = new FormGroup({
      user: new FormControl(this.defaultAuth.user, [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100)
      ]),
      password: new FormControl(this.defaultAuth.password, [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100)
      ]),
    });
  }
}
