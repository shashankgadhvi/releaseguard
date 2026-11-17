import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import ProjectGrid from './components/ProjectGrid';
import TestResultsTable from './components/TestResultsTable';
import Incidents from './components/Incidents';
import Footer from './components/Footer';

// The base URL of your Spring Boot backend.
// Every API call in the frontend will start with this.
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080/api';

export default function App() {

  // projects now starts empty — we load them from the real database
  const [projects, setProjects] = useState([]);

  // testRuns stay as local state for now (no backend endpoint for them yet)
  const [testRuns, setTestRuns] = useState([
    { id: 101, projectName: 'Payment API', totalTests: 120, passed: 118, failed: 2, status: 'Warning' },
    { id: 102, projectName: 'Order Service', totalTests: 95, passed: 95, failed: 0, status: 'Passed' },
    { id: 103, projectName: 'Inventory API', totalTests: 80, passed: 80, failed: 0, status: 'Passed' }
  ]);

  // ─── FETCH ALL PROJECTS ON PAGE LOAD ─────────────────────────────────
  // useEffect with an empty [] dependency array runs ONCE when the
  // component first mounts (page loads). This is where you kick off
  // the initial data fetch from your backend.
  useEffect(() => {
    fetch(`${API_BASE}/projects`)
      .then((response) => response.json())
      .then((data) => {
        // The backend returns { id, name, baseUrl, apiSpecUrl }
        // ProjectCard expects { id, name, url, status, lastTest, passedRate }
        // We map here so the UI component doesn't need to know about backend field names
        const mapped = data.map((p) => ({
          id: p.id,
          name: p.name,
          url: p.baseUrl,
          status: 'Healthy',
          lastTest: 'N/A',
          passedRate: 'N/A'
        }));
        setProjects(mapped);
      })
      .catch((error) => console.error('Failed to fetch projects:', error));
  }, []);

  // ─── ADD PROJECT ──────────────────────────────────────────────────────
  // Called by ProjectForm after a successful POST to the backend.
  // We receive the saved project (with real DB id) and prepend it to state.
  const handleAddProject = (savedProject) => {
    // Map backend field names → what ProjectCard expects
    const projectForUI = {
      id: savedProject.id,
      name: savedProject.name,
      url: savedProject.baseUrl,
      status: 'Healthy',
      lastTest: 'Just now',
      passedRate: '100%'
    };

    setProjects((prev) => [projectForUI, ...prev]);

    // Add a matching test run row
    setTestRuns((prev) => [
      {
        id: Date.now(),
        projectName: savedProject.name,
        totalTests: 1,
        passed: 1,
        failed: 0,
        status: 'Passed'
      },
      ...prev
    ]);
  };

  return (
    <div className="app-container">
      <Header />
      <main id="dashboard">
        <Hero />
        <Stats projectCount={projects.length} />
        <ProjectGrid projects={projects} onAddProject={handleAddProject} />
        <TestResultsTable testRuns={testRuns} />
        <Incidents />
      </main>
      <Footer />
    </div>
  );
}
