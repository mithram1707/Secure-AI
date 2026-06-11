package com.secureagent.agent;

import com.secureagent.dto.AgentRequest;
import com.secureagent.dto.AgentResponse;
import com.secureagent.entity.SecurityLog;
import com.secureagent.repository.SecurityLogRepository;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class InvestigationAgent {

    private final SecurityLogRepository logRepository;

    public InvestigationAgent(SecurityLogRepository logRepository) {
        this.logRepository = logRepository;
    }

    public AgentResponse investigate(AgentRequest request) {
        List<SecurityLog> logs = logRepository.findBySourceIp(request.getSourceIp());
        Map<String, Long> eventCounts = new HashMap<>();
        for (SecurityLog log : logs) {
            eventCounts.merge(log.getEventType().name(), 1L, Long::sum);
        }

        String attackPattern = identifyPattern(eventCounts, request.getFailedAttempts());
        String attackType = classifyAttack(eventCounts);

        Map<String, Object> result = new HashMap<>();
        result.put("sourceIp", request.getSourceIp());
        result.put("eventBreakdown", eventCounts);
        result.put("identifiedPattern", attackPattern);
        result.put("attackType", attackType);
        result.put("correlatedLogs", logs.size());

        return AgentResponse.builder()
                .agentName("Investigation Agent")
                .status("COMPLETED")
                .result("Investigation complete: " + attackType + " pattern identified")
                .data(result)
                .build();
    }

    private String identifyPattern(Map<String, Long> counts, int failedAttempts) {
        if (failedAttempts >= 10) return "BRUTE_FORCE_PATTERN";
        if (counts.getOrDefault("SQL_INJECTION", 0L) > 0) return "INJECTION_PATTERN";
        if (counts.getOrDefault("PORT_SCAN", 0L) > 2) return "RECONNAISSANCE_PATTERN";
        if (counts.getOrDefault("SUSPICIOUS_ACTIVITY", 0L) > 3) return "APT_PATTERN";
        return "ISOLATED_INCIDENT";
    }

    private String classifyAttack(Map<String, Long> counts) {
        if (counts.containsKey("SQL_INJECTION")) return "SQL Injection Attack";
        if (counts.containsKey("BRUTE_FORCE")) return "Brute Force Attack";
        if (counts.containsKey("PORT_SCAN")) return "Port Scanning / Reconnaissance";
        if (counts.containsKey("SUSPICIOUS_ACTIVITY")) return "Suspicious Activity / Possible APT";
        return "Unknown Threat";
    }
}
