import { Component, OnInit } from '@angular/core';
import { CriterService } from '../../services/criter.service';

@Component({
  selector: 'app-criter',
  templateUrl: './criter.component.html',
  styleUrls: ['./criter.component.css'] // <-- attention ici, c’est "styleUrls" (avec un s)
})
export class CriterComponent implements OnInit {

  nouveauCritere = { nom: '', points: 0, totalPoints: 0 }; // ✅ initialisation
  criteres: any[] = []; // ✅ initialiser aussi la liste

  constructor(private critereService: CriterService) {}

  ngOnInit(): void {
    this.loadCriteres();
  }

  loadCriteres() {
    this.critereService.getAll().subscribe(data => {
      this.criteres = data;
    });
  }

  ajouterCritere() {
    // Vérifier que le champ nom n’est pas vide
    if (!this.nouveauCritere.nom || this.nouveauCritere.nom.trim() === '') return;

    this.critereService.addCritere(this.nouveauCritere).subscribe(() => {
      this.loadCriteres();
      this.nouveauCritere = { nom: '', points: 0, totalPoints: 0 }; // reset du formulaire
    });
  }

  supprimerCritere(id: number) {
    this.critereService.deleteCritere(id).subscribe(() => {
      this.loadCriteres();
    });
  }
}
