import { Component } from '@angular/core';
import { EtudiantService } from '../../services/etudiant.service';

@Component({
  selector: 'app-list-etud',
  templateUrl: './list-etud.component.html',
  styleUrl: './list-etud.component.css'
})
export class ListEtudComponent {
    etudiants: any[] = [];
  selectedEtudiant: any = null; // pour la mise à jour

  constructor(private etudiantService: EtudiantService) {}

  ngOnInit(): void {
    this.loadEtudiants();
  }

  // 🔹 Charger tous les étudiants
  loadEtudiants(): void {
    this.etudiantService.getAllEtudiants().subscribe({
      next: (data) => {
        this.etudiants = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des étudiants', err);
      }
    });
  }

  // 🔹 Supprimer un étudiant
  deleteEtudiant(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet étudiant ?')) {
      this.etudiantService.deleteEtudiant(id).subscribe({
        next: () => {
          this.loadEtudiants(); // recharger la liste après suppression
        },
        error: (err) => console.error('Erreur de suppression', err)
      });
    }
  }

  // 🔹 Sélectionner un étudiant pour édition
  editEtudiant(etudiant: any): void {
    this.selectedEtudiant = { ...etudiant }; // copie pour modification
  }

  // 🔹 Sauvegarder les modifications
  updateEtudiant(): void {
    if (this.selectedEtudiant && this.selectedEtudiant.id) {
      this.etudiantService.updateEtudiant(this.selectedEtudiant.id, this.selectedEtudiant).subscribe({
        next: () => {
          this.selectedEtudiant = null;
          this.loadEtudiants(); // recharger après mise à jour
        },
        error: (err) => console.error('Erreur de mise à jour', err)
      });
    }
  }

  // 🔹 Annuler la modification
  cancelEdit(): void {
    this.selectedEtudiant = null;
  }
}


