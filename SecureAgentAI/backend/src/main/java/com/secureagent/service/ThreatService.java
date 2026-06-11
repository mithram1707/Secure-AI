package com.secureagent.service;

import com.secureagent.entity.SecurityLog;
import com.secureagent.entity.Threat;
import com.secureagent.repository.SecurityLogRepository;
import com.secureagent.repository.ThreatRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

@Service
public class ThreatService {

    private final ThreatRepository threatRepository;
    private final SecurityLogRepository logRepository;
    private final Random random = new Random();

    public ThreatService(ThreatRepository threatRepository, SecurityLogRepository logRepository) {
        this.threatRepository = threatRepository;
        this.logRepository = logRepository;
    }

    public List<Threat> getAllThreats() { return threatRepository.findAll(); }
    public List<Threat> getActiveThreats() { return threatRepository.findByStatus(Threat.ThreatStatus.ACTIVE); }
    public List<SecurityLog> getRecentLogs() { return logRepository.findTop50ByOrderByTimestampDesc(); }

    public Threat analyzeThreat(String sourceIp, String eventType, int failedAttempts, String details) {
        SecurityLog log = new SecurityLog();
        log.setSourceIp(sourceIp);
        log.setTimestamp(LocalDateTime.now());
        log.setDetails(details);

        SecurityLog.EventType type = parseEventType(eventType, failedAttempts);
        log.setEventType(type);

        int riskScore = calculateRiskScore(type, failedAttempts);
        log.setSeverity(toLogSeverity(riskScore));
        logRepository.save(log);

        if (riskScore > 30) {
            return threatRepository.save(buildThreat(sourceIp, type, riskScore));
        }
        return null;
    }

    public void simulateLogs() {
        String[] ips = {"192.168.1.100", "10.0.0.55", "172.16.0.23", "203.0.113.45", "198.51.100.88"};
        SecurityLog.EventType[] types = SecurityLog.EventType.values();
        for (int i = 0; i < 10; i++) {
            SecurityLog log = new SecurityLog();
            log.setSourceIp(ips[random.nextInt(ips.length)]);
            log.setEventType(types[random.nextInt(types.length - 1)]);
            log.setSeverity(SecurityLog.Severity.values()[random.nextInt(SecurityLog.Severity.values().length)]);
            log.setDetails("Simulated log entry #" + (i + 1));
            logRepository.save(log);
        }
    }

    private SecurityLog.EventType parseEventType(String eventType, int failedAttempts) {
        if (failedAttempts >= 5) return SecurityLog.EventType.BRUTE_FORCE;
        if (eventType == null) return SecurityLog.EventType.NORMAL;
        return switch (eventType.toUpperCase()) {
            case "FAILED_LOGIN" -> SecurityLog.EventType.FAILED_LOGIN;
            case "SUSPICIOUS_ACTIVITY" -> SecurityLog.EventType.SUSPICIOUS_ACTIVITY;
            case "BRUTE_FORCE" -> SecurityLog.EventType.BRUTE_FORCE;
            case "PORT_SCAN" -> SecurityLog.EventType.PORT_SCAN;
            case "SQL_INJECTION" -> SecurityLog.EventType.SQL_INJECTION;
            default -> SecurityLog.EventType.NORMAL;
        };
    }

    private int calculateRiskScore(SecurityLog.EventType type, int failedAttempts) {
        return switch (type) {
            case SQL_INJECTION -> 90 + random.nextInt(10);
            case BRUTE_FORCE -> 70 + Math.min(failedAttempts * 2, 20);
            case PORT_SCAN -> 60 + random.nextInt(15);
            case SUSPICIOUS_ACTIVITY -> 50 + random.nextInt(20);
            case FAILED_LOGIN -> 20 + failedAttempts * 3;
            default -> 10;
        };
    }

    private SecurityLog.Severity toLogSeverity(int score) {
        if (score >= 80) return SecurityLog.Severity.CRITICAL;
        if (score >= 60) return SecurityLog.Severity.HIGH;
        if (score >= 40) return SecurityLog.Severity.MEDIUM;
        return SecurityLog.Severity.LOW;
    }

    private Threat buildThreat(String sourceIp, SecurityLog.EventType type, int riskScore) {
        Threat threat = new Threat();
        threat.setSourceIp(sourceIp);
        threat.setRiskScore(riskScore);
        threat.setAttackType(type.name());
        threat.setThreatName(type.name().replace("_", " ") + " from " + sourceIp);
        threat.setStatus(Threat.ThreatStatus.ACTIVE);
        threat.setCreatedAt(LocalDateTime.now());
        if (riskScore >= 80) threat.setRiskLevel(Threat.RiskLevel.CRITICAL);
        else if (riskScore >= 60) threat.setRiskLevel(Threat.RiskLevel.HIGH);
        else if (riskScore >= 40) threat.setRiskLevel(Threat.RiskLevel.MEDIUM);
        else threat.setRiskLevel(Threat.RiskLevel.LOW);
        return threat;
    }
}
