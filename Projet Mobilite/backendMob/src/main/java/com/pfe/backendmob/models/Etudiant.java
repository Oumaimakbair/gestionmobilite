package com.pfe.backendmob.models;

import com.pfe.backendmob.models.User;
import jakarta.persistence.Entity;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@AllArgsConstructor
@Entity
public class Etudiant extends User {

    private String numeroEtudiant;
    private String filiere;
    private String niveau;
    private String universite;

    // Constructeur par défaut
    public Etudiant() {
        super();
    }

    // Constructeur avec tous les champs
    public Etudiant(String nom, String prenom, String motDePasse, String email, String localisation,
                    String numeroEtudiant, String filiere, String niveau, String universite) {
        super(nom, prenom, motDePasse, email, localisation);
        this.numeroEtudiant = numeroEtudiant;
        this.filiere = filiere;
        this.niveau = niveau;
        this.universite = universite;
    }

    // Getters et Setters

    public String getNumeroEtudiant() {
        return numeroEtudiant;
    }

    public void setNumeroEtudiant(String numeroEtudiant) {
        this.numeroEtudiant = numeroEtudiant;
    }

    public String getFiliere() {
        return filiere;
    }

    public void setFiliere(String filiere) {
        this.filiere = filiere;
    }

    public String getNiveau() {
        return niveau;
    }

    public void setNiveau(String niveau) {
        this.niveau = niveau;
    }

    public String getUniversite() {
        return universite;
    }

    public void setUniversite(String universite) {
        this.universite = universite;
    }
}
