package com.pfe.backendmob.models;

import com.pfe.backendmob.models.SousCritere;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;


@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Offre {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titre;
    private String description;
    private LocalDate dateLimite;

    // Relation avec les sous-critères existants
    @ManyToMany
    @JoinTable(
            name = "offre_sous_critere",
            joinColumns = @JoinColumn(name = "offre_id"),
            inverseJoinColumns = @JoinColumn(name = "sous_critere_id")
    )
    private List<SousCritere> sousCriteres;

    // Getters & Setters

}
