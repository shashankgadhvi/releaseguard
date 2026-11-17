package com.releaseguard.services;

import com.releaseguard.dto.ProjectRequest;
import com.releaseguard.model.Project;
import com.releaseguard.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

// @Service tells Spring: "create one instance of this class and manage it."
// It also communicates intent — this is the business logic layer.
// Not the HTTP layer (that's @RestController), not the DB layer (that's @Repository).
@Service
public class ProjectService {

    // We declare that we NEED a ProjectRepository.
    // We don't create it — Spring injects it via the constructor below.
    private final ProjectRepository projectRepository;

    // Constructor Injection — Spring sees this constructor, finds the
    // ProjectRepository bean it already created, and passes it in here.
    // This is why the field is 'final' — it's set once at construction and never changes.
    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    // ─── CREATE ────────────────────────────────────────────────────────
    // Receives a DTO from the Controller.
    // Converts it into a Project entity.
    // Saves it to the database via the Repository.
    // Returns the saved Project (which now has an auto-generated ID).
    public Project createProject(ProjectRequest request) {

        // Build a Project entity from the DTO data.
        // Notice: no ID — the database will generate that.
        Project project = new Project(
            request.getName(),
            request.getBaseUrl(),
            request.getApiSpecUrl()
        );

        // .save() does an INSERT if the entity has no ID yet.
        // It returns the saved entity — including the DB-generated ID.
        return projectRepository.save(project);
    }

    // ─── READ ALL ──────────────────────────────────────────────────────
    // Returns every project in the database.
    // JpaRepository generates: SELECT * FROM projects
    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    // ─── READ ONE ──────────────────────────────────────────────────────
    // Optional<Project> means: "this might return a Project, or it might return nothing."
    // We use Optional because the ID might not exist in the database.
    // The Controller will decide what to do if it's empty (return 404).
    public Optional<Project> getProjectById(Long id) {
        return projectRepository.findById(id);
    }

    // ─── DELETE ────────────────────────────────────────────────────────
    // Deletes the project with the given ID.
    // Returns true if it existed and was deleted, false if it didn't exist.
    public boolean deleteProject(Long id) {
        if (projectRepository.existsById(id)) {
            projectRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
