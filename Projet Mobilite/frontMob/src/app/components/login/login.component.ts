import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {


  credentials = {
    email: '',
    motDePasse: ''
  };

  message: string = '';

  constructor(private authService: AuthService, private router: Router) { }

  onLogin() {
    this.authService.login(this.credentials).subscribe({
      next: (response: any) => {
        if (response.jwtToken) {
          this.authService.setSession(response);

          // Redirection selon rôle
          switch(response.role) {
            case 'ETUDIANT':
              this.router.navigate(['/etud']);
              break;
            case 'ENSEIGNANT':
              this.router.navigate(['/ens']);
              break;
            case 'ADMIN_UNI':
              this.router.navigate(['/adu']);
              break;
            case 'ADMIN':
              this.router.navigate(['/ad']);
              break;
            default:
              this.message = 'Rôle inconnu';
              break;
          }
        } else {
          this.message = response.message || 'Erreur lors de la connexion';
        }
      },
      error: err => {
        this.message = 'Erreur serveur : ' + err.message;
      }
    });
  }

}



















































