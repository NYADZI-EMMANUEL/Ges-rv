import { Injectable } from '@angular/core';
import { User, UserLoginResponse,UserLoginRequest } from '../models/user.model';
import { USERS_MOCK } from '@mocks';


@Injectable({
  providedIn: 'root',
})
export class Security {
  private readonly TOKEN_KEY = 'token';
  private readonly USER_KEY = 'current_user';
  constructor() { }

  login (userLoginRequest:UserLoginRequest ): UserLoginResponse | null{

    const users =[...USERS_MOCK];
    const user = users.find(u => u.email === userLoginRequest.email && u.password === userLoginRequest.password);
    if (user !== undefined) {
      return {
        token: 'fake-jwt-token',
        user: user
      };
    }

      return null;
    }

    savelocalStorage(response: UserLoginResponse): void {
      localStorage.setItem(this.TOKEN_KEY, response.token!);
      localStorage.setItem(this.USER_KEY, JSON.stringify(response.user));
    }

    getCurrentUser(): UserLoginResponse | null {
      const userJson = localStorage.getItem(this.USER_KEY);
      if (userJson ) {
        const user: UserLoginResponse = {
          user: JSON.parse(userJson) as User
        };
        return user;
      }
      return null;
    }

    isAuthenticated(): boolean {
      return localStorage.getItem(this.TOKEN_KEY) !== null;
    }

    logout(): void {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
    }
}