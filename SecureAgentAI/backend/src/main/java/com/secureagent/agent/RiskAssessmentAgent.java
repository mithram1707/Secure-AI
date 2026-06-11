package com.secureagent.agent;

import com.secureagent.dto.AgentRequest;
import com.secureagent.dto.AgentResponse;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

@Component
public class RiskAssessmentAgent {

    public AgentResponse assess(AgentRequest request) {
        int riskScore = computeScore(request);
        String riskLevel = toRiskLevel(riskScore);

        Map<String, Object> result = new HashMap<>();
        result.put("sourceIp", request.getSourceIp());
        result.put("riskScore", riskScore);
        result.put("riskLevel", riskLevel);
        result.put("factors", buildFactors(request));
        result.put("recommendation", getRecommendation(riskLevel));

        return AgentResponse.builder()
                .agentName("Risk Assessment Agent")
                .status("ASSESSED")
                .result("Risk Level: " + riskLevel + " (Score: " + riskScore + ")")
                .data(result)
                .build();
    }

    private int computeScore(AgentRequest request) {
        int score = Math.min(request.getFailedAttempts() * 8, 40);
        if (request.getEventType() != null) {
            score += switch (request.getEventType().toUpperCase()) {
                case "SQL_INJECTION" -> 50;
                case "BRUTE_FORCE" -> 35;
                case "PORT_SCAN" -> 25;
                case "SUSPICIOUS_ACTIVITY" -> 20;
                case "FAILED_LOGIN" -> 15;
                default -> 5;
            };
        }
        return Math.min(score, 100);
    }

    private String toRiskLevel(int score) {
        if (score >= 80) return "CRITICAL";
        if (score >= 60) return "HIGH";
        if (score >= 40) return "MEDIUM";
        return "LOW";
    }

    private Map<String, Object> buildFactors(AgentRequest request) {
        Map<String, Object> factors = new HashMap<>();
        factors.put("failedAttempts", request.getFailedAttempts());
        factors.put("eventType", request.getEventType());
        factors.put("hasDetails", request.getDetails() != null && !request.getDetails().isEmpty());
        return factors;
    }

    private String getRecommendation(String riskLevel) {
        return switch (riskLevel) {
            case "CRITICAL" -> "Immediately block IP and escalate to security team";
            case "HIGH" -> "Block IP, investigate affected systems, alert analysts";
            case "MEDIUM" -> "Monitor closely, enable enhanced logging, prepare mitigation";
            default -> "Log event, continue monitoring";
        };
    }
}
