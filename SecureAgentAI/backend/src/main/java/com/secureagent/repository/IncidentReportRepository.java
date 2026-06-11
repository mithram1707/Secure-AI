package com.secureagent.repository;

import com.secureagent.entity.IncidentReport;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IncidentReportRepository extends JpaRepository<IncidentReport, Long> {
    List<IncidentReport> findAllByOrderByGeneratedAtDesc();
}
