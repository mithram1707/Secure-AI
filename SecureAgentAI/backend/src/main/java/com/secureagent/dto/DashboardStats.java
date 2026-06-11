package com.secureagent.dto;

public class DashboardStats {
    private long totalThreats, activeThreats, mitigatedThreats;
    private long criticalThreats, highThreats, mediumThreats, lowThreats;
    private long totalLogs, totalIncidents;
    private double averageRiskScore;

    private DashboardStats(Builder b) {
        this.totalThreats = b.totalThreats; this.activeThreats = b.activeThreats;
        this.mitigatedThreats = b.mitigatedThreats; this.criticalThreats = b.criticalThreats;
        this.highThreats = b.highThreats; this.mediumThreats = b.mediumThreats;
        this.lowThreats = b.lowThreats; this.totalLogs = b.totalLogs;
        this.totalIncidents = b.totalIncidents; this.averageRiskScore = b.averageRiskScore;
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private long totalThreats, activeThreats, mitigatedThreats, criticalThreats,
                highThreats, mediumThreats, lowThreats, totalLogs, totalIncidents;
        private double averageRiskScore;
        public Builder totalThreats(long v) { totalThreats = v; return this; }
        public Builder activeThreats(long v) { activeThreats = v; return this; }
        public Builder mitigatedThreats(long v) { mitigatedThreats = v; return this; }
        public Builder criticalThreats(long v) { criticalThreats = v; return this; }
        public Builder highThreats(long v) { highThreats = v; return this; }
        public Builder mediumThreats(long v) { mediumThreats = v; return this; }
        public Builder lowThreats(long v) { lowThreats = v; return this; }
        public Builder totalLogs(long v) { totalLogs = v; return this; }
        public Builder totalIncidents(long v) { totalIncidents = v; return this; }
        public Builder averageRiskScore(double v) { averageRiskScore = v; return this; }
        public DashboardStats build() { return new DashboardStats(this); }
    }

    public long getTotalThreats() { return totalThreats; }
    public long getActiveThreats() { return activeThreats; }
    public long getMitigatedThreats() { return mitigatedThreats; }
    public long getCriticalThreats() { return criticalThreats; }
    public long getHighThreats() { return highThreats; }
    public long getMediumThreats() { return mediumThreats; }
    public long getLowThreats() { return lowThreats; }
    public long getTotalLogs() { return totalLogs; }
    public long getTotalIncidents() { return totalIncidents; }
    public double getAverageRiskScore() { return averageRiskScore; }
}
