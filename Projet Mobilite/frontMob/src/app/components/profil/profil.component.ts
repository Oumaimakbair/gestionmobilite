import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html',
  styleUrl: './profil.component.css'
})
export class ProfilComponent {

 user: any;
  role: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Récupérer les infos stockées dans le localStorage
    const storedUser = localStorage.getItem('user');
    this.role = localStorage.getItem('role');

    if (storedUser) {
      this.user = JSON.parse(storedUser);
    } else {
      // Si aucun utilisateur, rediriger vers la page de connexion
      this.router.navigate(['/login']);
    }
  }

  // 🔐 Déconnexion
  logout(): void {
    // Supprimer toutes les données utilisateur
    this.authService.logout();

    // Optionnel : afficher un message ou rediriger vers login
    this.router.navigate(['/log']);
  }

}
