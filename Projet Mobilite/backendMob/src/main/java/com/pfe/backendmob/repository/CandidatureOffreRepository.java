package com.pfe.backendmob.repository;

import com.pfe.backendmob.models.CandidatureOffre;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CandidatureOffreRepository extends JpaRepository<CandidatureOffre, Long> {
}
