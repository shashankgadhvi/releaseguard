import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

export default function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    projectName: '',
    baseUrl: '',
    apiSpec: ''
  });

  const [errors, setErrors] = useState({});
  const [formMessage, setFormMessage] = useState('');

  // Helper function to check valid URL (http or https)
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
    // Clear specific field error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormMessage('');

    const newErrors = {};
    let valid = true;

    // Validate Project Name
    const nameTrimmed = formData.projectName.trim();
    if (nameTrimmed === '') {
      newErrors.projectName = 'Project name is required.';
      valid = false;
    } else if (nameTrimmed.length < 3) {
      newErrors.projectName = 'Project name must contain at least 3 characters.';
      valid = false;
    }

    // Validate Base URL
    const urlTrimmed = formData.baseUrl.trim();
    if (urlTrimmed === '') {
      newErrors.baseUrl = 'Base URL is required.';
      valid = false;
    } else if (!isValidUrl(urlTrimmed)) {
      newErrors.baseUrl = 'Please enter a valid URL, for example https://api.example.com';
      valid = false;
    }

    // Validate API Spec
    const specTrimmed = formData.apiSpec.trim();
    if (specTrimmed === '') {
      newErrors.apiSpec = 'API specification URL is required.';
      valid = false;
    } else if (!isValidUrl(specTrimmed)) {
      newErrors.apiSpec = 'Please enter a valid API specification URL.';
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      // Create new project object
      let hostName = urlTrimmed;
      try {
        hostName = new URL(urlTrimmed).hostname;
      } catch {
        hostName = urlTrimmed;
      }

      const newProject = {
        id: Date.now(),
        name: nameTrimmed,
        url: hostName,
        status: 'Healthy',
        lastTest: 'Just now',
        passedRate: '100%'
      };

      onAddProject(newProject);
      setFormMessage('Project registered successfully!');
      
      // Reset form fields
      setFormData({
        projectName: '',
        baseUrl: '',
        apiSpec: ''
      });
    }
  };

  return (
    <div className="form-container" id="projectFormContainer">
      <div className="form-heading">
        <p className="label">PROJECT REGISTRATION</p>
        <h3>Add a New Project</h3>
        <p>
          Register an API so ReleaseGuard can perform reliability checks.
        </p>
      </div>

      <form id="projectForm" onSubmit={handleSubmit} noValidate>
        {/* Project Name */}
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
            <small id="projectNameError" className="error-message">
              {errors.projectName}
            </small>
          )}
        </div>

        {/* Base URL */}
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
            <small id="baseUrlError" className="error-message">
              {errors.baseUrl}
            </small>
          )}
        </div>

        {/* API Specification */}
        <div className="form-group">
          <label htmlFor="apiSpec">API Specification URL</label>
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
            <small id="apiSpecError" className="error-message">
              {errors.apiSpec}
            </small>
          )}
        </div>

        {/* Submit Button */}
        <button type="submit" className="button primary">
          <PlusCircle size={16} />
          Register Project
        </button>

        {/* Success / Form Message */}
        {formMessage && (
          <p id="formMessage" className="form-message success">
            {formMessage}
          </p>
        )}
      </form>
    </div>
  );
}
