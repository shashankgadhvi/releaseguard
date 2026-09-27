import React from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

export default function TestResultsTable({ testRuns }) {
  return (
    <section className="section" id="tests">
      <div className="section-header">
        <div>
          <p className="label">QUALITY CHECKS</p>
          <h2>Recent Test Runs</h2>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Project</th>
              <th>Tests</th>
              <th>Passed</th>
              <th>Failed</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {testRuns.map((run) => (
              <tr key={run.id}>
                <td style={{ fontWeight: 600 }}>{run.projectName}</td>
                <td>{run.totalTests}</td>
                <td style={{ color: '#047857', fontWeight: 500 }}>{run.passed}</td>
                <td style={{ color: run.failed > 0 ? '#b91c1c' : '#64748b', fontWeight: run.failed > 0 ? 600 : 400 }}>
                  {run.failed}
                </td>
                <td>
                  {run.status === 'Warning' ? (
                    <span className="status warning">
                      <AlertTriangle size={12} />
                      Warning
                    </span>
                  ) : (
                    <span className="status healthy">
                      <CheckCircle2 size={12} />
                      Passed
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
