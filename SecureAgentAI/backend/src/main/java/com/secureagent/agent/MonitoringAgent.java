package com.secureagent.agent;

import com.secureagent.dto.AgentRequest;
import com.secureagent.dto.AgentResponse;
import com.secureagent.entity.SecurityLog;
import com.secureagent.repository.SecurityLogRepository;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class MonitoringAgent {

    private final SecurityLogRepository logRepository;

    public MonitoringAgent(SecurityLogRepository logRepository) {
        this.logRepository = logRepository;
    }

    public AgentResponse monitor(AgentRequest request) {
        List<SecurityLog> recentLogs = logRepository.findBySourceIp(request.getSourceIp());
        long suspiciousCount = recentLogs.stream()
                .filter(l -> l.getEventType() != SecurityLog.EventType.NORMAL).count();
        boolean anomalyDetected = suspiciousCount > 3 || request.getFailedAttempts() >= 5;

        Map<String, Object> result = new HashMap<>();
        result.put("sourceIp", request.getSourceIp());
        result.put("logsAnalyzed", recentLogs.size());
        result.put("suspiciousEvents", suspiciousCount);
        result.put("anomalyDetected", anomalyDetected);
        result.put("timestamp", LocalDateTime.now().toString());

        return AgentResponse.builder()
                .agentName("Monitoring Agent")
                .status(anomalyDetected ? "ALERT" : "NORMAL")
                .result(anomalyDetected ? "Anomaly detected from " + request.getSourceIp() : "No anomalies detected")
                .data(result)
                .build();
    }
}
