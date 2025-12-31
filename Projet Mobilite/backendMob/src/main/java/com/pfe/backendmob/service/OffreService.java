package com.pfe.backendmob.service;

import com.pfe.backendmob.models.Offre;
import com.pfe.backendmob.repository.OffreRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OffreService {

    private final OffreRepository offreRepository;

    public OffreService(OffreRepository offreRepository) {
        this.offreRepository = offreRepository;
    }

    public Offre saveOffre(Offre offre) {
        return offreRepository.save(offre);
    }

    public List<Offre> getAllOffres() {
        return offreRepository.findAll();
    }

    public void deleteOffre(Long id) {
        offreRepository.deleteById(id);
    }
}
