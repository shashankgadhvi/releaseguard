# ReleaseGuard Frontend — Vanilla HTML/CSS/JS to React (.jsx) Conversion Guide

## Executive Summary
This document details the step-by-step conversion of the **ReleaseGuard** frontend from a single monolithic vanilla HTML, CSS, and JS codebase into a modern, component-driven **React + Vite** SPA (Single Page Application).

---

## 1. Folder Structure: Before vs. After

### Before (Vanilla HTML/CSS/JS)
```text
frontend/
├── css/
│   └── style.css            # Single 600+ line monolithic CSS stylesheet
├── js/
│   └── script.js            # Imperative DOM manipulation script (120 lines)
├── index.html               # 770+ line single HTML file with hardcoded data
└── node_modules/
```

### After (React + Vite Structure)
```text
frontend/
├── index.html               # Vite HTML entry point (<div id="root"></div>)
├── package.json             # NPM dependencies (React, React-DOM, Vite, Lucide Icons)
├── vite.config.js           # Vite bundler configuration
├── legacy_html_css_js/      # Backup of original vanilla codebase for comparison
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
└── src/
    ├── main.jsx             # React application bootstrap entry point
    ├── App.jsx              # Main App root component & global state management
    ├── index.css            # Design tokens & modular CSS rules
    └── components/          # Reusable JSX components
        ├── Header.jsx       # Navigation header with smooth scrolling
        ├── Hero.jsx         # Hero section & quick action CTA buttons
        ├── Stats.jsx        # Dynamic statistics cards
        ├── ProjectForm.jsx  # Interactive registration form with state validation
        ├── ProjectCard.jsx  # Reusable card component for single projects
        ├── ProjectGrid.jsx  # Grid wrapper rendering projects via array.map()
        ├── TestResultsTable.jsx # Recent test runs data table
        ├── Incidents.jsx   # Open reliability incidents module
        └── Footer.jsx       # Application footer
```

---

## 2. Key Architectural Changes & Concepts

| Feature / Aspect | Vanilla HTML / CSS / JS | React (.jsx) |
| :--- | :--- | :--- |
| **Structure** | Single 770+ line `index.html` file | 9 modular, reusable `.jsx` components in `src/components/` |
| **State Management** | None (DOM is the single source of truth) | `useState` hook in `App.jsx` and `ProjectForm.jsx` |
| **Form Handling** | Imperative `document.getElementById()`, `addEventListener('submit')` | Declarative controlled inputs via `onChange` and `onSubmit` |
| **Validation** | Direct mutation of DOM elements (`element.textContent = ...`) | React state `errors` object conditionally rendered in JSX |
| **UI Updates** | Manual DOM creation or page reload | Reactive automatic re-rendering whenever state updates |
| **Component Reuse** | Copy-pasted HTML blocks for cards/rows | Single `ProjectCard` component rendered using `.map()` |

---

## 3. Detailed Component Breakdown

### 1. `main.jsx` & `index.html`
- **Before**: `index.html` loaded CSS via `<link>` and JS via `<script src="js/script.js">` at the end of the body.
- **After**: `index.html` contains a single root element `<div id="root"></div>` and loads `/src/main.jsx`. `main.jsx` mounts `<App />` using `ReactDOM.createRoot()`.

### 2. `App.jsx` (Root State Container)
- Holds top-level state:
  - `projects`: Array of registered projects.
  - `testRuns`: Array of test run logs.
- Defines `handleAddProject(newProject)` which appends new projects to state dynamically when submitted through the form.

### 3. `ProjectForm.jsx` (Controlled Inputs & Validation)
- **Before (`script.js`)**:
  ```javascript
  const projectForm = document.getElementById("projectForm");
  projectForm.addEventListener("submit", function(event) { ... });
  ```
- **After (`ProjectForm.jsx`)**:
  - Uses `useState` to store form inputs (`projectName`, `baseUrl`, `apiSpec`).
  - Uses `useState` for error messages and success notifications.
  - Form inputs are **Controlled Components**:
    ```jsx
    <input
      name="projectName"
      value={formData.projectName}
      onChange={handleChange}
    />
    ```
  - When submitted, validates inputs and calls `onAddProject(newProject)`, automatically updating the live UI without a page refresh!

### 4. `ProjectGrid.jsx` & `ProjectCard.jsx` (Dynamic Rendering)
- **Before**: 3 separate copy-pasted `<article class="project-card">` HTML markup blocks.
- **After**:
  ```jsx
  <div className="project-grid">
    {projects.map((project) => (
      <ProjectCard key={project.id} project={project} />
    ))}
  </div>
  ```

### 5. `Stats.jsx` & `TestResultsTable.jsx`
- `Stats.jsx` receives `projectCount={projects.length}` as a React **prop** from `App.jsx`, ensuring stats update in real time when new projects are registered.

---

## 4. How to Run the React App

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies (already installed)
npm install

# Start the local development server
npm run dev

# Build production bundle
npm run build
```

---

## 5. Lab Viva / Evaluation Cheat Sheet

If your professor or TA asks:
1. **"Why did you convert to React?"**
   - *"To make the UI modular, maintainable, and reactive. Instead of manually querying the DOM with `document.getElementById` and mutating HTML text, React manages UI state declaratively using `useState` and re-renders components automatically when data changes."*
2. **"What are Controlled Form Components?"**
   - *"In React, controlled components have their value bound to a state variable (via `value={formData.field}`) and updated through an `onChange` event handler. This gives us instant validation and full control over form submission."*
3. **"How do components communicate?"**
   - *"Parent components pass data and functions to child components via **props**. For instance, `App.jsx` passes `handleAddProject` function to `ProjectForm.jsx` so the child form can pass new data back up to parent state."*
