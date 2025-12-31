import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
private loginUrl = 'http://localhost:8085/api/auth/login';

  constructor(private http: HttpClient, private router: Router) { }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(this.loginUrl, credentials);
  }

  // Méthode pour stocker token et infos utilisateur dans localStorage (optionnel)
  setSession(authResult: any): void {
    localStorage.setItem('jwtToken', authResult.jwtToken);
    localStorage.setItem('role', authResult.role);
    localStorage.setItem('user', JSON.stringify(authResult));
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }
}


