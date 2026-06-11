package com.secureagent.repository;

import com.secureagent.entity.Threat;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ThreatRepository extends JpaRepository<Threat, Long> {
    List<Threat> findByStatus(Threat.ThreatStatus status);
    long countByStatus(Threat.ThreatStatus status);
    long countByRiskLevel(Threat.RiskLevel riskLevel);
}
