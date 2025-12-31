package com.pfe.backendmob.repository;

import com.pfe.backendmob.models.Etudiant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EtudiantRepository extends JpaRepository<Etudiant, Long> {


    boolean existsByEmail(String email);

    Optional<Object> findByEmail(String email);
}
