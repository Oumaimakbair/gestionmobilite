import { Component } from '@angular/core';
import { ReclamationService } from '../../services/reclamation.service';

@Component({
  selector: 'app-reclamation',
  templateUrl: './reclamation.component.html',
  styleUrl: './reclamation.component.css'
})
export class ReclamationComponent {

   sujet: string = '';
  description: string = '';
  message: string = '';

  constructor(private reclamationService: ReclamationService) {}

  onSubmit() {
    const reclamation = {
      sujet: this.sujet,
      description: this.description
    };

    this.reclamationService.save(reclamation).subscribe({
      next: (res) => {
        this.message = 'Réclamation enregistrée avec succès ✅';
        this.sujet = '';
        this.description = '';
      },
      error: (err) => {
        console.error(err);
        this.message = 'Erreur lors de l’enregistrement ❌';
      }
    });
  }
}


