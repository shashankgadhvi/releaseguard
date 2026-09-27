import React from 'react';
import ProjectCard from './ProjectCard';
import ProjectForm from './ProjectForm';
import { Plus } from 'lucide-react';

export default function ProjectGrid({ projects, onAddProject }) {
  const handleScrollToForm = () => {
    const el = document.getElementById('projectFormContainer');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section" id="projects">
      <div className="section-header">
        <div>
          <p className="label">YOUR APPLICATIONS</p>
          <h2>Projects</h2>
        </div>

        <button
          type="button"
          className="button primary"
          onClick={handleScrollToForm}
        >
          <Plus size={16} />
          Add Project
        </button>
      </div>

      {/* Add Project Form */}
      <ProjectForm onAddProject={onAddProject} />

      {/* Existing Projects Grid */}
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
