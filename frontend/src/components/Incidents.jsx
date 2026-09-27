import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function Incidents() {
  return (
    <section className="section" id="incidents">
      <div className="section-header">
        <div>
          <p className="label">RELIABILITY</p>
          <h2>Open Incidents</h2>
        </div>
      </div>

      <div className="incident-card">
        <div>
          <span className="status critical">
            High Severity
          </span>

          <h3>Payment API returned unexpected 500 responses</h3>

          <p>
            Failure detected during the latest automated test run. Investigation
            details will appear here.
          </p>
        </div>

        <button type="button" className="button secondary">
          View Incident
          <ExternalLink size={14} />
        </button>
      </div>
    </section>
  );
}
