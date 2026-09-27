import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

export default function ProjectCard({ project }) {
  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'healthy':
      case 'passed':
        return (
          <span className="status healthy">
            <CheckCircle2 size={12} />
            Healthy
          </span>
        );
      case 'warning':
        return (
          <span className="status warning">
            <AlertTriangle size={12} />
            Warning
          </span>
        );
      case 'critical':
      case 'failed':
        return (
          <span className="status critical">
            <XCircle size={12} />
            Critical
          </span>
        );
      default:
        return <span className="status healthy">{status}</span>;
    }
  };

  return (
    <article className="project-card">
      <div className="project-top">
        <div>
          <h3>{project.name}</h3>
          <p>{project.url}</p>
        </div>
        {getStatusBadge(project.status)}
      </div>

      <div className="project-details">
        <span>Last test: {project.lastTest}</span>
        <span>{project.passedRate} passed</span>
      </div>
    </article>
  );
}
