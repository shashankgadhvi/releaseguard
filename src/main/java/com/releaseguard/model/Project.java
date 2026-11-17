package com.releaseguard.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

// @Entity — tells Hibernate "this class is a database table"
// Without this, it's just a normal Java class. With it, Hibernate
// will auto-create a 'projects' table in PostgreSQL on startup.
@Entity

// @Table — explicitly names the table. If you skip this, Hibernate
// defaults to the class name ("project"). Explicit naming is better practice.
@Table(name = "projects")
public class Project {

    // @Id — this field is the PRIMARY KEY of the table.
    // Every table needs one unique identifier per row.
    @Id

    // @GeneratedValue — tells Hibernate to auto-generate the ID value.
    // IDENTITY strategy means PostgreSQL itself increments the number
    // (1, 2, 3...) — you never set it manually.
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // @Column(nullable = false) — this column cannot be NULL in the DB.
    // Equivalent to adding NOT NULL in a CREATE TABLE statement.
    @Column(nullable = false)
    private String name;

    @Column(name = "base_url", nullable = false)
    private String baseUrl;

    // apiSpecUrl is optional — a project might not have an API spec yet.
    // No nullable=false constraint, so the column allows NULLs.
    @Column(name = "api_spec_url")
    private String apiSpecUrl;

    // ─── CONSTRUCTORS ──────────────────────────────────────────────────
    // JPA REQUIRES a no-argument constructor. Hibernate uses it internally
    // when it reads rows from the DB and reconstructs Java objects.
    // You won't call this yourself — but without it, JPA breaks.
    public Project() {}

    // This constructor is for when WE create a new project from a request.
    public Project(String name, String baseUrl, String apiSpecUrl) {
        this.name = name;
        this.baseUrl = baseUrl;
        this.apiSpecUrl = apiSpecUrl;
    }

    // ─── GETTERS & SETTERS ─────────────────────────────────────────────
    // JPA also needs getters/setters to read and write field values.
    // These are standard Java — nothing Spring-specific here.

    public Long getId() {
        return id;
    }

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
