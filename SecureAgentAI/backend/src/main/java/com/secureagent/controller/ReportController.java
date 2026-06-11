package com.secureagent.controller;

import com.secureagent.entity.IncidentReport;
import com.secureagent.repository.IncidentReportRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final IncidentReportRepository reportRepository;

    public ReportController(IncidentReportRepository reportRepository) {
        this.reportRepository = reportRepository;
    }

    @GetMapping
    public ResponseEntity<List<IncidentReport>> getReports() {
        return ResponseEntity.ok(reportRepository.findAllByOrderByGeneratedAtDesc());
    }

    @GetMapping("/{id}")
    public ResponseEntity<IncidentReport> getReport(@PathVariable Long id) {
        return reportRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
