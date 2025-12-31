import { Component } from '@angular/core';
import { OffreService } from '../../services/offre.service';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-posto',
  templateUrl: './posto.component.html',
  styleUrl: './posto.component.css'
})
export class PostoComponent {


 offres: any[] = [];
  showForm: boolean = false;
  selectedOffre: any = null;

  // Formulaire de candidature
  candidature: any = {
    nom: '',
    prenom: '',
    email: '',
    numero: '',
    technologies: [] as string[],  // 🔥 tableau de technologies
    competences: '',
    softSkills: '',
    experience: '',
    lettreMotivation: ''
  };

  nouvelleTech: string = ''; // pour l’ajout dynamique

  constructor(private offreService: OffreService, private http: HttpClient) {}

  ngOnInit(): void {
    this.loadOffres();
  }

  loadOffres() {
    this.offreService.getAll().subscribe(data => {
      this.offres = data;
    });
  }

  ouvrirFormulaire(offre: any) {
    this.selectedOffre = offre;
    this.showForm = true;
  }

  fermerFormulaire() {
    this.showForm = false;
    this.selectedOffre = null;
    this.candidature = {
      nom: '',
      prenom: '',
      email: '',
      numero: '',
      technologies: [],
      competences: '',
      softSkills: '',
      experience: '',
      lettreMotivation: ''
    };
    this.nouvelleTech = '';
  }

  ajouterTechnologie() {
    const tech = this.nouvelleTech.trim();
    if (tech && !this.candidature.technologies.includes(tech)) {
      this.candidature.technologies.push(tech);
      this.nouvelleTech = '';
    }
  }

  supprimerTechnologie(tech: string) {
 this.candidature.technologies = this.candidature.technologies.filter((t: string) => t !== tech);

  }

envoyerCandidature() {
  if (!this.selectedOffre) return;

  // Analyse
  const score = this.calculerMatching(this.selectedOffre, this.candidature);
  const analyse = this.analyserCompetences(this.selectedOffre, this.candidature);
  const message = this.genererMessage(score);

  // Formatage Compétences
  const compCorr = analyse.correspondantes.length > 0
    ? analyse.correspondantes.map(c => `<span class="badge bg-success px-2 py-1 me-1 mb-1">✔️ ${c}</span>`).join(" ")
    : `<span class="text-muted"><i>Aucune compétence correspondante</i></span>`;

  const compManq = analyse.manquantes.length > 0
    ? analyse.manquantes.map(c => `<span class="badge bg-danger px-2 py-1 me-1 mb-1">❌ ${c}</span>`).join(" ")
    : `<span class="text-muted"><i>Aucune compétence manquante</i></span>`;

  // SwetAlert2 premium UI
  Swal.fire({
    title: `<div style="font-size:28px;font-weight:bold;">Matching : ${score}%</div>`,
    html: `
      <div style="font-size:16px; margin-bottom:10px;">${message}</div>

      <!-- BARRE DE MATCHING -->
      <div style="width:100%; background:#eee; border-radius:8px; height:14px; margin:15px 0;">
        <div style="
          height:100%;
          width:${score}%;
          background:${score >= 70 ? '#28a745' : score >= 40 ? '#ffc107' : '#dc3545'};
          border-radius:8px;
          transition:0.5s;">
        </div>
      </div>

      <hr>

      <div style="text-align:left">
        <h5>🟢 Compétences correspondantes :</h5>
        <div style="margin-bottom:10px;">
          ${compCorr}
        </div>

        <h5>🔴 Compétences manquantes :</h5>
        <div>
          ${compManq}
        </div>
      </div>
    `,
    icon: score >= 50 ? 'success' : 'warning',
    width: 650,
    padding: '1.5rem',
    backdrop: 'rgba(0,0,0,0.6)',
    confirmButtonText: '📨 Envoyer ma candidature',
    confirmButtonColor: '#3085d6',
    customClass: {
      popup: 'animated fadeInDown'
    }
  }).then(() => {
    // Envoi au backend
    const payload = {
      ...this.candidature,
      offreId: this.selectedOffre.id
    };

    this.http.post('http://localhost:8085/api/candidaturesOffre', payload)
      .subscribe(() => {
        Swal.fire({
          icon: 'success',
          title: '🎉 Candidature envoyée !',
          text: 'Votre candidature a été soumise avec succès.',
          timer: 2000,
          showConfirmButton: false
        });

        this.fermerFormulaire();
      });
  });
}

analyserCompetences(offre: any, candidature: any) {
  const competencesOffre: string[] = offre.sousCriteres.map((c: any) =>
    c.nom.toLowerCase()
  );

  const technoCandidat: string[] = candidature.technologies.map((t: string) =>
    t.toLowerCase()
  );

  const competencesText: string = (candidature.competences || "").toLowerCase();

  let correspondantes: string[] = [];
  let manquantes: string[] = [];

  competencesOffre.forEach((comp: string) => {
    if (technoCandidat.includes(comp) || competencesText.includes(comp)) {
      correspondantes.push(comp);
    } else {
      manquantes.push(comp);
    }
  });

  return { correspondantes, manquantes };
}


genererMessage(score: number): string {
  if (score >= 80) return "🌟 Excellent match ! Votre profil correspond parfaitement.";
  if (score >= 50) return "👍 Bon match ! Vous avez de bonnes chances.";
  if (score >= 30) return "⚠️ Match moyen. Certaines compétences manquent.";
  return "❌ Faible correspondance avec cette offre.";
}



calculerMatching(offre: any, candidature: any): number {
  const { correspondantes } = this.analyserCompetences(offre, candidature);
  const total = offre.sousCriteres.length;

  return Math.round((correspondantes.length / total) * 100);
}



}
