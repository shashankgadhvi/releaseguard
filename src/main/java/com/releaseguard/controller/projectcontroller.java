package com.releaseguard.controller;

import com.releaseguard.dto.ProjectRequest;
import com.releaseguard.model.Project;
import com.releaseguard.services.ProjectService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

// @RestController = @Controller + @ResponseBody combined.
// Every method in this class automatically converts its return value
// to JSON and sends it as the HTTP response body.
@RestController

// @RequestMapping sets the base URL for all endpoints in this class.
// Every method here will start with /api/projects
@RequestMapping("/api/projects")

// @CrossOrigin allows the React frontend (running on port 5173)
// to make requests to this backend (running on port 8080).
// Without this, the browser blocks the request — this is called CORS.
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000", "https://releaseguard.vercel.app", "https://releaseguard-delta.vercel.app"})
public class projectcontroller {

    // Same constructor injection pattern as the Service.
    // The Controller needs the Service — Spring injects it.
    private final ProjectService projectService;

    public projectcontroller(ProjectService projectService) {
        this.projectService = projectService;
    }

    // ─── POST /api/projects ────────────────────────────────────────────
    // Creates a new project.
    // @PostMapping → this method handles HTTP POST requests
    // @RequestBody → Spring reads the JSON from the request body
    //                and converts it into a ProjectRequest object
    // @Valid → triggers validation annotations on ProjectRequest
    //          (@NotBlank, @Size etc.) — invalid requests are rejected
    //          automatically before this method even runs
    @PostMapping
    public ResponseEntity<Project> createProject(@Valid @RequestBody ProjectRequest request) {
        Project created = projectService.createProject(request);
        // HTTP 201 Created — the standard status code for a successful resource creation
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // ─── GET /api/projects ─────────────────────────────────────────────
    // Returns all projects.
    // @GetMapping → handles HTTP GET requests to /api/projects
    @GetMapping
    public ResponseEntity<List<Project>> getAllProjects() {
        List<Project> projects = projectService.getAllProjects();
        // HTTP 200 OK — standard success response
        return ResponseEntity.ok(projects);
    }

    // ─── GET /api/projects/{id} ────────────────────────────────────────
    // Returns one project by ID.
    // {id} is a path variable — the actual number comes from the URL.
    // Example: GET /api/projects/3 → id = 3
    // @PathVariable → binds the {id} from the URL to the method parameter
    @GetMapping("/{id}")
    public ResponseEntity<Project> getProjectById(@PathVariable Long id) {
        Optional<Project> project = projectService.getProjectById(id);

        // Optional.map() — if the project exists, wrap it in 200 OK
        // .orElse() — if it doesn't exist, return 404 Not Found
        return project
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    // ─── DELETE /api/projects/{id} ─────────────────────────────────────
    // Deletes a project by ID.
    // @DeleteMapping → handles HTTP DELETE requests
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        boolean deleted = projectService.deleteProject(id);

        if (deleted) {
            // HTTP 204 No Content — success but nothing to return
            return ResponseEntity.noContent().build();
        } else {
            // HTTP 404 Not Found — that ID doesn't exist
            return ResponseEntity.notFound().build();
        }
    }
}
