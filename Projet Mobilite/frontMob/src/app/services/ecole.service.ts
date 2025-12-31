import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EcoleService {

 private baseUrl = 'http://localhost:8085/api/ecoles';

  constructor(private http: HttpClient) { }

  ajouterEcole(ecole: any, imageFile: File | null): Observable<any> {
    const formData = new FormData();
    formData.append('nom', ecole.nom);
    formData.append('description', ecole.description);
    formData.append('historique', ecole.historique);
    formData.append('adresse', ecole.adresse);
    formData.append('ville', ecole.ville);
    formData.append('pays', ecole.pays);
    formData.append('siteWeb', ecole.siteWeb);
    formData.append('emailContact', ecole.emailContact);

    // ✅ Vérifie avant d'ajouter l'image
    if (imageFile !== null) {
      formData.append('image', imageFile as Blob);
    }

    return this.http.post(`${this.baseUrl}/with-image`, formData);
  }

  getEcoles(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  deleteEcole(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  updateEcole(id: number, ecole: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, ecole);
  }


}
