package com.secureagent.service;

import com.secureagent.dto.DashboardStats;
import com.secureagent.entity.Threat;
import com.secureagent.repository.IncidentReportRepository;
import com.secureagent.repository.SecurityLogRepository;
import com.secureagent.repository.ThreatRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final ThreatRepository threatRepository;
    private final SecurityLogRepository logRepository;
    private final IncidentReportRepository reportRepository;

    public DashboardService(ThreatRepository threatRepository,
                            SecurityLogRepository logRepository,
                            IncidentReportRepository reportRepository) {
        this.threatRepository = threatRepository;
        this.logRepository = logRepository;
        this.reportRepository = reportRepository;
    }

    public DashboardStats getStats() {
        double avg = threatRepository.findAll().stream()
                .mapToInt(t -> t.getRiskScore() != null ? t.getRiskScore() : 0)
                .average().orElse(0.0);

        return DashboardStats.builder()
                .totalThreats(threatRepository.count())
                .activeThreats(threatRepository.countByStatus(Threat.ThreatStatus.ACTIVE))
                .mitigatedThreats(threatRepository.countByStatus(Threat.ThreatStatus.MITIGATED))
                .criticalThreats(threatRepository.countByRiskLevel(Threat.RiskLevel.CRITICAL))
                .highThreats(threatRepository.countByRiskLevel(Threat.RiskLevel.HIGH))
                .mediumThreats(threatRepository.countByRiskLevel(Threat.RiskLevel.MEDIUM))
                .lowThreats(threatRepository.countByRiskLevel(Threat.RiskLevel.LOW))
                .totalLogs(logRepository.count())
                .totalIncidents(reportRepository.count())
                .averageRiskScore(avg)
                .build();
    }
}
