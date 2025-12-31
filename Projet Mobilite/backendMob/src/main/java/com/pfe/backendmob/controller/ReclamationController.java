package com.pfe.backendmob.controller;

import com.pfe.backendmob.models.Reclamation;
import com.pfe.backendmob.service.ReclamationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200") // autorise Angular
@RestController
@RequestMapping("/api/reclamations")
public class ReclamationController {

    private final ReclamationService service;

    public ReclamationController(ReclamationService service) {
        this.service = service;
    }

    @GetMapping
    public List<Reclamation> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Reclamation getById(@PathVariable Long id) {
        return service.getById(id).orElseThrow(() -> new RuntimeException("Réclamation non trouvée"));
    }

    @PostMapping
    public Reclamation create(@RequestBody Reclamation reclamation) {
        return service.create(reclamation);
    }

    @PutMapping("/{id}")
    public Reclamation update(@PathVariable Long id, @RequestBody Reclamation reclamation) {
        return service.update(id, reclamation);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
