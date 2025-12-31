package com.pfe.backendmob.repository;

import com.pfe.backendmob.models.Ecole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EcoleRepository extends JpaRepository<Ecole, Long> {
    Ecole findByNom(String nom);
}
