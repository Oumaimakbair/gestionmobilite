package com.pfe.backendmob.models;

import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
public class Enseignant extends User {

    private String matricule;
    private String grade;
    private String specialite;
    private String departement;

    // Constructeur par défaut
    public Enseignant() {
        super();
    }

    // Constructeur avec tous les champs
    public Enseignant(String nom, String prenom, String motDePasse, String email, String localisation,
                      String matricule, String grade, String specialite, String departement) {
        super(nom, prenom, motDePasse, email, localisation);
        this.matricule = matricule;
        this.grade = grade;
        this.specialite = specialite;
        this.departement = departement;
    }

    // Getters et Setters

    public String getMatricule() {
        return matricule;
    }

    public void setMatricule(String matricule) {
        this.matricule = matricule;
    }

    public String getGrade() {
        return grade;
    }

    public void setGrade(String grade) {
        this.grade = grade;
    }

    public String getSpecialite() {
        return specialite;
    }

    public void setSpecialite(String specialite) {
        this.specialite = specialite;
    }

    public String getDepartement() {
        return departement;
    }

    public void setDepartement(String departement) {
        this.departement = departement;
    }
}
