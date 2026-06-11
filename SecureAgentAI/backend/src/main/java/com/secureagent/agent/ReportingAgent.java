package com.secureagent.agent;

import com.secureagent.dto.AgentRequest;
import com.secureagent.dto.AgentResponse;
import com.secureagent.entity.IncidentReport;
import com.secureagent.entity.Threat;
import com.secureagent.repository.IncidentReportRepository;
import com.secureagent.repository.ThreatRepository;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class ReportingAgent {

    private final IncidentReportRepository reportRepository;
    private final ThreatRepository threatRepository;

    public ReportingAgent(IncidentReportRepository reportRepository, ThreatRepository threatRepository) {
        this.reportRepository = reportRepository;
        this.threatRepository = threatRepository;
    }

    public AgentResponse generateReport(AgentRequest request) {
        List<Threat> threats = threatRepository.findByStatus(Threat.ThreatStatus.MITIGATED).stream()
                .filter(t -> request.getSourceIp().equals(t.getSourceIp()))
                .toList();

        IncidentReport report = new IncidentReport();
        report.setReportTitle("Security Incident Report - " + request.getSourceIp());
        report.setDescription(buildDescription(request, threats));
        report.setSeverity(threats.isEmpty() ? "LOW" : threats.get(0).getRiskLevel().name());
        report.setAffectedSystems("Network Layer, Authentication System");
        report.setGeneratedAt(LocalDateTime.now());
        if (!threats.isEmpty()) report.setThreat(threats.get(0));

        IncidentReport saved = reportRepository.save(report);

        Map<String, Object> result = new HashMap<>();
        result.put("reportId", saved.getId());
        result.put("reportTitle", saved.getReportTitle());
        result.put("generatedAt", saved.getGeneratedAt().toString());
        result.put("threatsDocumented", threats.size());

        return AgentResponse.builder()
                .agentName("Reporting Agent")
                .status("REPORTED")
                .result("Incident report generated: ID #" + saved.getId())
                .data(result)
                .build();
    }

    private String buildDescription(AgentRequest request, List<Threat> threats) {
        return "Incident from IP: " + request.getSourceIp() + "\n" +
               "Event Type: " + request.getEventType() + "\n" +
               "Failed Attempts: " + request.getFailedAttempts() + "\n" +
               "Threats Identified: " + threats.size() + "\n" +
               (request.getDetails() != null ? "Details: " + request.getDetails() : "");
    }
}
