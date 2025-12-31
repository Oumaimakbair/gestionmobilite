import { Component } from '@angular/core';
import { EcoleService } from '../../../services/ecole.service';

@Component({
  selector: 'app-list-ecole',
  templateUrl: './list-ecole.component.html',
  styleUrl: './list-ecole.component.css'
})
export class ListEcoleComponent {

   ecoles: any[] = [];
  selectedEcole: any = null;
  successMessage = '';
  errorMessage = '';

  constructor(private ecoleService: EcoleService) {}

  ngOnInit(): void {
    this.getEcoles();
  }

  // ✅ Charger toutes les écoles
  getEcoles(): void {
    this.ecoleService.getEcoles().subscribe({
      next: (data) => {
        this.ecoles = data;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Erreur lors du chargement des écoles.';
      }
    });
  }

  // ✅ Supprimer une école
  deleteEcole(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette école ?')) {
      this.ecoleService.deleteEcole(id).subscribe({
        next: () => {
          this.successMessage = 'École supprimée avec succès ✅';
          this.getEcoles();
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = 'Erreur lors de la suppression ❌';
        }
      });
    }
  }

  // ✅ Sélectionner une école pour modification
  editEcole(ecole: any): void {
    this.selectedEcole = { ...ecole }; // clone pour éviter la mutation directe
  }

  // ✅ Mettre à jour une école (sans changer l’image ici)
  updateEcole(): void {
    if (this.selectedEcole && this.selectedEcole.id) {
      this.ecoleService.updateEcole(this.selectedEcole.id, this.selectedEcole).subscribe({
        next: () => {
          this.successMessage = 'École mise à jour avec succès ✅';
          this.selectedEcole = null;
          this.getEcoles();
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = 'Erreur lors de la mise à jour ❌';
        }
      });
    }
  }

  // ✅ Annuler la modification
  cancelEdit(): void {
    this.selectedEcole = null;
  }

  // ✅ Retourne l’URL d’image pour l’affichage
  getImageUrl(id: number): string {
    return `http://localhost:8085/api/ecoles/${id}/image`;
  }

}
