import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(username: string, password: string) {
    localStorage.setItem('token', 'mock-token');
    localStorage.setItem('username', username || 'user');
    return true;
  }
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  }
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
