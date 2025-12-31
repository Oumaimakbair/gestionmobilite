package com.pfe.backendmob.service;

import com.pfe.backendmob.models.Offre;
import com.pfe.backendmob.models.SousCritere;
import com.pfe.backendmob.repository.OffreRepository;
import com.pfe.backendmob.repository.SousCritereRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SousCritereService {

    private final SousCritereRepository repository;

    public SousCritereService(SousCritereRepository repository) {
        this.repository = repository;
    }

    public SousCritere saveSousCritere(SousCritere critere) {
        return repository.save(critere);
    }

    public List<SousCritere> getAllSousCriteres() {
        return repository.findAll();
    }

   



    @Autowired
    private OffreRepository offreRepository;

    @Transactional
    public void deleteSousCritere(Long id) {
        SousCritere sousCritere = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("SousCritere non trouvé"));

        // Supprimer la référence de toutes les offres
        List<Offre> offres = offreRepository.findAll();
        for (Offre offre : offres) {
            offre.getSousCriteres().remove(sousCritere);
        }
        offreRepository.saveAll(offres);

        // Maintenant supprimer le sous-critère
        repository.delete(sousCritere);
    }










}
