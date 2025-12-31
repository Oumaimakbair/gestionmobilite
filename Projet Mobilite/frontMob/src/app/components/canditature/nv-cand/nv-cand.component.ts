import { Component } from '@angular/core';
import { CanditatureService } from '../../../services/canditature.service';

@Component({
  selector: 'app-nv-cand',
  templateUrl: './nv-cand.component.html',
  styleUrl: './nv-cand.component.css'
})
export class NvCandComponent {

  candidature: any = {
    nomFaculte: '',
    specialite: '',
    niveauRequis: '',
    moyenneMinimale: 0,
    candidatureOuverte: true,
    nomEtudiant: '',
    prenomEtudiant: '',
    email: '',
    universiteOrigine: '',
    niveauEtude: '',
    moyenneGenerale: 0,
    lettreMotivation: '',
    noteLangue: 0,
    experienceScore: 0
  };

  message: string = '';

  constructor(private canditatureService: CanditatureService) {}

  onSubmit() {
    this.canditatureService.ajouterCandidature(this.candidature).subscribe({
      next: (data) => {
        console.log('Candidature ajoutée :', data);
        this.message = '✅ Candidature ajoutée avec succès !';
      },
      error: (err) => {
        console.error('Erreur lors de l’ajout :', err);
        this.message = '❌ Erreur lors de l’ajout de la candidature.';
      }
    });
  }

}
