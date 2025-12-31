package com.pfe.backendmob.service;


import com.pfe.backendmob.models.Reclamation;
import com.pfe.backendmob.repository.ReclamationRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ReclamationService {

    private final ReclamationRepository repository;

    public ReclamationService(ReclamationRepository repository) {
        this.repository = repository;
    }

    public List<Reclamation> getAll() {
        return repository.findAll();
    }

    public Optional<Reclamation> getById(Long id) {
        return repository.findById(id);
    }

    public Reclamation create(Reclamation reclamation) {
        return repository.save(reclamation);
    }

    public Reclamation update(Long id, Reclamation updated) {
        return repository.findById(id)
                .map(r -> {
                    r.setSujet(updated.getSujet());
                    r.setDescription(updated.getDescription());
                    r.setStatut(updated.getStatut());
                    return repository.save(r);
                }).orElseThrow(() -> new RuntimeException("Réclamation non trouvée"));
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}