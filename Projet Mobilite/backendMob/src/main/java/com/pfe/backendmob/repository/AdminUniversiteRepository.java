package com.pfe.backendmob.repository;


import com.pfe.backendmob.models.AdminUniversite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AdminUniversiteRepository extends JpaRepository<AdminUniversite, Long> {
    boolean existsByEmail(String email);

    Optional<Object> findByEmail(String email);
    // Méthodes personnalisées si besoin
}
