package com.pfe.backendmob.models;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "ecoles")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Ecole {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    @Column(length = 2000)
    private String description;

    @Column(length = 4000)
    private String historique;

    @Lob
    @Column(columnDefinition = "LONGBLOB")
    private byte[] image; // <-- Image stockée directement dans la base

    private String adresse;
    private String ville;
    private String pays;
    private String siteWeb;
    private String emailContact;
}
