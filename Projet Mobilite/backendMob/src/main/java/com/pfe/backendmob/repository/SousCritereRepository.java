package com.pfe.backendmob.repository;

import com.pfe.backendmob.models.SousCritere;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface SousCritereRepository extends JpaRepository<SousCritere, Long> {
}
