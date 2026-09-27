import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import ProjectGrid from './components/ProjectGrid';
import TestResultsTable from './components/TestResultsTable';
import Incidents from './components/Incidents';
import Footer from './components/Footer';

export default function App() {
  // Initial projects state matching original HTML data
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Payment API',
      url: 'api.example.com',
      status: 'Healthy',
      lastTest: '12 min ago',
      passedRate: '98%'
    },
    {
      id: 2,
      name: 'Order Service',
      url: 'orders.example.com',
      status: 'Warning',
      lastTest: '31 min ago',
      passedRate: '91%'
    },
    {
      id: 3,
      name: 'Inventory API',
      url: 'inventory.example.com',
      status: 'Healthy',
      lastTest: '1 hour ago',
      passedRate: '100%'
    }
  ]);

  // Initial test runs state matching original HTML data
  const [testRuns, setTestRuns] = useState([
    { id: 101, projectName: 'Payment API', totalTests: 120, passed: 118, failed: 2, status: 'Warning' },
    { id: 102, projectName: 'Order Service', totalTests: 95, passed: 95, failed: 0, status: 'Passed' },
    { id: 103, projectName: 'Inventory API', totalTests: 80, passed: 80, failed: 0, status: 'Passed' }
  ]);

  // Handler to dynamically add a new project from the ProjectForm component
  const handleAddProject = (newProject) => {
    setProjects((prev) => [newProject, ...prev]);

    // Also add an initial test run entry for this newly registered project
    const newTestRun = {
      id: Date.now(),
      projectName: newProject.name,
      totalTests: 1,
      passed: 1,
      failed: 0,
      status: 'Passed'
    };
    setTestRuns((prev) => [newTestRun, ...prev]);
  };

  return (
    <div className="app-container">
      {/* Top Header & Navigation */}
      <Header />

      {/* Main Content Area */}
      <main id="dashboard">
        <Hero />
        <Stats projectCount={projects.length} />
        <ProjectGrid projects={projects} onAddProject={handleAddProject} />
        <TestResultsTable testRuns={testRuns} />
        <Incidents />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
