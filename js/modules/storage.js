/**
 * Storage Manager Module
 * Handles local storage persistence, JSON import/export, and project state syncing.
 */

import { DEFAULT_TEMPLATES } from '../data/templates.js';

const STORAGE_KEY = 'wirecraft_project_v1';
const CURRENT_PROJECT_KEY = 'wirecraft_current_project_id';

export class StorageManager {
  static loadAllProjects() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Failed to parse saved projects from localStorage:', e);
    }
    // Seed with defaults
    this.saveAllProjects(DEFAULT_TEMPLATES);
    return { ...DEFAULT_TEMPLATES };
  }

  static saveAllProjects(projects) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }

  static getCurrentProjectId() {
    return localStorage.getItem(CURRENT_PROJECT_KEY) || 'ecobite';
  }

  static setCurrentProjectId(id) {
    localStorage.setItem(CURRENT_PROJECT_KEY, id);
  }

  static getProject(id) {
    const projects = this.loadAllProjects();
    return projects[id] || projects['ecobite'] || Object.values(projects)[0];
  }

  static saveProject(project) {
    const projects = this.loadAllProjects();
    projects[project.id] = project;
    this.saveAllProjects(projects);
  }

  static createNewProject(name, tagline, category) {
    const id = 'proj_' + Date.now();
    const newProj = {
      id,
      name: name || 'New Mobile App Project',
      tagline: tagline || 'Low-fidelity wireframe and UX design exploration',
      category: category || 'General App',
      research: {
        problemStatement: 'Clearly state the unmet user need or core friction point...',
        targetAudience: 'Define primary demographics, behaviors, and tech usage...',
        methodology: 'Surveys, 1-on-1 contextual inquiries, usability testing...',
        keyInsights: [
          { id: 'ins-' + Date.now(), title: 'Core User Friction', detail: 'Users struggle with multi-step processes on mobile screens.', tag: 'Priority: High' }
        ],
        painPoints: [
          { id: 'pp-' + Date.now(), category: 'Usability', text: 'Complex navigation leads to high bounce rates.' }
        ],
        povStatement: '[Target User] NEEDS [User Goal] BECAUSE [Root Insight / Friction].'
      },
      personas: [
        {
          id: 'per-' + Date.now(),
          name: 'Alex Morgan',
          role: 'Target Mobile User',
          avatar: '📱',
          age: 28,
          location: 'Metro Area',
          techSavvy: 'High',
          bio: 'Alex needs quick, distraction-free access to daily mobile tasks while commuting.',
          goals: ['Complete primary action under 3 taps', 'Clean, intuitive visual feedback'],
          frustrations: ['Cluttered interfaces', 'Confusing button placements'],
          empathyMap: {
            says: ['"Make it fast and easy to use."'],
            thinks: ['"I want to achieve my goal with zero confusion."'],
            does: ['Taps primary buttons on thumb-friendly zone'],
            feels: ['Focused and time-conscious']
          }
        }
      ],
      userFlows: {
        title: 'Primary User Onboarding & Action Flow',
        nodes: [
          { id: 'n1', type: 'start', label: 'App Opened', x: 60, y: 140, screenRef: 'screen-1' },
          { id: 'n2', type: 'action', label: 'Tap Primary CTA', x: 280, y: 140, screenRef: 'screen-1' },
          { id: 'n3', type: 'screen', label: 'Action Completed', x: 500, y: 140, screenRef: 'screen-2' },
          { id: 'n4', type: 'end', label: 'Goal Achieved', x: 720, y: 140 }
        ],
        connections: [
          { from: 'n1', to: 'n2', label: 'Explore' },
          { from: 'n2', to: 'n3', label: 'Submit' },
          { from: 'n3', to: 'n4', label: 'Done' }
        ]
      },
      wireframes: [
        {
          id: 'screen-1',
          title: 'Home Screen',
          subtitle: 'Main dashboard & key actions',
          elements: [
            { id: 'el-1', type: 'appbar', x: 20, y: 20, width: 335, height: 44, title: name || 'App Home', showProfile: true },
            { id: 'el-2', type: 'card', x: 20, y: 80, width: 335, height: 160, title: 'Welcome Hero Card', subtitle: 'Tap below to explore features', badge: 'New', hotspotTo: 'screen-2' },
            { id: 'el-3', type: 'primary-button', x: 20, y: 260, width: 335, height: 48, label: 'Get Started →', hotspotTo: 'screen-2' },
            { id: 'el-4', type: 'tabbar', x: 20, y: 640, width: 335, height: 56, activeTab: 'Home', tabs: ['Home', 'Search', 'Saved', 'Profile'] }
          ]
        },
        {
          id: 'screen-2',
          title: 'Detail Screen',
          subtitle: 'Detailed view & confirmation',
          elements: [
            { id: 'el-10', type: 'appbar-back', x: 20, y: 20, width: 335, height: 44, title: 'Details', backTo: 'screen-1' },
            { id: 'el-11', type: 'image-placeholder', x: 20, y: 80, width: 335, height: 180, label: 'Featured Image Placeholder' },
            { id: 'el-12', type: 'text-block', x: 20, y: 280, width: 335, height: 70, heading: 'Feature Overview', subtext: 'Low-fidelity layout demonstrating key information hierarchy.' },
            { id: 'el-13', type: 'primary-button', x: 20, y: 560, width: 335, height: 48, label: 'Confirm & Back to Home', hotspotTo: 'screen-1' },
            { id: 'el-14', type: 'tabbar', x: 20, y: 640, width: 335, height: 56, activeTab: 'Home', tabs: ['Home', 'Search', 'Saved', 'Profile'] }
          ]
        }
      ]
    };
    this.saveProject(newProj);
    this.setCurrentProjectId(id);
    return newProj;
  }

  static exportProjectJSON(project) {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(project, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${project.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_ux_wireframe_project.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  static resetToDefaults() {
    this.saveAllProjects(DEFAULT_TEMPLATES);
    this.setCurrentProjectId('ecobite');
    return DEFAULT_TEMPLATES['ecobite'];
  }
}
