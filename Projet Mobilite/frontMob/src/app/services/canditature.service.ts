import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CanditatureService {


   private baseUrl = 'http://localhost:8085/api/candidatures'; // ton backend

  constructor(private http: HttpClient) { }

  // Méthode pour ajouter une nouvelle candidature
  ajouterCandidature(candidature: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, candidature);
  }

  // (optionnel) pour voir toutes les candidatures
  getAllCandidatures(): Observable<any> {
    return this.http.get<any>(this.baseUrl);
  }


  getStatistiques() {
    return this.http.get<any>(`${this.baseUrl}/statistiques`);
  }


  // Changer le statut d'une candidature
  updateStatut(id: number, statut: string): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}/statut?statut=${statut}`, {});
  }

}
