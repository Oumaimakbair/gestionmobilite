import { Component } from '@angular/core';
import { ReclamationService } from '../../services/reclamation.service';

@Component({
  selector: 'app-list-rec',
  templateUrl: './list-rec.component.html',
  styleUrl: './list-rec.component.css'
})
export class ListRecComponent {

 reclamations: any[] = [];

  constructor(private reclamationService: ReclamationService) {}

  ngOnInit(): void {
    this.loadReclamations();
  }

  // 🔹 Charger la liste
  loadReclamations(): void {
    this.reclamationService.getAll().subscribe({
      next: (data) => this.reclamations = data,
      error: (err) => console.error('Erreur de chargement :', err)
    });
  }

  // 🔹 Supprimer une réclamation
  deleteReclamation(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette réclamation ?')) {
      this.reclamationService.delete(id).subscribe({
        next: () => {
          this.reclamations = this.reclamations.filter(r => r.id !== id);
        },
        error: (err) => console.error('Erreur de suppression :', err)
      });
    }
  }

  // 🔹 Changer le statut
  toggleStatut(reclamation: any): void {
    const nouveauStatut = reclamation.statut === 'EN_ATTENTE' ? 'TRAITÉ' : 'EN_ATTENTE';
    const updatedRec = { ...reclamation, statut: nouveauStatut };

    this.reclamationService.updateStatut(reclamation.id, nouveauStatut).subscribe({
      next: () => {
        reclamation.statut = nouveauStatut;
      },
      error: (err) => console.error('Erreur lors de la mise à jour du statut :', err)
    });
  }
}
