package com.secureagent.dto;

public class AgentRequest {
    private String sourceIp;
    private String eventType;
    private int failedAttempts;
    private String details;

    public AgentRequest() {}
    public String getSourceIp() { return sourceIp; }
    public void setSourceIp(String sourceIp) { this.sourceIp = sourceIp; }
    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }
    public int getFailedAttempts() { return failedAttempts; }
    public void setFailedAttempts(int failedAttempts) { this.failedAttempts = failedAttempts; }
    public String getDetails() { return details; }
    public void setDetails(String details) { this.details = details; }
}
