import { Component } from '@angular/core';
import { OffreService } from '../../services/offre.service';
import { CriterService } from '../../services/criter.service';

@Component({
  selector: 'app-offre',
  templateUrl: './offre.component.html',
  styleUrl: './offre.component.css'
})
export class OffreComponent {

   nouvelleOffre: any = {
    titre: '',
    description: '',
    dateLimite: '',
    sousCriteres: []
  };

  offres: any[] = []; // ✅ liste des offres existantes


  sousCriteresDisponibles: any[] = [];

  constructor(
    private offreService: OffreService,
    private critereService: CriterService
  ) {}

  ngOnInit(): void {
    this.loadSousCriteres();
        this.loadOffres();
  }

  loadSousCriteres() {
    this.critereService.getAll().subscribe(data => {
      this.sousCriteresDisponibles = data;
    });
  }

    loadOffres() {
    this.offreService.getAll().subscribe(data => {
      this.offres = data;
    });
  }

  toggleCritere(critere: any, event: any) {
    if (event.target.checked) {
      this.nouvelleOffre.sousCriteres.push(critere);
    } else {
      this.nouvelleOffre.sousCriteres = this.nouvelleOffre.sousCriteres.filter(
        (c: any) => c.id !== critere.id
      );
    }
  }

  ajouterOffre() {
    if (!this.nouvelleOffre.titre.trim()) return;

    this.offreService.addOffre(this.nouvelleOffre).subscribe(() => {
      alert("✅ Offre créée avec succès !");
      this.nouvelleOffre = { titre: '', description: '', dateLimite: '', sousCriteres: [] };
    });
  }

  supprimerOffre(id: number) {
  if (confirm("❌ Voulez-vous vraiment supprimer cette offre ?")) {
    this.offreService.deleteOffre(id).subscribe(() => {
      alert("🗑️ Offre supprimée avec succès !");
      this.loadOffres(); // Recharge la liste après suppression
    });
  }

  }}
