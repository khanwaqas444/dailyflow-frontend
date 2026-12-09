
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  userId: number;
  name: string;
  email: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl =
     'https://api-gateway-27wn.onrender.com/api/v1/auth';

  private readonly tokenKey = 'dailyflow-token';
  private readonly userKey = 'dailyflow-user';

  constructor(private http: HttpClient) {}

  // Register new user
  register(
    request: RegisterRequest
  ): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/register`,
      request
    ).pipe(
      tap(response => this.saveSession(response))
    );
  }

  // Login existing user
  login(
    request: LoginRequest
  ): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      request
    ).pipe(
      tap(response => this.saveSession(response))
    );
  }

  // Save JWT token and user details
  private saveSession(response: AuthResponse): void {
    localStorage.setItem(
      this.tokenKey,
      response.token
    );

    localStorage.setItem(
      this.userKey,
      JSON.stringify({
        userId: response.userId,
        name: response.name,
        email: response.email
      })
    );
  }

  // Get saved JWT token
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // Get saved logged-in user
  getCurrentUser(): {
    userId: number;
    name: string;
    email: string;
  } | null {
    const userData = localStorage.getItem(this.userKey);

    if (!userData) {
      return null;
    }

    try {
      return JSON.parse(userData);
    } catch {
      return null;
    }
  }

  // Check login status
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // Logout user
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }
}
