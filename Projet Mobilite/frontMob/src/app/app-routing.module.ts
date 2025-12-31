import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InscriptionComponent } from './components/inscription/inscription.component';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { AdminComponent } from './components/dash/admin/admin.component';
import { AdminUnComponent } from './components/dash/admin-un/admin-un.component';
import { EnseignantComponent } from './components/dash/enseignant/enseignant.component';
import { EtudiantComponent } from './components/dash/etudiant/etudiant.component';
import { ListEtudComponent } from './components/list-etud/list-etud.component';
import { ListEnseiComponent } from './components/list-ensei/list-ensei.component';
import { ReclamationComponent } from './components/reclamation/reclamation.component';
import { ListRecComponent } from './components/list-rec/list-rec.component';
import { AjecoleComponent } from './components/ecole/ajecole/ajecole.component';
import { ListEcoleComponent } from './components/ecole/list-ecole/list-ecole.component';
import { NvCandComponent } from './components/canditature/nv-cand/nv-cand.component';
import { ListCanditatureComponent } from './components/canditature/list-canditature/list-canditature.component';
import { ProfilComponent } from './components/profil/profil.component';
import { CriterComponent } from './components/criter/criter.component';
import { OffreComponent } from './components/offre/offre.component';
import { PostoComponent } from './components/posto/posto.component';
import { ReponseOffreComponent } from './components/reponse-offre/reponse-offre.component';
import { AproposComponent } from './components/apropos/apropos.component';
import { ContactComponent } from './components/contact/contact.component';
import { StatistiquesComponent } from './components/statistiques/statistiques.component';


const routes: Routes = [
  { path: 'inscr', component: InscriptionComponent },
  { path: 'hm', component: HomeComponent },
  { path: 'log', component: LoginComponent },
  { path: 'ad', component: AdminComponent },
  { path: 'ens', component: EnseignantComponent },
  { path: 'lisetud', component: ListEtudComponent },
   { path: 'cr', component: CriterComponent },
   { path: 'ap', component: AproposComponent },
   { path: 'cnt', component: ContactComponent },








  { path: '', redirectTo: '/hm', pathMatch: 'full' },




{
    path: 'ad',
    component: AdminComponent,
    children: [

      { path: 'ecl', component: AjecoleComponent },
      { path: 'ecll', component: ListEcoleComponent },
        { path: 'prf', component: ProfilComponent },

    ]
  },


   {
    path: 'adu',
    component: AdminUnComponent,
    children: [
      { path: 'etudiants', component: ListEtudComponent },
      { path: 'enseignants', component: ListEnseiComponent },// sous-page Enseignants
      { path: 'lsRec', component: ListRecComponent },// sous-page Enseignants
      { path: 'lscand', component: ListCanditatureComponent },
      { path: 'prf', component: ProfilComponent },
       { path: 'ofr', component: OffreComponent },
      { path: 'repofr', component: ReponseOffreComponent },
      { path: 'st', component: StatistiquesComponent },

    ]
  },
     {
    path: 'etud',
    component: EtudiantComponent,
    children: [
      { path: 'rec', component: ReclamationComponent },
      { path: 'nvcand', component: NvCandComponent },
      { path: 'prf', component: ProfilComponent },
       { path: 'pst', component: PostoComponent },

    ]
  },





];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

