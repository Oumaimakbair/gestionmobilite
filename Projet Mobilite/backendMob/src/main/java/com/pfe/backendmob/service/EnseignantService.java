package com.pfe.backendmob.service;

import com.pfe.backendmob.models.Enseignant;

import com.pfe.backendmob.repository.EnseignantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EnseignantService {

    @Autowired
    private EnseignantRepository enseignantRepository;

    public List<Enseignant> getAllEnseignants() {
        return enseignantRepository.findAll();
    }

    public Optional<Enseignant> getEnseignantById(Long id) {
        return enseignantRepository.findById(id);
    }

    public Enseignant createEnseignant(Enseignant enseignant) {
        return enseignantRepository.save(enseignant);
    }

    public Enseignant updateEnseignant(Long id, Enseignant updatedEnseignant) {
        return enseignantRepository.findById(id).map(enseignant -> {
            enseignant.setNom(updatedEnseignant.getNom());
            enseignant.setPrenom(updatedEnseignant.getPrenom());
            enseignant.setEmail(updatedEnseignant.getEmail());
            enseignant.setMotDePasse(updatedEnseignant.getMotDePasse());
            enseignant.setLocalisation(updatedEnseignant.getLocalisation());
            enseignant.setMatricule(updatedEnseignant.getMatricule());
            enseignant.setGrade(updatedEnseignant.getGrade());
            enseignant.setSpecialite(updatedEnseignant.getSpecialite());
            enseignant.setDepartement(updatedEnseignant.getDepartement());
            return enseignantRepository.save(enseignant);
        }).orElse(null);
    }

    public boolean deleteEnseignant(Long id) {
        if (enseignantRepository.existsById(id)) {
            enseignantRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
