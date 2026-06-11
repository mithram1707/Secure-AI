package com.secureagent.controller;

import com.secureagent.agent.*;
import com.secureagent.dto.AgentRequest;
import com.secureagent.dto.AgentResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/agent")
public class AgentController {

    private final MonitoringAgent monitoringAgent;
    private final InvestigationAgent investigationAgent;
    private final RiskAssessmentAgent riskAssessmentAgent;
    private final ResponseAgent responseAgent;
    private final ReportingAgent reportingAgent;

    public AgentController(MonitoringAgent monitoringAgent, InvestigationAgent investigationAgent,
                           RiskAssessmentAgent riskAssessmentAgent, ResponseAgent responseAgent,
                           ReportingAgent reportingAgent) {
        this.monitoringAgent = monitoringAgent;
        this.investigationAgent = investigationAgent;
        this.riskAssessmentAgent = riskAssessmentAgent;
        this.responseAgent = responseAgent;
        this.reportingAgent = reportingAgent;
    }

    @PostMapping("/monitor")
    public ResponseEntity<AgentResponse> monitor(@RequestBody AgentRequest request) {
        return ResponseEntity.ok(monitoringAgent.monitor(request));
    }

    @PostMapping("/investigate")
    public ResponseEntity<AgentResponse> investigate(@RequestBody AgentRequest request) {
        return ResponseEntity.ok(investigationAgent.investigate(request));
    }

    @PostMapping("/risk")
    public ResponseEntity<AgentResponse> assess(@RequestBody AgentRequest request) {
        return ResponseEntity.ok(riskAssessmentAgent.assess(request));
    }

    @PostMapping("/respond")
    public ResponseEntity<AgentResponse> respond(@RequestBody AgentRequest request) {
        return ResponseEntity.ok(responseAgent.respond(request));
    }

    @PostMapping("/report")
    public ResponseEntity<AgentResponse> report(@RequestBody AgentRequest request) {
        return ResponseEntity.ok(reportingAgent.generateReport(request));
    }
}
