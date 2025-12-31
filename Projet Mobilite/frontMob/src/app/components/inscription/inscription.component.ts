import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { InscriptionService } from '../../services/inscription.service';

@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.css'
})
export class InscriptionComponent {

  inscriptionForm!: FormGroup;
  message: string = '';

  constructor(private fb: FormBuilder, private inscriptionService: InscriptionService) {}

  ngOnInit(): void {
    this.inscriptionForm = this.fb.group({
      nom: [''],
      prenom: [''],
      email: [''],
      motDePasse: [''],
      localisation: [''],
      role: ['ETUDIANT'],  // valeur par défaut
      telephone: [''],
      universite: [''],
      fonction: [''],
      matricule: [''],
      specialite: [''],
      grade: [''],
      departement: [''],
      numeroEtudiant: [''],
      filiere: [''],
      niveau: ['']
    });
  }

  onSubmit(): void {
    if (this.inscriptionForm.valid) {
      this.inscriptionService.inscrireUtilisateur(this.inscriptionForm.value).subscribe({
        next: (res) => {
          this.message = res;
          this.inscriptionForm.reset({ role: 'ETUDIANT' });
        },
        error: (err) => {
          this.message = err.error || 'Erreur lors de l\'inscription';
        }
      });
    }
  }

  // Méthode pratique pour accéder au rôle facilement dans le template
  get role(): string {
    return this.inscriptionForm.get('role')?.value;
  }

}
