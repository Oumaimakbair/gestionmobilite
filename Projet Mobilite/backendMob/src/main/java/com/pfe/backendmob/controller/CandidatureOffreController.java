package com.pfe.backendmob.controller;

import com.pfe.backendmob.models.CandidatureOffre;
import com.pfe.backendmob.services.CandidatureOffreService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/candidaturesOffre")
@CrossOrigin(origins = "*")  // autorise Angular
public class CandidatureOffreController {

    private final CandidatureOffreService service;

    public CandidatureOffreController(CandidatureOffreService service) {
        this.service = service;
    }

    // Ajouter une candidature
    @PostMapping
    public CandidatureOffre ajouter(@RequestBody CandidatureOffre candidature) {
        return service.create(candidature);
    }

    // Récupérer toutes les candidatures
    @GetMapping
    public List<CandidatureOffre> getAll() {
        return service.getAll();
    }

    // Récupérer une candidature par ID
    @GetMapping("/{id}")
    public CandidatureOffre getById(@PathVariable Long id) {
        return service.getById(id);
    }

    // Supprimer une candidature
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
