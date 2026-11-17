package com.releaseguard.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

// This is a DTO — Data Transfer Object.
// It has NO @Entity, NO @Table, NO database connection whatsoever.
// Its only job is to represent the data the frontend sends us
// when registering a new project.
public class ProjectRequest {

    // @NotBlank means: this field cannot be null, empty (""), or just spaces ("   ")
    // The message is what gets sent back to the frontend if validation fails.
    @NotBlank(message = "Project name is required")

    // @Size limits how long the string can be.
    // A project name shouldn't be 5000 characters long.
    @Size(max = 100, message = "Project name must be under 100 characters")
    private String name;

    @NotBlank(message = "Base URL is required")
    @Size(max = 255, message = "Base URL must be under 255 characters")
    private String baseUrl;

    // apiSpecUrl is optional — no @NotBlank here.
    // The frontend can send it or leave it out entirely.
    @Size(max = 255, message = "API spec URL must be under 255 characters")
    private String apiSpecUrl;

    // ─── CONSTRUCTORS ──────────────────────────────────────────────────

    public ProjectRequest() {}

    public ProjectRequest(String name, String baseUrl, String apiSpecUrl) {
        this.name = name;
        this.baseUrl = baseUrl;
        this.apiSpecUrl = apiSpecUrl;
    }

    // ─── GETTERS & SETTERS ─────────────────────────────────────────────
    // The Controller needs getters to READ what the frontend sent.
    // Spring needs setters to POPULATE this object from the JSON body.

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getBaseUrl() {
        return baseUrl;
    }

    public void setBaseUrl(String baseUrl) {
        this.baseUrl = baseUrl;
    }

    public String getApiSpecUrl() {
        return apiSpecUrl;
    }

    public void setApiSpecUrl(String apiSpecUrl) {
        this.apiSpecUrl = apiSpecUrl;
    }
}
