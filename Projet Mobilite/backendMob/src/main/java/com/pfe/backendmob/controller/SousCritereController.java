package com.pfe.backendmob.controller;

import com.pfe.backendmob.models.SousCritere;
import com.pfe.backendmob.service.SousCritereService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/criteres")
@CrossOrigin(origins = "*")
public class SousCritereController {

    private final SousCritereService service;

    public SousCritereController(SousCritereService service) {
        this.service = service;
    }

    @PostMapping
    public SousCritere addCritere(@RequestBody SousCritere critere) {
        return service.saveSousCritere(critere);
    }

    @GetMapping
    public List<SousCritere> getAllCriteres() {
        return service.getAllSousCriteres();
    }

    @DeleteMapping("/{id}")
    public void deleteCritere(@PathVariable Long id) {
        service.deleteSousCritere(id);
    }
}
