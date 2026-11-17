import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080/api';

export default function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    projectName: '',
    baseUrl: '',
    apiSpec: ''
  });

  const [errors, setErrors] = useState({});
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValidUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormMessage('');

    // ── Client-side validation (same as before) ──
    const newErrors = {};
    let valid = true;

    const nameTrimmed = formData.projectName.trim();
    if (nameTrimmed === '') {
      newErrors.projectName = 'Project name is required.';
      valid = false;
    } else if (nameTrimmed.length < 3) {
      newErrors.projectName = 'Project name must contain at least 3 characters.';
      valid = false;
    }

    const urlTrimmed = formData.baseUrl.trim();
    if (urlTrimmed === '') {
      newErrors.baseUrl = 'Base URL is required.';
      valid = false;
    } else if (!isValidUrl(urlTrimmed)) {
      newErrors.baseUrl = 'Please enter a valid URL, for example https://api.example.com';
      valid = false;
    }

    const specTrimmed = formData.apiSpec.trim();
    if (specTrimmed !== '' && !isValidUrl(specTrimmed)) {
      newErrors.apiSpec = 'Please enter a valid API specification URL.';
      valid = false;
    }

    setErrors(newErrors);
    if (!valid) return;

    // ── POST to Spring Boot backend ──────────────────────────────────
    // async/await is modern JS for handling asynchronous operations.
    // 'await' pauses execution here until the fetch completes,
    // then continues to the next line with the result.
    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_BASE}/projects`, {
        method: 'POST',
        headers: {
          // Tell the backend we're sending JSON
          'Content-Type': 'application/json'
        },
        // JSON.stringify converts the JS object → JSON string for the request body
        // These field names must match your ProjectRequest DTO fields exactly
        body: JSON.stringify({
          name: nameTrimmed,
          baseUrl: urlTrimmed,
          apiSpecUrl: specTrimmed || null
        })
      });

      if (!response.ok) {
        // Backend returned 400/500 — show a generic error
        setFormMessage('Something went wrong. Please check your inputs.');
        return;
      }

      // response.json() parses the response body back into a JS object.
      // This is the saved Project returned by your Spring Boot controller —
      // it includes the real database-generated ID.
      const savedProject = await response.json();

      // Pass the real saved project up to App.jsx
      onAddProject(savedProject);

      setFormMessage('Project registered successfully!');
      setFormData({ projectName: '', baseUrl: '', apiSpec: '' });

    } catch (error) {
      // Network error — backend might not be running
      console.error('Error registering project:', error);
      setFormMessage('Could not connect to the server. Is the backend running?');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container" id="projectFormContainer">
      <div className="form-heading">
        <p className="label">PROJECT REGISTRATION</p>
        <h3>Add a New Project</h3>
        <p>Register an API so ReleaseGuard can perform reliability checks.</p>
      </div>

      <form id="projectForm" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="projectName">Project Name</label>
          <input
            type="text"
            id="projectName"
            name="projectName"
            placeholder="Example: Payment API"
            value={formData.projectName}
            onChange={handleChange}
            className={errors.projectName ? 'input-error' : ''}
          />
          {errors.projectName && (
            <small className="error-message">{errors.projectName}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="baseUrl">Base URL</label>
          <input
            type="text"
            id="baseUrl"
            name="baseUrl"
            placeholder="https://api.example.com"
            value={formData.baseUrl}
            onChange={handleChange}
            className={errors.baseUrl ? 'input-error' : ''}
          />
          {errors.baseUrl && (
            <small className="error-message">{errors.baseUrl}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="apiSpec">API Specification URL (optional)</label>
          <input
            type="text"
            id="apiSpec"
            name="apiSpec"
            placeholder="https://api.example.com/openapi.json"
            value={formData.apiSpec}
            onChange={handleChange}
            className={errors.apiSpec ? 'input-error' : ''}
          />
          {errors.apiSpec && (
            <small className="error-message">{errors.apiSpec}</small>
          )}
        </div>

        <button type="submit" className="button primary" disabled={isSubmitting}>
          <PlusCircle size={16} />
          {isSubmitting ? 'Registering...' : 'Register Project'}
        </button>

        {formMessage && (
          <p className={`form-message ${formMessage.includes('successfully') ? 'success' : 'error-message'}`}>
            {formMessage}
          </p>
        )}
      </form>
    </div>
  );
}
