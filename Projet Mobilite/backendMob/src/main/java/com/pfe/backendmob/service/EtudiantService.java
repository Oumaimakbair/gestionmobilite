package com.pfe.backendmob.service;


import com.pfe.backendmob.models.Etudiant;
import com.pfe.backendmob.repository.EtudiantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EtudiantService {

    @Autowired
    private EtudiantRepository etudiantRepository;

    // 🔹 Créer un étudiant
    public Etudiant createEtudiant(Etudiant etudiant) {
        return etudiantRepository.save(etudiant);
    }

    // 🔹 Lire tous les étudiants
    public List<Etudiant> getAllEtudiants() {
        return etudiantRepository.findAll();
    }

    // 🔹 Lire un étudiant par ID
    public Optional<Etudiant> getEtudiantById(Long id) {
        return etudiantRepository.findById(id);
    }

    // 🔹 Mettre à jour un étudiant
    public Etudiant updateEtudiant(Long id, Etudiant updatedEtudiant) {
        return etudiantRepository.findById(id)
                .map(etudiant -> {
                    etudiant.setNom(updatedEtudiant.getNom());
                    etudiant.setPrenom(updatedEtudiant.getPrenom());
                    etudiant.setEmail(updatedEtudiant.getEmail());
                    etudiant.setMotDePasse(updatedEtudiant.getMotDePasse());
                    etudiant.setLocalisation(updatedEtudiant.getLocalisation());
                    etudiant.setNumeroEtudiant(updatedEtudiant.getNumeroEtudiant());
                    etudiant.setFiliere(updatedEtudiant.getFiliere());
                    etudiant.setNiveau(updatedEtudiant.getNiveau());
                    etudiant.setUniversite(updatedEtudiant.getUniversite());
                    return etudiantRepository.save(etudiant);
                })
                .orElseThrow(() -> new RuntimeException("Étudiant non trouvé avec l'ID : " + id));
    }

    // 🔹 Supprimer un étudiant
    public void deleteEtudiant(Long id) {
        etudiantRepository.deleteById(id);
    }
}
