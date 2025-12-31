package com.pfe.backendmob.service;

import com.pfe.backendmob.Config.JwtUtil;
import com.pfe.backendmob.models.LoginDto;
import com.pfe.backendmob.models.*;
import com.pfe.backendmob.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class LoginService {

    @Autowired private EtudiantRepository etudiantRepository;
    @Autowired private EnseignantRepository enseignantRepository;
    @Autowired private AdminUniversiteRepository adminUniversiteRepository;
    @Autowired private AdminRepository adminRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private JwtUtil jwtUtil;

    public LoginDto login(LoginDto request) {
        String email = request.getEmail();
        String motDePasse = request.getMotDePasse();

        LoginDto response = new LoginDto();

        try {
            String role = null;

            // === ETUDIANT ===
            if (etudiantRepository.existsByEmail(email)) {
                Etudiant etudiant = (Etudiant) etudiantRepository.findByEmail(email)
                        .orElseThrow(() -> new IllegalArgumentException("Étudiant introuvable."));
                if (!passwordEncoder.matches(motDePasse, etudiant.getMotDePasse())) {
                    throw new IllegalArgumentException("Mot de passe incorrect !");
                }

                role = "ETUDIANT";
                response.setNom(etudiant.getNom());
                response.setPrenom(etudiant.getPrenom());
                response.setLocalisation(etudiant.getLocalisation());
                response.setUniversite(etudiant.getUniversite());
                response.setNumeroEtudiant(etudiant.getNumeroEtudiant());
                response.setFiliere(etudiant.getFiliere());
                response.setNiveau(etudiant.getNiveau());
            }

            // === ENSEIGNANT ===
            else if (enseignantRepository.existsByEmail(email)) {
                Enseignant enseignant = (Enseignant) enseignantRepository.findByEmail(email)
                        .orElseThrow(() -> new IllegalArgumentException("Enseignant introuvable."));
                if (!passwordEncoder.matches(motDePasse, enseignant.getMotDePasse())) {
                    throw new IllegalArgumentException("Mot de passe incorrect !");
                }

                role = "ENSEIGNANT";
                response.setNom(enseignant.getNom());
                response.setPrenom(enseignant.getPrenom());
                response.setLocalisation(enseignant.getLocalisation());
                response.setMatricule(enseignant.getMatricule());
                response.setGrade(enseignant.getGrade());
                response.setSpecialite(enseignant.getSpecialite());
                response.setDepartement(enseignant.getDepartement());
            }

            // === ADMIN UNIVERSITÉ ===
            else if (adminUniversiteRepository.existsByEmail(email)) {
                AdminUniversite adminUni = (AdminUniversite) adminUniversiteRepository.findByEmail(email)
                        .orElseThrow(() -> new IllegalArgumentException("Admin université introuvable."));
                if (!passwordEncoder.matches(motDePasse, adminUni.getMotDePasse())) {
                    throw new IllegalArgumentException("Mot de passe incorrect !");
                }

                role = "ADMIN_UNI";
                response.setNom(adminUni.getNom());
                response.setPrenom(adminUni.getPrenom());
                response.setLocalisation(adminUni.getLocalisation());
                response.setUniversite(adminUni.getUniversite());
                response.setFonction(adminUni.getFonction());
                response.setTelephone(adminUni.getTelephone());
            }

            // === ADMIN CENTRAL ===
            else if (adminRepository.existsByEmail(email)) {
                Admin admin = (Admin) adminRepository.findByEmail(email)
                        .orElseThrow(() -> new IllegalArgumentException("Admin introuvable."));
                if (!passwordEncoder.matches(motDePasse, admin.getMotDePasse())) {
                    throw new IllegalArgumentException("Mot de passe incorrect !");
                }

                role = "ADMIN";
                response.setNom(admin.getNom());
                response.setPrenom(admin.getPrenom());
                response.setLocalisation(admin.getLocalisation());
                response.setTelephone(admin.getTelephone());
            }

            // === UTILISATEUR INEXISTANT ===
            else {
                throw new IllegalArgumentException("Utilisateur non trouvé !");
            }

            // === GÉNÉRATION DU TOKEN ===
            String token = jwtUtil.generateToken(email, role);

            response.setJwtToken(token);
            response.setRole(role);
            response.setEmail(email);
            response.setMessage("Connexion réussie ✅");

            return response;

        } catch (IllegalArgumentException e) {
            response.setMessage("Erreur : " + e.getMessage());
            return response;

        } catch (Exception e) {
            response.setMessage("Erreur serveur : " + e.getMessage());
            return response;
        }
    }
}
