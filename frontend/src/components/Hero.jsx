import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <p className="label">
          SOFTWARE RELIABILITY PLATFORM
        </p>

        <h1>
          Know if your release is ready.
        </h1>

        <p className="description">
          ReleaseGuard helps developers test APIs,
          detect failures, investigate incidents,
          and understand application reliability.
        </p>

        <div className="buttons">
          <button 
            type="button"
            className="button primary"
            onClick={() => scrollTo('projects')}
          >
            View Projects
            <ArrowRight size={16} />
          </button>

          <button 
            type="button"
            className="button secondary"
            onClick={() => scrollTo('tests')}
          >
            <Play size={16} />
            Run Tests
          </button>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80"
          alt="Software analytics dashboard"
        />
      </div>
    </section>
  );
}
