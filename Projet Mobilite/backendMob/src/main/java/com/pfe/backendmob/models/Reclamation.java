package com.pfe.backendmob.models;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Reclamation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String sujet;
    private String description;

    private String statut; // exemple : "EN_ATTENTE", "TRAITÉ", etc.

    private LocalDateTime dateCreation;

    // Constructeurs
    public Reclamation() {
        this.dateCreation = LocalDateTime.now();
        this.statut = "EN_ATTENTE";
    }

    public Reclamation(String sujet, String description) {
        this();
        this.sujet = sujet;
        this.description = description;
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSujet() { return sujet; }
    public void setSujet(String sujet) { this.sujet = sujet; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    public LocalDateTime getDateCreation() { return dateCreation; }
    public void setDateCreation(LocalDateTime dateCreation) { this.dateCreation = dateCreation; }


}
