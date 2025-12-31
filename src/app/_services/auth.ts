import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { AuthUser } from '../_models/users/auth-user';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = environment.apiUrl;
  private http = inject(HttpClient);
  private currentUser = signal<AuthUser | null>(null);
  
  isLoggedIn = computed(() => this.currentUser() !== null);
  
  login(userName:string , password:string){
    return this.http.post<AuthUser>(`${this.apiUrl}/api/auth/login`, { userName, password });
  } 
  logout(){
    this.currentUser.set(null);
  }
  getCurrentUser(){
    return this.currentUser();
  } 
  setCurrentUser(user: AuthUser){
    this.currentUser.set(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  }
  getCurrentUserFromLocalStorage(){
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if(user){
      this.setCurrentUser(user);
    }
    return user;
  }

}
