import { Component } from '@angular/core';
import { ListEnseignantService } from '../../services/list-enseignant.service';

@Component({
  selector: 'app-list-ensei',
  templateUrl: './list-ensei.component.html',
  styleUrl: './list-ensei.component.css'
})
export class ListEnseiComponent {

  enseignants: any[] = [];
  selectedEnseignant: any = null;

  constructor(private enseignantService: ListEnseignantService) {}

  ngOnInit(): void {
    this.loadEnseignants();
  }

  loadEnseignants(): void {
    this.enseignantService.getAllEnseignants().subscribe({
      next: (data) => this.enseignants = data,
      error: (err) => console.error('Erreur lors du chargement :', err)
    });
  }

  deleteEnseignant(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet enseignant ?')) {
      this.enseignantService.deleteEnseignant(id).subscribe({
        next: () => {
          this.enseignants = this.enseignants.filter(e => e.id !== id);
        },
        error: (err) => console.error('Erreur de suppression :', err)
      });
    }
  }

  selectForEdit(enseignant: any): void {
    this.selectedEnseignant = { ...enseignant }; // Copie pour édition
  }

  updateEnseignant(): void {
    if (this.selectedEnseignant) {
      this.enseignantService.updateEnseignant(this.selectedEnseignant.id, this.selectedEnseignant).subscribe({
        next: () => {
          this.selectedEnseignant = null;
          this.loadEnseignants();
        },
        error: (err) => console.error('Erreur de mise à jour :', err)
      });
    }
  }

  cancelEdit(): void {
    this.selectedEnseignant = null;
  }
}



