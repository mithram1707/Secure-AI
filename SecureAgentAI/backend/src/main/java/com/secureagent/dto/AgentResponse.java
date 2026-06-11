package com.secureagent.dto;

public class AgentResponse {
    private String agentName;
    private String status;
    private String result;
    private Object data;

    public AgentResponse() {}
    private AgentResponse(Builder b) {
        this.agentName = b.agentName;
        this.status = b.status;
        this.result = b.result;
        this.data = b.data;
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private String agentName, status, result;
        private Object data;
        public Builder agentName(String v) { agentName = v; return this; }
        public Builder status(String v) { status = v; return this; }
        public Builder result(String v) { result = v; return this; }
        public Builder data(Object v) { data = v; return this; }
        public AgentResponse build() { return new AgentResponse(this); }
    }

    public String getAgentName() { return agentName; }
    public String getStatus() { return status; }
    public String getResult() { return result; }
    public Object getData() { return data; }
}
