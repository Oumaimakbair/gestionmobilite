import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReclamationService {
private apiUrl = 'http://localhost:8085/api/reclamations';

  constructor(private http: HttpClient) { }

  save(reclamation: any): Observable<any> {
    return this.http.post(this.apiUrl, reclamation);
  }


  // 🔹 Récupérer toutes les réclamations
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // 🔹 Supprimer une réclamation
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Mettre à jour le statut d’une réclamation
  updateStatut(id: number, nouveauStatut: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, { statut: nouveauStatut });
  }
}
