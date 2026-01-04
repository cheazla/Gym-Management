import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { LoginCredentials } from '../../data/login.model';
import { catchError, delay, Observable, of, throwError } from 'rxjs';
import { AuthResponse } from '../../data/auth-responce.model';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private apiUrl = `${environment.apiUrl}/api/auth/login`;

  constructor(private http: HttpClient) {}

  // login(credentials: LoginCredentials): Observable<AuthResponse> {
  //   return this.http
  //     .post<AuthResponse>(this.apiUrl, credentials)
  //     .pipe(catchError(this.handleError));
  // }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    console.log('Mock login:', credentials);

    if (
      credentials.email === 'admin@example.com' &&
      credentials.password === 'admin'
    ) {
      const mockResponse: AuthResponse = {
        token: 'mock-jwt-token-123',
        expiry: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        options: [],
      };

      localStorage.setItem('token', mockResponse.token);

      return of(mockResponse).pipe(delay(500));
    } else {
      return throwError(() => new Error('Invalid email or password'));
    }
  }

  logout(): void {
    localStorage.removeItem('token');
  }

  handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Backend returned an unsuccessful response code
      errorMessage = `Server returned code: ${error.status}, error message is: ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('token') ? true : false;
  }
}
