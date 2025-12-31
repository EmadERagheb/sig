import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../_services/auth';
import { TextInput } from '../_shared/_forms/text-input/text-input';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faRightToBracket, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, TextInput, FontAwesomeModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(Auth);
  private router = inject(Router);

  faLogin = faRightToBracket;
  faSpinner = faSpinner;
   isLoading = signal<boolean>(false);
  errorMessage = '';

  loginForm: FormGroup = this.fb.group({
    userName: ['', [Validators.required,]],
    password: ['', [Validators.required,]],
  });

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    const { userName, password } = this.loginForm.value;

    this.auth.login(userName, password).pipe(finalize(() => this.isLoading.set(false))).subscribe({
      next: (user) => {
        this.auth.setCurrentUser(user);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Invalid username or password';
      },
    });
  }
}
