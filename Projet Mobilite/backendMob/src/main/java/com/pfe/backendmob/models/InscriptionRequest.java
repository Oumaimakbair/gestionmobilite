package com.pfe.backendmob.models;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InscriptionRequest {

    private String nom;
    private String prenom;
    private String email;
    private String motDePasse;
    private String localisation;

    private String role; // "ETUDIANT", "ENSEIGNANT", "ADMIN_UNI", "ADMIN"

    // Champs spécifiques optionnels
    private String telephone;
    private String universite;
    private String fonction;
    private String matricule;
    private String specialite;
    private String grade;
    private String departement;
    private String numeroEtudiant;
    private String filiere;
    private String niveau;

    // Getters & Setters...
}
