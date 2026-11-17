package com.releaseguard.repository;

import com.releaseguard.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// @Repository marks this as the data access layer.
// Spring detects it during startup and registers it as a managed bean
// (meaning Spring creates and manages the object — you never call new ProjectRepository())
@Repository

// JpaRepository<Project, Long> is an interface from Spring Data JPA.
// You EXTEND it — you don't implement it yourself.
//
// The two type parameters mean:
//   Project → which Entity this repository manages
//   Long    → the data type of that Entity's @Id field
//
// By extending JpaRepository, you get all of these methods FOR FREE:
//   save(project)          → INSERT or UPDATE a row
//   findById(id)           → SELECT WHERE id = ?
//   findAll()              → SELECT * FROM projects
//   deleteById(id)         → DELETE WHERE id = ?
//   count()                → SELECT COUNT(*)
//   existsById(id)         → SELECT EXISTS(...)
//
// You write ZERO SQL. Spring Data generates the actual queries at runtime.
public interface ProjectRepository extends JpaRepository<Project, Long> {

    // This interface body is intentionally empty for now.
    // The inherited JpaRepository methods cover everything we need.
    //
    // Later if you need custom queries, you can add method signatures here
    // and Spring Data will generate the SQL from the method name. Example:
    //   List<Project> findByName(String name);
    // → Spring auto-generates: SELECT * FROM projects WHERE name = ?
    // No SQL written by you. Just a method name following a naming convention.

}
