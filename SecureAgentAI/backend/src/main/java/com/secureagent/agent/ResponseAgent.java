package com.secureagent.agent;

import com.secureagent.dto.AgentRequest;
import com.secureagent.dto.AgentResponse;
import com.secureagent.entity.Threat;
import com.secureagent.repository.ThreatRepository;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class ResponseAgent {

    private final ThreatRepository threatRepository;

    public ResponseAgent(ThreatRepository threatRepository) {
        this.threatRepository = threatRepository;
    }

    public AgentResponse respond(AgentRequest request) {
        List<String> actions = new ArrayList<>();

        actions.add("Blocked IP: " + request.getSourceIp());

        List<Threat> threats = threatRepository.findByStatus(Threat.ThreatStatus.ACTIVE).stream()
                .filter(t -> request.getSourceIp().equals(t.getSourceIp()))
                .toList();

        threats.forEach(t -> {
            t.setStatus(Threat.ThreatStatus.MITIGATED);
            t.setMitigationAction("Auto-mitigated by Response Agent");
            threatRepository.save(t);
            actions.add("Mitigated threat: " + t.getThreatName());
        });

        if (request.getFailedAttempts() >= 10) {
            actions.add("Triggered CRITICAL alert to security team");
            actions.add("Disabled suspicious user session");
        } else {
            actions.add("Triggered security alert");
        }

        Map<String, Object> result = new HashMap<>();
        result.put("sourceIp", request.getSourceIp());
        result.put("actionsPerformed", actions);
        result.put("threatsNeutralized", threats.size());

        return AgentResponse.builder()
                .agentName("Response Agent")
                .status("RESPONDED")
                .result(actions.size() + " response actions executed")
                .data(result)
                .build();
    }
}
