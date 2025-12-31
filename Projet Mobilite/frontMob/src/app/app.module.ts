import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './components/home/home.component';
import { InscriptionComponent } from './components/inscription/inscription.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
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

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    InscriptionComponent,
    LoginComponent,
    AdminComponent,
    AdminUnComponent,
    EnseignantComponent,
    EtudiantComponent,
    ListEtudComponent,
    ListEnseiComponent,
    ReclamationComponent,
    ListRecComponent,
    AjecoleComponent,
    ListEcoleComponent,
    NvCandComponent,
    ListCanditatureComponent,
    ProfilComponent,
    CriterComponent,
    OffreComponent,
    PostoComponent,
    ReponseOffreComponent,
    AproposComponent,
    ContactComponent,
    StatistiquesComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
