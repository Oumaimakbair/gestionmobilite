import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InscriptionService {

   private apiUrl = 'http://localhost:8085/api/inscription'; // adapte l'URL selon ton backend

  constructor(private http: HttpClient) { }

  inscrireUtilisateur(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }
}
