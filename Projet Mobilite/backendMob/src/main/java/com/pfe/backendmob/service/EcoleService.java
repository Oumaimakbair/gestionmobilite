package com.pfe.backendmob.service;
import com.pfe.backendmob.models.Ecole;
import com.pfe.backendmob.repository.EcoleRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class EcoleService {

    private final EcoleRepository ecoleRepository;

    public EcoleService(EcoleRepository ecoleRepository) {
        this.ecoleRepository = ecoleRepository;
    }

    // 🔹 CREATE
    public Ecole createEcole(Ecole ecole) {
        return ecoleRepository.save(ecole);
    }

    // 🔹 READ (toutes les écoles)
    public List<Ecole> getAllEcoles() {
        return ecoleRepository.findAll();
    }

    // 🔹 READ (une école)
    public Ecole getEcoleById(Long id) {
        return ecoleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("École non trouvée avec l'id : " + id));
    }

    // 🔹 UPDATE
    public Ecole updateEcole(Long id, Ecole ecoleDetails) {
        Ecole ecole = getEcoleById(id);
        ecole.setNom(ecoleDetails.getNom());
        ecole.setDescription(ecoleDetails.getDescription());
        ecole.setHistorique(ecoleDetails.getHistorique());
        ecole.setAdresse(ecoleDetails.getAdresse());
        ecole.setVille(ecoleDetails.getVille());
        ecole.setPays(ecoleDetails.getPays());
        ecole.setSiteWeb(ecoleDetails.getSiteWeb());
        ecole.setEmailContact(ecoleDetails.getEmailContact());
        if (ecoleDetails.getImage() != null) {
            ecole.setImage(ecoleDetails.getImage());
        }
        return ecoleRepository.save(ecole);
    }

    // 🔹 DELETE
    public void deleteEcole(Long id) {
        ecoleRepository.deleteById(id);
    }

    // 🔹 UPDATE IMAGE SEULEMENT
    public Ecole updateEcoleImage(Long id, MultipartFile imageFile) throws IOException {
        Ecole ecole = getEcoleById(id);
        ecole.setImage(imageFile.getBytes());
        return ecoleRepository.save(ecole);
    }
}
