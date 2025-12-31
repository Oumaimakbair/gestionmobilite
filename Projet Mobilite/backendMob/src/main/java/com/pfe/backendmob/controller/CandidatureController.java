package com.pfe.backendmob.controller;

import com.pfe.backendmob.models.Candidature;
import com.pfe.backendmob.service.CandidatureService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/candidatures")
@CrossOrigin(origins = "*")
public class CandidatureController {

    private final CandidatureService candidatureService;

    public CandidatureController(CandidatureService candidatureService) {
        this.candidatureService = candidatureService;
    }

    @PostMapping
    public Candidature ajouterCandidature(@RequestBody Candidature candidature) {
        return candidatureService.ajouterCandidature(candidature);
    }

    @GetMapping
    public List<Candidature> listerCandidatures() {
        return candidatureService.listerCandidatures();
    }

    @GetMapping("/{id}")
    public Candidature getCandidature(@PathVariable Long id) {
        return candidatureService.trouverParId(id)
                .orElseThrow(() -> new RuntimeException("Candidature non trouvée"));
    }

    @DeleteMapping("/{id}")
    public void supprimerCandidature(@PathVariable Long id) {
        candidatureService.supprimerCandidature(id);
    }

    @PutMapping("/{id}/statut")
    public Candidature changerStatut(@PathVariable Long id, @RequestParam Candidature.StatutCandidature statut) {
        return candidatureService.mettreAJourStatut(id, statut);
    }

    @GetMapping("/classement")
    public List<Candidature> classerCandidatures(@RequestParam String faculte) {
        return candidatureService.classerParMerite(faculte);
    }


    @GetMapping("/statistiques")
    public Map<String, Long> getStatistiques() {
        return candidatureService.statistiquesCandidatures();
    }




}
