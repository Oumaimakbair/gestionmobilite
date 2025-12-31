import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ListEnseignantService {

  private baseUrl = 'http://localhost:8085/api/enseignants';

  constructor(private http: HttpClient) { }

  // Récupérer tous les enseignants
  getAllEnseignants(): Observable<any> {
    return this.http.get<any>(this.baseUrl);
  }

  // Supprimer un enseignant
  deleteEnseignant(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  // Mettre à jour un enseignant
  updateEnseignant(id: number, enseignant: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, enseignant);
  }
}
