import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { User } from '../interfaces/users';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private http = inject(HttpClient)

  private profileUrl = environment.profileUrl

  private tokenKey = 'authToken'

  constructor() { }

  getProfile() : Observable<User> {
    const token = localStorage.getItem(this.tokenKey)
    return this.http.get<User>(this.profileUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  }
}
