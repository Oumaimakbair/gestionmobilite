package com.pfe.backendmob.controller;

import com.pfe.backendmob.models.Ecole;
import com.pfe.backendmob.service.EcoleService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/ecoles")
@CrossOrigin(origins = "*")
public class EcoleController {

    private final EcoleService ecoleService;

    public EcoleController(EcoleService ecoleService) {
        this.ecoleService = ecoleService;
    }

    // 🔹 CREATE (JSON sans image)
    @PostMapping
    public Ecole createEcole(@RequestBody Ecole ecole) {
        return ecoleService.createEcole(ecole);
    }

    // 🔹 GET ALL
    @GetMapping
    public List<Ecole> getAllEcoles() {
        return ecoleService.getAllEcoles();
    }

    // 🔹 GET ONE
    @GetMapping("/{id}")
    public Ecole getEcoleById(@PathVariable Long id) {
        return ecoleService.getEcoleById(id);
    }

    // 🔹 UPDATE (JSON complet)
    @PutMapping("/{id}")
    public Ecole updateEcole(@PathVariable Long id, @RequestBody Ecole ecole) {
        return ecoleService.updateEcole(id, ecole);
    }

    // 🔹 DELETE
    @DeleteMapping("/{id}")
    public void deleteEcole(@PathVariable Long id) {
        ecoleService.deleteEcole(id);
    }

    // 🔹 UPLOAD IMAGE SEULEMENT
    @PostMapping("/{id}/image")
    public Ecole uploadEcoleImage(@PathVariable Long id, @RequestParam("image") MultipartFile image) throws IOException {
        return ecoleService.updateEcoleImage(id, image);
    }

    // 🔹 GET IMAGE SEULEMENT
    @GetMapping("/{id}/image")
    public ResponseEntity<byte[]> getEcoleImage(@PathVariable Long id) {
        Ecole ecole = ecoleService.getEcoleById(id);
        byte[] image = ecole.getImage();
        if (image == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"logo_ecole_" + id + ".png\"")
                .contentType(MediaType.IMAGE_PNG)
                .body(image);
    }



    @PostMapping("/with-image")
    public ResponseEntity<Ecole> createEcoleWithImage(
            @RequestParam("nom") String nom,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam(value = "historique", required = false) String historique,
            @RequestParam(value = "adresse", required = false) String adresse,
            @RequestParam(value = "ville", required = false) String ville,
            @RequestParam(value = "pays", required = false) String pays,
            @RequestParam(value = "siteWeb", required = false) String siteWeb,
            @RequestParam(value = "emailContact", required = false) String emailContact,
            @RequestParam(value = "image", required = false) MultipartFile imageFile
    ) throws IOException {

        Ecole ecole = new Ecole();
        ecole.setNom(nom);
        ecole.setDescription(description);
        ecole.setHistorique(historique);
        ecole.setAdresse(adresse);
        ecole.setVille(ville);
        ecole.setPays(pays);
        ecole.setSiteWeb(siteWeb);
        ecole.setEmailContact(emailContact);

        // 🔹 Ajouter l’image si elle existe
        if (imageFile != null && !imageFile.isEmpty()) {
            ecole.setImage(imageFile.getBytes());
        }

        Ecole saved = ecoleService.createEcole(ecole);
        return ResponseEntity.ok(saved);
    }

}
