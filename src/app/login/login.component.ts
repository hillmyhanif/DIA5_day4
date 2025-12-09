import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})

export class LoginComponent {
  loginForm: FormGroup;

  constructor(
    private router: Router,
    private fb: FormBuilder
  ) { 
    // If already logged in, redirect to home
    if(localStorage.getItem('token')) {
      this.router.navigate(['/users']);
    }

    // Create reactive form
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  login() {
    if (this.loginForm.valid) {
      localStorage.setItem('token', 'fake-jwt-token' + Date.now());
      this.router.navigate(['/users']);
    } else {
      alert('Please enter username and password');
    }
    
    // if (this.username && this.password) {
    //   localStorage.setItem('token', 'fake-jwt-token' + Date.now());
    //   this.router.navigate(['/users']);
    // } else {
    //   alert('Please enter username and password');
    // }
  }
}
