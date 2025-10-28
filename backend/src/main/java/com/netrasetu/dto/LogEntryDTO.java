package com.netrasetu.dto;

import java.time.LocalDateTime;

public class LogEntryDTO {
    private Long id;
    private String actionType;
    private LocalDateTime timestamp;
    private String details;

    public LogEntryDTO() {}

    public LogEntryDTO(Long id, String actionType, LocalDateTime timestamp, String details) {
        this.id = id;
        this.actionType = actionType;
        this.timestamp = timestamp;
        this.details = details;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getActionType() {
        return actionType;
    }

    public void setActionType(String actionType) {
        this.actionType = actionType;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public String getDetails() {
        return details;
    }

    public void setDetails(String details) {
        this.details = details;
    }
}
