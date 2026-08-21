/**
 * Main Application Controller - WireCraft Studio
 */

import { StorageManager } from './modules/storage.js';
import { ResearchModule } from './modules/research.js';
import { PersonasModule } from './modules/personas.js';
import { UserFlowsModule } from './modules/userflows.js';
import { WireframeEditorModule } from './modules/wireframeEditor.js';
import { PrototypeSimulatorModule } from './modules/simulator.js';
import { CaseStudyModule } from './modules/caseStudy.js';

class App {
  constructor() {
    this.currentProjectId = StorageManager.getCurrentProjectId();
    this.currentProject = StorageManager.getProject(this.currentProjectId);
    this.currentTab = 'research';

    this.researchModule = new ResearchModule(this);
    this.personasModule = new PersonasModule(this);
    this.userFlowsModule = new UserFlowsModule(this);
    this.wireframeEditor = new WireframeEditorModule(this);
    this.simulator = new PrototypeSimulatorModule(this);
    this.caseStudy = new CaseStudyModule(this);

    this.init();
  }

  init() {
    this.renderHeader();
    this.bindHeaderEvents();
    this.switchTab('research');
  }

  renderHeader() {
    const projects = StorageManager.loadAllProjects();
    const projectSelect = document.getElementById('project-select');
    if (projectSelect) {
      projectSelect.innerHTML = Object.values(projects).map(p => `
        <option value="${p.id}" ${p.id === this.currentProjectId ? 'selected' : ''}>
          ${p.name}
        </option>
      `).join('') + `
        <option value="__new__">+ Create New Project...</option>
      `;
    }
  }

  bindHeaderEvents() {
    // Project switcher
    const projectSelect = document.getElementById('project-select');
    projectSelect?.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val === '__new__') {
        const name = prompt('Enter Project Name:', 'New Mobile App');
        if (name) {
          const tagline = prompt('Enter Tagline / Brief:', 'Mobile app wireframing & UX design') || '';
          const category = prompt('Enter Category:', 'Productivity & Utilities') || 'Mobile App';
          const newProj = StorageManager.createNewProject(name, tagline, category);
          this.currentProjectId = newProj.id;
          this.currentProject = newProj;
          this.renderHeader();
          this.switchTab(this.currentTab);
          this.showToast('✨ New Project Created!');
        } else {
          this.renderHeader();
        }
      } else {
        this.currentProjectId = val;
        StorageManager.setCurrentProjectId(val);
        this.currentProject = StorageManager.getProject(val);
        this.switchTab(this.currentTab);
        this.showToast(`Switched to "${this.currentProject.name}"`);
      }
    });

    // Workflow stage tab buttons
    document.querySelectorAll('.stage-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        this.switchTab(tab);
      });
    });

    // Theme toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    themeBtn?.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const isLight = document.body.classList.contains('light-theme');
      themeBtn.innerHTML = isLight ? '🌙' : '☀️';
      themeBtn.title = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    });

    // Reset defaults button
    document.getElementById('btn-reset-defaults')?.addEventListener('click', () => {
      if (confirm('Reset all sample case studies (EcoBite, PulseFit) back to initial default state?')) {
        this.currentProject = StorageManager.resetToDefaults();
        this.currentProjectId = this.currentProject.id;
        this.renderHeader();
        this.switchTab('research');
        this.showToast('Reset to default case studies');
      }
    });

    // Import JSON
    const importInput = document.getElementById('import-json-input');
    document.getElementById('btn-import-project')?.addEventListener('click', () => {
      importInput?.click();
    });

    importInput?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target.result);
          if (imported && imported.id && imported.name) {
            StorageManager.saveProject(imported);
            this.currentProjectId = imported.id;
            StorageManager.setCurrentProjectId(imported.id);
            this.currentProject = imported;
            this.renderHeader();
            this.switchTab('research');
            this.showToast(`Imported "${imported.name}" successfully!`);
          } else {
            alert('Invalid project JSON structure.');
          }
        } catch (err) {
          alert('Could not parse JSON file: ' + err.message);
        }
      };
      reader.readAsText(file);
    });
  }

  switchTab(tab, param = null) {
    this.currentTab = tab;
    const container = document.getElementById('main-content');
    if (!container) return;

    // Update active tab buttons
    document.querySelectorAll('.stage-nav-btn').forEach(btn => {
      if (btn.getAttribute('data-tab') === tab) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    switch (tab) {
      case 'research':
        this.researchModule.render(container);
        break;
      case 'personas':
        this.personasModule.render(container);
        break;
      case 'userflows':
        this.userFlowsModule.render(container);
        break;
      case 'wireframes':
        this.wireframeEditor.render(container, param);
        break;
      case 'prototype':
        this.simulator.render(container, param);
        break;
      case 'casestudy':
        this.caseStudy.render(container);
        break;
      default:
        this.researchModule.render(container);
    }
  }

  saveCurrentProject() {
    StorageManager.saveProject(this.currentProject);
    const saveIndicator = document.getElementById('save-status-indicator');
    if (saveIndicator) {
      saveIndicator.innerText = 'Saved';
      saveIndicator.classList.add('saved-active');
      setTimeout(() => {
        saveIndicator.classList.remove('saved-active');
      }, 1200);
    }
  }

  showToast(message) {
    const existing = document.querySelector('.app-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'app-toast fade-in';
    toast.innerText = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 400);
    }, 2500);
  }
}

// Start application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  window.appInstance = new App();
});
