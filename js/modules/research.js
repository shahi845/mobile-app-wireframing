/**
 * UX Research & Empathy Board Module
 */

export class ResearchModule {
  constructor(app) {
    this.app = app;
  }

  render(container) {
    const project = this.app.currentProject;
    const research = project.research || {};

    container.innerHTML = `
      <div class="workflow-header">
        <div class="header-content">
          <div class="stage-tag"><span class="badge-dot"></span> Phase 1: Empathize & Discover</div>
          <h2>User Research & Problem Definition</h2>
          <p class="subtitle">Understand user pain points, uncover qualitative behavioral insights, and establish the core Point-Of-View (POV) statement.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-outline" id="btn-add-insight"><i class="icon-plus"></i> Add User Insight</button>
          <button class="btn btn-outline" id="btn-add-painpoint"><i class="icon-plus"></i> Add Pain Point</button>
          <button class="btn btn-primary" id="btn-next-persona">Next: User Personas →</button>
        </div>
      </div>

      <div class="research-grid">
        <!-- Problem Statement & Scope Card -->
        <div class="card glass-card span-2">
          <div class="card-header">
            <div class="card-icon research-icon"><i class="icon-target"></i></div>
            <div>
              <h3>Problem Statement & Target Audience</h3>
              <p class="card-sub">What user problem are we solving and for whom?</p>
            </div>
          </div>
          <div class="card-body">
            <div class="form-group">
              <label>Problem Statement</label>
              <textarea id="res-problem" class="form-input auto-save-field" rows="3">${this.escapeHtml(research.problemStatement || '')}</textarea>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Target Audience</label>
                <input type="text" id="res-audience" class="form-input auto-save-field" value="${this.escapeHtml(research.targetAudience || '')}">
              </div>
              <div class="form-group">
                <label>Research Methodology</label>
                <input type="text" id="res-methodology" class="form-input auto-save-field" value="${this.escapeHtml(research.methodology || '')}">
              </div>
            </div>
          </div>
        </div>

        <!-- Point of View (POV) Formula Card -->
        <div class="card glass-card span-2 pov-card">
          <div class="card-header">
            <div class="card-icon pov-icon"><i class="icon-compass"></i></div>
            <div>
              <h3>Point of View (POV) & Design Rationale</h3>
              <p class="card-sub">Formula: [User] needs [Goal] because [Root Insight]</p>
            </div>
          </div>
          <div class="card-body">
            <div class="form-group">
              <textarea id="res-pov" class="form-input auto-save-field pov-textarea" rows="2">${this.escapeHtml(research.povStatement || '')}</textarea>
            </div>
            <div class="pov-formula-chips">
              <span class="chip chip-blue">User Demographics</span>
              <span class="chip-arrow">+</span>
              <span class="chip chip-amber">Unmet Need / Friction</span>
              <span class="chip-arrow">+</span>
              <span class="chip chip-green">Core Motivation</span>
            </div>
          </div>
        </div>

        <!-- Qualitative User Insights Matrix -->
        <div class="card glass-card">
          <div class="card-header">
            <div class="card-icon insight-icon"><i class="icon-lightbulb"></i></div>
            <div>
              <h3>Key Interview Insights (${research.keyInsights ? research.keyInsights.length : 0})</h3>
              <p class="card-sub">Direct findings from user testing & interviews</p>
            </div>
          </div>
          <div class="card-body" id="insights-list">
            ${this.renderInsights(research.keyInsights || [])}
          </div>
        </div>

        <!-- Pain Points & Friction Board -->
        <div class="card glass-card">
          <div class="card-header">
            <div class="card-icon pain-icon"><i class="icon-alert"></i></div>
            <div>
              <h3>User Pain Points (${research.painPoints ? research.painPoints.length : 0})</h3>
              <p class="card-sub">Barriers preventing users from achieving goals</p>
            </div>
          </div>
          <div class="card-body" id="painpoints-list">
            ${this.renderPainPoints(research.painPoints || [])}
          </div>
        </div>
      </div>
    `;

    this.bindEvents(container);
  }

  renderInsights(insights) {
    if (!insights || insights.length === 0) {
      return '<div class="empty-state">No research insights yet. Click "+ Add User Insight".</div>';
    }
    return insights.map((ins, index) => `
      <div class="insight-item" data-id="${ins.id}">
        <div class="insight-meta">
          <span class="insight-tag">${this.escapeHtml(ins.tag || 'User Quote')}</span>
          <button class="btn-icon text-muted delete-insight-btn" data-index="${index}" title="Remove insight">&times;</button>
        </div>
        <h4 class="insight-title">${this.escapeHtml(ins.title)}</h4>
        <p class="insight-detail">${this.escapeHtml(ins.detail)}</p>
      </div>
    `).join('');
  }

  renderPainPoints(painPoints) {
    if (!painPoints || painPoints.length === 0) {
      return '<div class="empty-state">No pain points added yet.</div>';
    }
    return painPoints.map((pp, index) => `
      <div class="pain-item" data-id="${pp.id}">
        <div class="pain-category-tag">${this.escapeHtml(pp.category || 'General')}</div>
        <p class="pain-text">${this.escapeHtml(pp.text)}</p>
        <button class="btn-icon text-muted delete-pain-btn" data-index="${index}" title="Remove pain point">&times;</button>
      </div>
    `).join('');
  }

  bindEvents(container) {
    // Auto-save basic fields
    container.querySelectorAll('.auto-save-field').forEach(field => {
      field.addEventListener('input', () => {
        const research = this.app.currentProject.research;
        research.problemStatement = container.querySelector('#res-problem').value;
        research.targetAudience = container.querySelector('#res-audience').value;
        research.methodology = container.querySelector('#res-methodology').value;
        research.povStatement = container.querySelector('#res-pov').value;
        this.app.saveCurrentProject();
      });
    });

    // Add Insight
    container.querySelector('#btn-add-insight').addEventListener('click', () => {
      const title = prompt('Enter Insight Title (e.g., Quick 2-Tap Reserve):');
      if (!title) return;
      const detail = prompt('Enter observation or percentage (e.g., 78% of users want alerts...):') || '';
      const tag = prompt('Enter Tag (e.g., High Priority, Trust, Usability):') || 'Observation';

      const research = this.app.currentProject.research;
      if (!research.keyInsights) research.keyInsights = [];
      research.keyInsights.push({
        id: 'ins-' + Date.now(),
        title,
        detail,
        tag
      });
      this.app.saveCurrentProject();
      this.render(container);
    });

    // Add Pain Point
    container.querySelector('#btn-add-painpoint').addEventListener('click', () => {
      const text = prompt('Enter User Pain Point:');
      if (!text) return;
      const category = prompt('Enter Category (e.g., Friction, Cost, Navigation):') || 'Pain Point';

      const research = this.app.currentProject.research;
      if (!research.painPoints) research.painPoints = [];
      research.painPoints.push({
        id: 'pp-' + Date.now(),
        category,
        text
      });
      this.app.saveCurrentProject();
      this.render(container);
    });

    // Delete insight
    container.querySelectorAll('.delete-insight-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        this.app.currentProject.research.keyInsights.splice(idx, 1);
        this.app.saveCurrentProject();
        this.render(container);
      });
    });

    // Delete pain point
    container.querySelectorAll('.delete-pain-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        this.app.currentProject.research.painPoints.splice(idx, 1);
        this.app.saveCurrentProject();
        this.render(container);
      });
    });

    // Next button
    container.querySelector('#btn-next-persona').addEventListener('click', () => {
      this.app.switchTab('personas');
    });
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
