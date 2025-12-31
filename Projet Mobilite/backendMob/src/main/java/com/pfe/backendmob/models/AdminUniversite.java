package com.pfe.backendmob.models;



import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
public class AdminUniversite extends User {

    private String fonction;
    private String universite;
    private String telephone;

    // Constructeur par défaut
    public AdminUniversite() {
        super();
    }

    // Constructeur avec tous les champs
    public AdminUniversite(String nom, String prenom, String motDePasse, String email, String localisation,
                           String fonction, String universite, String telephone) {
        super(nom, prenom, motDePasse, email, localisation);
        this.fonction = fonction;
        this.universite = universite;
        this.telephone = telephone;
    }

    // Getters et Setters

    public String getFonction() {
        return fonction;
    }

    public void setFonction(String fonction) {
        this.fonction = fonction;
    }

    public String getUniversite() {
        return universite;
    }

    public void setUniversite(String universite) {
        this.universite = universite;
    }

    public String getTelephone() {
        return telephone;
    }

    public void setTelephone(String telephone) {
        this.telephone = telephone;
    }
}
