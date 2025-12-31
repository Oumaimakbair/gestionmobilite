package com.pfe.backendmob.service;

import com.pfe.backendmob.models.Candidature;
import com.pfe.backendmob.repository.CandidatureRepository;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class CandidatureService {

    private final CandidatureRepository candidatureRepository;

    public CandidatureService(CandidatureRepository candidatureRepository) {
        this.candidatureRepository = candidatureRepository;
    }

    public Candidature ajouterCandidature(Candidature candidature) {
        candidature.setDateSoumission(java.time.LocalDate.now());
        return candidatureRepository.save(candidature);
    }

    public List<Candidature> listerCandidatures() {
        return candidatureRepository.findAll();
    }

    public Optional<Candidature> trouverParId(Long id) {
        return candidatureRepository.findById(id);
    }

    public void supprimerCandidature(Long id) {
        candidatureRepository.deleteById(id);
    }

    public Candidature mettreAJourStatut(Long id, Candidature.StatutCandidature statut) {
        Candidature c = candidatureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Candidature non trouvée"));
        c.setStatut(statut);
        return candidatureRepository.save(c);
    }

    // 🔹 Classement selon critères
    public List<Candidature> classerParMerite(String faculte) {
        return candidatureRepository.findByNomFaculte(faculte)
                .stream()
                .sorted(Comparator.comparingDouble((Candidature c) ->
                                c.getMoyenneGenerale() * 0.6 +
                                        c.getNoteLangue() * 0.2 +
                                        c.getExperienceScore() * 0.2)
                        .reversed())
                .collect(Collectors.toList());
    }




    public Map<String, Long> statistiquesCandidatures() {

        Map<String, Long> stats = new HashMap<>();

        stats.put("ACCEPTEE",
                candidatureRepository.countByStatut(Candidature.StatutCandidature.ACCEPTEE));
        stats.put("REFUSEE",
                candidatureRepository.countByStatut(Candidature.StatutCandidature.REFUSEE));
        stats.put("EN_ETUDE",
                candidatureRepository.countByStatut(Candidature.StatutCandidature.EN_ETUDE));
        stats.put("EN_ATTENTE",
                candidatureRepository.countByStatut(Candidature.StatutCandidature.EN_ATTENTE));

        return stats;
    }
}
