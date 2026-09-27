import React from 'react';

export default function Stats({ projectCount }) {
  return (
    <section className="stats">
      <div className="stat-card">
        <span>Projects</span>
        <strong>{projectCount}</strong>
        <small>Registered</small>
      </div>

      <div className="stat-card">
        <span>Tests Passed</span>
        <strong>98%</strong>
        <small>This week</small>
      </div>

      <div className="stat-card">
        <span>Open Incidents</span>
        <strong>2</strong>
        <small>Needs attention</small>
      </div>

      <div className="stat-card">
        <span>Avg. Response</span>
        <strong>142ms</strong>
        <small>P95</small>
      </div>
    </section>
  );
}
