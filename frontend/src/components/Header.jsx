import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Header() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      <div className="logo-container">
        <ShieldCheck className="logo-icon" />
        <div className="logo">
          ReleaseGuard
        </div>
      </div>

      <nav>
        <a href="#dashboard" onClick={(e) => scrollToSection(e, 'dashboard')}>
          Dashboard
        </a>
        <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')}>
          Projects
        </a>
        <a href="#tests" onClick={(e) => scrollToSection(e, 'tests')}>
          Tests
        </a>
        <a href="#incidents" onClick={(e) => scrollToSection(e, 'incidents')}>
          Incidents
        </a>
      </nav>
    </header>
  );
}
