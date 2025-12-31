package com.pfe.backendmob.models;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoginDto {
    private String email;
    private String motDePasse;

    // Champs de réponse
    private String jwtToken;
    private String message;
    private String role;
    private String nom;
    private String prenom;
    private String localisation;
    private String universite;
    private String telephone;
    private String fonction;
    private String specialite;
    private String grade;
    private String matricule;
    private String departement;
    private String numeroEtudiant;
    private String filiere;
    private String niveau;
}
