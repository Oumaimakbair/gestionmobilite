package com.pfe.backendmob.repository;

import com.pfe.backendmob.models.Candidature;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CandidatureRepository extends JpaRepository<Candidature, Long> {
    List<Candidature> findByNomFaculte(String nomFaculte);
    List<Candidature> findByStatut(Candidature.StatutCandidature statut);
    List<Candidature> findByCandidatureOuverteTrue();


    long countByStatut(Candidature.StatutCandidature statut);

    // Optionnel : stats par faculté
    long countByStatutAndNomFaculte(Candidature.StatutCandidature statut, String nomFaculte);
}
