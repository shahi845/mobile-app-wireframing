/**
 * User Personas & Empathy Mapping Module
 */

export class PersonasModule {
  constructor(app) {
    this.app = app;
    this.selectedPersonaIndex = 0;
  }

  render(container) {
    const project = this.app.currentProject;
    const personas = project.personas || [];

    if (this.selectedPersonaIndex >= personas.length) {
      this.selectedPersonaIndex = Math.max(0, personas.length - 1);
    }

    const persona = personas[this.selectedPersonaIndex] || {
      name: 'Add Persona',
      role: 'User Role',
      avatar: '👤',
      goals: [],
      frustrations: [],
      empathyMap: { says: [], thinks: [], does: [], feels: [] }
    };

    container.innerHTML = `
      <div class="workflow-header">
        <div class="header-content">
          <div class="stage-tag"><span class="badge-dot"></span> Phase 2: Define & Synthesize</div>
          <h2>User Personas & Empathy Maps</h2>
          <p class="subtitle">Craft archetype user profiles and map their multi-dimensional psychological reality: what they say, think, do, and feel.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-outline" id="btn-add-persona"><i class="icon-user-plus"></i> + New Persona</button>
          <button class="btn btn-primary" id="btn-next-flows">Next: User Flows →</button>
        </div>
      </div>

      <div class="persona-layout">
        <!-- Sidebar: Persona Switcher -->
        <div class="persona-sidebar glass-card">
          <h4 class="sidebar-title">Target Personas (${personas.length})</h4>
          <div class="persona-nav-list">
            ${personas.map((p, idx) => `
              <div class="persona-nav-item ${idx === this.selectedPersonaIndex ? 'active' : ''}" data-index="${idx}">
                <span class="persona-nav-avatar">${p.avatar || '👤'}</span>
                <div class="persona-nav-meta">
                  <div class="persona-nav-name">${this.escapeHtml(p.name)}</div>
                  <div class="persona-nav-role">${this.escapeHtml(p.role)}</div>
                </div>
                ${personas.length > 1 ? `<button class="persona-delete-btn" data-index="${idx}" title="Delete persona">&times;</button>` : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Main Persona Details & Empathy Grid -->
        <div class="persona-detail-area">
          ${personas.length === 0 ? `
            <div class="empty-state card glass-card">No personas defined. Click "+ New Persona" above.</div>
          ` : `
            <!-- Persona Bio & Stats Banner -->
            <div class="card glass-card persona-hero-card">
              <div class="persona-hero-main">
                <div class="persona-large-avatar">${persona.avatar || '👤'}</div>
                <div class="persona-hero-info">
                  <div class="persona-title-row">
                    <h3 class="persona-name">${this.escapeHtml(persona.name)}</h3>
                    <span class="persona-badge">${this.escapeHtml(persona.role)}</span>
                  </div>
                  <p class="persona-bio-text">${this.escapeHtml(persona.bio || 'No bio provided.')}</p>
                  <div class="persona-tags-row">
                    <span class="persona-meta-tag">🎂 Age: <strong>${persona.age || 'N/A'}</strong></span>
                    <span class="persona-meta-tag">📍 Location: <strong>${this.escapeHtml(persona.location || 'N/A')}</strong></span>
                    <span class="persona-meta-tag">⚡ Tech Savviness: <strong>${this.escapeHtml(persona.techSavvy || 'Moderate')}</strong></span>
                  </div>
                </div>
              </div>
              <div class="persona-hero-actions">
                <button class="btn btn-sm btn-outline" id="btn-edit-persona"><i class="icon-edit"></i> Edit Details</button>
              </div>
            </div>

            <!-- Goals vs Frustrations Columns -->
            <div class="persona-two-col">
              <div class="card glass-card goal-card">
                <div class="card-header">
                  <div class="card-icon icon-green"><i class="icon-check-circle"></i></div>
                  <div>
                    <h4>Core Goals & Motivations</h4>
                    <p class="card-sub">What does ${this.escapeHtml(persona.name)} want to achieve?</p>
                  </div>
                </div>
                <div class="card-body">
                  <ul class="bullet-list green-bullets">
                    ${(persona.goals || []).map(g => `<li>${this.escapeHtml(g)}</li>`).join('') || '<li class="text-muted">No goals added yet.</li>'}
                  </ul>
                </div>
              </div>

              <div class="card glass-card pain-card">
                <div class="card-header">
                  <div class="card-icon icon-red"><i class="icon-slash"></i></div>
                  <div>
                    <h4>Frictions & Frustrations</h4>
                    <p class="card-sub">What roadblocks create hesitation?</p>
                  </div>
                </div>
                <div class="card-body">
                  <ul class="bullet-list red-bullets">
                    ${(persona.frustrations || []).map(f => `<li>${this.escapeHtml(f)}</li>`).join('') || '<li class="text-muted">No frustrations added yet.</li>'}
                  </ul>
                </div>
              </div>
            </div>

            <!-- 4-Quadrant Empathy Map -->
            <div class="card glass-card empathy-map-container">
              <div class="card-header">
                <div class="card-icon icon-purple"><i class="icon-heart"></i></div>
                <div>
                  <h3>Empathy Map (4 Quadrants)</h3>
                  <p class="card-sub">Deep dive into ${this.escapeHtml(persona.name)}'s sensory and emotional experience</p>
                </div>
              </div>
              <div class="empathy-quadrant-grid">
                <!-- SAYS -->
                <div class="empathy-quadrant quad-says">
                  <div class="quad-header">
                    <span class="quad-icon">💬</span>
                    <strong>SAYS</strong>
                    <span class="quad-sub">Direct verbal expressions</span>
                  </div>
                  <div class="quad-items">
                    ${(persona.empathyMap?.says || []).map(item => `<div class="empathy-note note-yellow">${this.escapeHtml(item)}</div>`).join('')}
                    <button class="btn-add-note" data-quad="says">+ Add Quote</button>
                  </div>
                </div>

                <!-- THINKS -->
                <div class="empathy-quadrant quad-thinks">
                  <div class="quad-header">
                    <span class="quad-icon">🧠</span>
                    <strong>THINKS</strong>
                    <span class="quad-sub">Internal mental dialogue & worries</span>
                  </div>
                  <div class="quad-items">
                    ${(persona.empathyMap?.thinks || []).map(item => `<div class="empathy-note note-blue">${this.escapeHtml(item)}</div>`).join('')}
                    <button class="btn-add-note" data-quad="thinks">+ Add Thought</button>
                  </div>
                </div>

                <!-- DOES -->
                <div class="empathy-quadrant quad-does">
                  <div class="quad-header">
                    <span class="quad-icon">⚡️</span>
                    <strong>DOES</strong>
                    <span class="quad-sub">Observable actions & mobile behaviors</span>
                  </div>
                  <div class="quad-items">
                    ${(persona.empathyMap?.does || []).map(item => `<div class="empathy-note note-green">${this.escapeHtml(item)}</div>`).join('')}
                    <button class="btn-add-note" data-quad="does">+ Add Behavior</button>
                  </div>
                </div>

                <!-- FEELS -->
                <div class="empathy-quadrant quad-feels">
                  <div class="quad-header">
                    <span class="quad-icon">❤️</span>
                    <strong>FEELS</strong>
                    <span class="quad-sub">Emotional states, stresses & delight</span>
                  </div>
                  <div class="quad-items">
                    ${(persona.empathyMap?.feels || []).map(item => `<div class="empathy-note note-pink">${this.escapeHtml(item)}</div>`).join('')}
                    <button class="btn-add-note" data-quad="feels">+ Add Emotion</button>
                  </div>
                </div>
              </div>
            </div>
          `}
        </div>
      </div>
    `;

    this.bindEvents(container);
  }

  bindEvents(container) {
    // Select persona
    container.querySelectorAll('.persona-nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (e.target.classList.contains('persona-delete-btn')) return;
        this.selectedPersonaIndex = parseInt(item.getAttribute('data-index'), 10);
        this.render(container);
      });
    });

    // Delete persona
    container.querySelectorAll('.persona-delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        if (confirm('Are you sure you want to delete this persona?')) {
          this.app.currentProject.personas.splice(idx, 1);
          this.selectedPersonaIndex = Math.max(0, idx - 1);
          this.app.saveCurrentProject();
          this.render(container);
        }
      });
    });

    // Add Persona
    const addBtn = container.querySelector('#btn-add-persona');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const name = prompt('Enter Persona Full Name:');
        if (!name) return;
        const role = prompt('Enter Persona Role / Subtitle (e.g., Working Mom, Tech Lead):') || 'User';
        const avatar = prompt('Enter an emoji avatar (e.g. 👩‍💼, 👨‍💻, 🏃‍♂️, 🎨):') || '👤';

        const newPersona = {
          id: 'per-' + Date.now(),
          name,
          role,
          avatar,
          age: 28,
          location: 'Urban Area',
          techSavvy: 'High',
          bio: 'Add a concise biographical summary of this archetype user.',
          goals: ['Quickly accomplish primary tasks', 'Seamless mobile navigation'],
          frustrations: ['Overly complex checkout', 'Too many popups'],
          empathyMap: {
            says: ['"I need this to work on the go."'],
            thinks: ['"Is this saving me time?"'],
            does: ['Opens app during transit'],
            feels: ['Focused and time-sensitive']
          }
        };

        if (!this.app.currentProject.personas) this.app.currentProject.personas = [];
        this.app.currentProject.personas.push(newPersona);
        this.selectedPersonaIndex = this.app.currentProject.personas.length - 1;
        this.app.saveCurrentProject();
        this.render(container);
      });
    }

    // Edit Persona Details modal/prompts
    const editBtn = container.querySelector('#btn-edit-persona');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        const persona = this.app.currentProject.personas[this.selectedPersonaIndex];
        const newBio = prompt('Edit Persona Bio:', persona.bio || '');
        if (newBio !== null) persona.bio = newBio;

        const newAge = prompt('Edit Age:', persona.age || 25);
        if (newAge !== null) persona.age = parseInt(newAge, 10) || persona.age;

        const newLoc = prompt('Edit Location:', persona.location || '');
        if (newLoc !== null) persona.location = newLoc;

        const newTech = prompt('Tech Savviness (e.g., Low, Moderate, High, Very High):', persona.techSavvy || 'Moderate');
        if (newTech !== null) persona.techSavvy = newTech;

        const goalsStr = prompt('Edit Goals (comma separated):', (persona.goals || []).join(', '));
        if (goalsStr !== null) persona.goals = goalsStr.split(',').map(s => s.trim()).filter(Boolean);

        const frustStr = prompt('Edit Frustrations (comma separated):', (persona.frustrations || []).join(', '));
        if (frustStr !== null) persona.frustrations = frustStr.split(',').map(s => s.trim()).filter(Boolean);

        this.app.saveCurrentProject();
        this.render(container);
      });
    }

    // Add note to empathy quadrant
    container.querySelectorAll('.btn-add-note').forEach(btn => {
      btn.addEventListener('click', () => {
        const quad = btn.getAttribute('data-quad');
        const text = prompt(`Add item to "${quad.toUpperCase()}":`);
        if (!text) return;

        const persona = this.app.currentProject.personas[this.selectedPersonaIndex];
        if (!persona.empathyMap) persona.empathyMap = { says: [], thinks: [], does: [], feels: [] };
        if (!persona.empathyMap[quad]) persona.empathyMap[quad] = [];
        persona.empathyMap[quad].push(text);

        this.app.saveCurrentProject();
        this.render(container);
      });
    });

    // Next button
    const nextBtn = container.querySelector('#btn-next-flows');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.app.switchTab('userflows');
      });
    }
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
