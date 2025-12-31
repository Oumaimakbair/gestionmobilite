package com.pfe.backendmob.repository;

import com.pfe.backendmob.models.Enseignant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EnseignantRepository extends JpaRepository<Enseignant, Long> {

    boolean existsByEmail(String email);

    Optional<Object> findByEmail(String email);
}
