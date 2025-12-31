import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-reponse-offre',
  templateUrl: './reponse-offre.component.html',
  styleUrl: './reponse-offre.component.css'
})
export class ReponseOffreComponent {

  candidatures: any[] = [];
  selectedCandidature: any = null;
  modalVisible: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCandidatures();
  }

  loadCandidatures() {
    this.http.get<any[]>("http://localhost:8085/api/candidaturesOffre")
      .subscribe({
        next: data => this.candidatures = data,
        error: err => console.error("Erreur API :", err)
      });
  }

  showModal(c: any) {
    this.selectedCandidature = c;
    this.modalVisible = true;
  }

  closeModal() {
    this.modalVisible = false;
  }
}
