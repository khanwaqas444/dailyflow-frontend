
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserProfileRequest {
  authUserId: number;
  name: string;
  email: string;
  phone: string;
  profileImage: string;
}

export interface UserProfileResponse {
  id: number;
  authUserId: number;
  name: string;
  email: string;
  phone: string;
  profileImage: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly apiUrl =
    'http://localhost:8080/api/v1/users';

  constructor(private http: HttpClient) {}

  // POST: Create user profile
  createProfile(
    request: UserProfileRequest
  ): Observable<UserProfileResponse> {
    return this.http.post<UserProfileResponse>(
      this.apiUrl,
      request
    );
  }

  // GET: Fetch user profile by auth user ID
  getProfile(
    authUserId: number
  ): Observable<UserProfileResponse> {
    return this.http.get<UserProfileResponse>(
      `${this.apiUrl}/${authUserId}`
    );
  }

  // PUT: Update user profile
  updateProfile(
    authUserId: number,
    request: UserProfileRequest
  ): Observable<UserProfileResponse> {
    return this.http.put<UserProfileResponse>(
      `${this.apiUrl}/${authUserId}`,
      request
    );
  }
}
