import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, tap } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient)
  private router = inject(Router)

  private apiUrl = environment.apiUrl
  private tokenKey = 'authToken'

  isAuthenticated = new BehaviorSubject<boolean>(false);

  constructor() {
    this.checkAuthState();
  }

  login(username: string, password: string) {
    return this.http.post<{ accessToken: String}>(this.apiUrl, {username, password}).pipe(
      tap((response) => {
        localStorage.setItem(this.tokenKey, response.accessToken);
        this.isAuthenticated.next(true);
      })
    );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    this.isAuthenticated.next(false);
    this.router.navigate(['/login'], { replaceUrl: true});
  }

  private checkAuthState() {
    const token = localStorage.getItem(this.tokenKey);
    this.isAuthenticated.next(!!token);
  }
}
