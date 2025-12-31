package com.pfe.backendmob.controller;

import com.pfe.backendmob.models.LoginDto;
import com.pfe.backendmob.service.LoginService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // Permet les appels depuis Angular ou d'autres clients
public class LoginController {

    @Autowired
    private LoginService loginService;

    @PostMapping("/login")
    public ResponseEntity<LoginDto> login(@RequestBody LoginDto request) {
        try {
            LoginDto response = loginService.login(request);

            if (response.getJwtToken() == null) {
                // Cas d'erreur (mot de passe incorrect, utilisateur non trouvé, etc.)
                return ResponseEntity.badRequest().body(response);
            }

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            LoginDto error = new LoginDto();
            error.setMessage("Erreur serveur : " + e.getMessage());
            return ResponseEntity.internalServerError().body(error);
        }
    }
}
