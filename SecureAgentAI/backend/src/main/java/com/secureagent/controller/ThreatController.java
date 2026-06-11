package com.secureagent.controller;

import com.secureagent.dto.AgentRequest;
import com.secureagent.entity.SecurityLog;
import com.secureagent.entity.Threat;
import com.secureagent.service.ThreatService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/threats")
public class ThreatController {

    private final ThreatService threatService;

    public ThreatController(ThreatService threatService) {
        this.threatService = threatService;
    }

    @GetMapping
    public ResponseEntity<List<Threat>> getAllThreats() {
        return ResponseEntity.ok(threatService.getAllThreats());
    }

    @GetMapping("/active")
    public ResponseEntity<List<Threat>> getActiveThreats() {
        return ResponseEntity.ok(threatService.getActiveThreats());
    }

    @GetMapping("/logs")
    public ResponseEntity<List<SecurityLog>> getLogs() {
        return ResponseEntity.ok(threatService.getRecentLogs());
    }

    @PostMapping("/simulate")
    public ResponseEntity<Map<String, String>> simulate() {
        threatService.simulateLogs();
        return ResponseEntity.ok(Map.of("message", "10 simulated logs generated"));
    }

    @PostMapping("/analyze")
    public ResponseEntity<Object> analyze(@RequestBody AgentRequest request) {
        Threat threat = threatService.analyzeThreat(
                request.getSourceIp(),
                request.getEventType(),
                request.getFailedAttempts(),
                request.getDetails()
        );
        if (threat != null) return ResponseEntity.ok(threat);
        return ResponseEntity.ok(Map.of("message", "No threat detected - event logged"));
    }
}
