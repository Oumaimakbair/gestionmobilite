package com.pfe.backendmob.models;



import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
public class Admin extends User {

    private String telephone;

    // Constructeur par défaut
    public Admin() {
        super();
    }

    // Constructeur avec tous les champs
    public Admin(String nom, String prenom, String motDePasse, String email, String localisation, String telephone) {
        super(nom, prenom, motDePasse, email, localisation);
        this.telephone = telephone;
    }

    // Getter et Setter

    public String getTelephone() {
        return telephone;
    }

    public void setTelephone(String telephone) {
        this.telephone = telephone;
    }
}
