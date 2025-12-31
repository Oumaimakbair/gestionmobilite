import { Component } from '@angular/core';
import { EcoleService } from '../../../services/ecole.service';

@Component({
  selector: 'app-ajecole',
  templateUrl: './ajecole.component.html',
  styleUrl: './ajecole.component.css'
})
export class AjecoleComponent {
 ecole = {
    nom: '',
    description: '',
    historique: '',
    adresse: '',
    ville: '',
    pays: '',
    siteWeb: '',
    emailContact: ''
  };

  imageFile: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;
  successMessage = '';
  errorMessage = '';

  constructor(private ecoleService: EcoleService) {}

  // ✅ Sélection du fichier et prévisualisation
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.imageFile = file;
      const reader = new FileReader();
      reader.onload = () => this.imagePreview = reader.result;
      reader.readAsDataURL(file);
    } else {
      this.imageFile = null;
      this.imagePreview = null;
    }
  }

  // ✅ Envoi du formulaire
  onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.ecole.nom) {
      this.errorMessage = 'Veuillez saisir le nom de l’école.';
      return;
    }

    this.ecoleService.ajouterEcole(this.ecole, this.imageFile).subscribe({
      next: () => {
        this.successMessage = 'École ajoutée avec succès ✅';
        this.resetForm();
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Erreur lors de l’ajout de l’école ❌';
      }
    });
  }

  // ✅ Réinitialisation du formulaire
  resetForm(): void {
    this.ecole = {
      nom: '',
      description: '',
      historique: '',
      adresse: '',
      ville: '',
      pays: '',
      siteWeb: '',
      emailContact: ''
    };
    this.imageFile = null;
    this.imagePreview = null;
  }

}
