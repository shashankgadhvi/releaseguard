package com.releaseguard.model;

public class Project {

    private Long id;
    private String name;
    private String baseUrl;

    public Project(Long id, String name, String baseUrl) {
        this.id = id;
        this.name = name;
        this.baseUrl = baseUrl;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getBaseUrl() {
        return baseUrl;
    }
}