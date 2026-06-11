package com.secureagent.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "threats")
public class Threat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String threatName;
    private Integer riskScore;

    @Enumerated(EnumType.STRING)
    private RiskLevel riskLevel;

    @Enumerated(EnumType.STRING)
    private ThreatStatus status = ThreatStatus.ACTIVE;

    private String sourceIp;
    private String attackType;
    private String mitigationAction;
    private LocalDateTime createdAt = LocalDateTime.now();

    public enum RiskLevel { LOW, MEDIUM, HIGH, CRITICAL }
    public enum ThreatStatus { ACTIVE, MITIGATED, INVESTIGATING, CLOSED }

    public Threat() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getThreatName() { return threatName; }
    public void setThreatName(String threatName) { this.threatName = threatName; }
    public Integer getRiskScore() { return riskScore; }
    public void setRiskScore(Integer riskScore) { this.riskScore = riskScore; }
    public RiskLevel getRiskLevel() { return riskLevel; }
    public void setRiskLevel(RiskLevel riskLevel) { this.riskLevel = riskLevel; }
    public ThreatStatus getStatus() { return status; }
    public void setStatus(ThreatStatus status) { this.status = status; }
    public String getSourceIp() { return sourceIp; }
    public void setSourceIp(String sourceIp) { this.sourceIp = sourceIp; }
    public String getAttackType() { return attackType; }
    public void setAttackType(String attackType) { this.attackType = attackType; }
    public String getMitigationAction() { return mitigationAction; }
    public void setMitigationAction(String mitigationAction) { this.mitigationAction = mitigationAction; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
