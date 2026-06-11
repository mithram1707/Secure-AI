package com.secureagent.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "incident_reports")
public class IncidentReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String reportTitle;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String severity;
    private String affectedSystems;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "threat_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Threat threat;

    private LocalDateTime generatedAt = LocalDateTime.now();

    public IncidentReport() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getReportTitle() { return reportTitle; }
    public void setReportTitle(String reportTitle) { this.reportTitle = reportTitle; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }
    public String getAffectedSystems() { return affectedSystems; }
    public void setAffectedSystems(String affectedSystems) { this.affectedSystems = affectedSystems; }
    public Threat getThreat() { return threat; }
    public void setThreat(Threat threat) { this.threat = threat; }
    public LocalDateTime getGeneratedAt() { return generatedAt; }
    public void setGeneratedAt(LocalDateTime generatedAt) { this.generatedAt = generatedAt; }
}
