import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EtudiantService {

  private apiUrl = 'http://localhost:8085/api/etudiants'; // ton backend Spring Boot

  constructor(private http: HttpClient) { }

  // 🔹 Récupérer tous les étudiants
  getAllEtudiants(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  // 🔹 Supprimer un étudiant
  deleteEtudiant(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // 🔹 Mettre à jour un étudiant
  updateEtudiant(id: number, etudiant: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, etudiant);
  }
}
