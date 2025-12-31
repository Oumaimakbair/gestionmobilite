package com.pfe.backendmob.service;

import com.pfe.backendmob.models.*;
import com.pfe.backendmob.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class InscriptionService {

    @Autowired
    private EtudiantRepository etudiantRepository;

    @Autowired
    private EnseignantRepository enseignantRepository;

    @Autowired
    private AdminUniversiteRepository adminUniversiteRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public void inscrireUtilisateur(InscriptionRequest request) {
        String motDePasseCrypte = passwordEncoder.encode(request.getMotDePasse());

        switch (request.getRole().toUpperCase()) {
            case "ETUDIANT" -> {
                Etudiant etudiant = new Etudiant(
                        request.getNom(),
                        request.getPrenom(),
                        motDePasseCrypte,
                        request.getEmail(),
                        request.getLocalisation(),
                        request.getNumeroEtudiant(),
                        request.getFiliere(),
                        request.getNiveau(),
                        request.getUniversite()
                );
                etudiantRepository.save(etudiant);
            }
            case "ENSEIGNANT" -> {
                Enseignant enseignant = new Enseignant(
                        request.getNom(),
                        request.getPrenom(),
                        motDePasseCrypte,
                        request.getEmail(),
                        request.getLocalisation(),
                        request.getMatricule(),
                        request.getGrade(),
                        request.getSpecialite(),
                        request.getDepartement()
                );
                enseignantRepository.save(enseignant);
            }
            case "ADMIN_UNI" -> {
                AdminUniversite adminUni = new AdminUniversite(
                        request.getNom(),
                        request.getPrenom(),
                        motDePasseCrypte,
                        request.getEmail(),
                        request.getLocalisation(),
                        request.getFonction(),
                        request.getUniversite(),
                        request.getTelephone()
                );
                adminUniversiteRepository.save(adminUni);
            }
            case "ADMIN" -> {
                Admin admin = new Admin(
                        request.getNom(),
                        request.getPrenom(),
                        motDePasseCrypte,
                        request.getEmail(),
                        request.getLocalisation(),
                        request.getTelephone()
                );
                adminRepository.save(admin);
            }
            default -> throw new IllegalArgumentException("Rôle invalide : " + request.getRole());
        }
    }
}
