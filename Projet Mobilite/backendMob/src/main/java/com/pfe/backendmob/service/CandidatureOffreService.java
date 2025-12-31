package com.pfe.backendmob.services;

import com.pfe.backendmob.models.CandidatureOffre;
import com.pfe.backendmob.repository.CandidatureOffreRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CandidatureOffreService {

    private final CandidatureOffreRepository repository;

    public CandidatureOffreService(CandidatureOffreRepository repository) {
        this.repository = repository;
    }

    // Ajouter une candidature
    public CandidatureOffre create(CandidatureOffre candidature) {
        return repository.save(candidature);
    }

    // Récupérer toutes les candidatures
    public List<CandidatureOffre> getAll() {
        return repository.findAll();
    }

    // Récupérer une candidature par son ID
    public CandidatureOffre getById(Long id) {
        return repository.findById(id).orElse(null);
    }

    // Supprimer une candidature
    public void delete(Long id) {
        repository.deleteById(id);
    }
}
