package com.pfe.backendmob.controller;

import com.pfe.backendmob.models.InscriptionRequest;
import com.pfe.backendmob.service.InscriptionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/inscription")
@CrossOrigin(origins = "*") // Pour autoriser les appels depuis Angular par exemple
public class InscriptionController {

    @Autowired
    private InscriptionService inscriptionService;

    @PostMapping
    public ResponseEntity<String> inscrireUtilisateur(@RequestBody InscriptionRequest request) {
        try {
            inscriptionService.inscrireUtilisateur(request);
            return ResponseEntity.ok("Utilisateur inscrit avec succès.");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Erreur : " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Erreur serveur : " + e.getMessage());
        }
    }
}
