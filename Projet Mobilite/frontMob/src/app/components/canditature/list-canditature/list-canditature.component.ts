import { Component } from '@angular/core';
import { CanditatureService } from '../../../services/canditature.service';

@Component({
  selector: 'app-list-canditature',
  templateUrl: './list-canditature.component.html',
  styleUrl: './list-canditature.component.css'
})
export class ListCanditatureComponent {

   candidatures: any[] = [];
  message: string = '';

  constructor(private canditatureService: CanditatureService) {}

  ngOnInit(): void {
    this.loadCandidatures();
  }

  loadCandidatures() {
    this.canditatureService.getAllCandidatures().subscribe({
      next: (data) => {
        this.candidatures = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des candidatures :', err);
      }
    });
  }

  changerStatut(id: number, nouveauStatut: string) {
    this.canditatureService.updateStatut(id, nouveauStatut).subscribe({
      next: (data) => {
        this.message = `✅ Statut mis à jour pour ${data.nomEtudiant} (${nouveauStatut})`;
        this.loadCandidatures(); // recharger la liste après mise à jour
      },
      error: (err) => {
        console.error('Erreur lors du changement de statut :', err);
        this.message = '❌ Erreur lors du changement de statut.';
      }
    });
  }

}
