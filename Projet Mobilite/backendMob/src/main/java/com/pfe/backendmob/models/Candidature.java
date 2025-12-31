package com.pfe.backendmob.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@Table(name = "candidatures")
public class Candidature {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🔹 Partie remplie par l’ADMIN
    private String nomFaculte;           // Nom de la faculté qui publie l’offre
    private String specialite;           // Spécialité ou domaine (optionnel)
    private String niveauRequis;         // Niveau requis (ex : Licence 3, Master 1)
    private double moyenneMinimale;      // Critère exigé
    private boolean candidatureOuverte;  // Pour indiquer si les candidatures sont ouvertes

    // 🔹 Partie remplie par l’ÉTUDIANT
    private String nomEtudiant;
    private String prenomEtudiant;
    private String email;
    private String universiteOrigine;
    private String niveauEtude;          // Niveau actuel de l’étudiant
    private double moyenneGenerale;
    @Column(length = 2000)
    private String lettreMotivation;
    private double noteLangue;           // ex : TOEFL, TCF, etc.
    private double experienceScore;      // expérience / activités / stages

    // 🔹 Données internes
    private LocalDate dateSoumission;
    @Enumerated(EnumType.STRING)
    private StatutCandidature statut = StatutCandidature.EN_ATTENTE;


    public enum StatutCandidature {
        EN_ATTENTE, ACCEPTEE, REFUSEE, EN_ETUDE
    }

    // --- Constructeurs ---
    public Candidature() {
        this.dateSoumission = LocalDate.now();
        this.candidatureOuverte = true;
    }

    // --- Getters & Setters ---
    public Long getId() { return id; }


}
