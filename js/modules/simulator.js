/**
 * Interactive Clickable Mobile Prototype Simulator
 * Runs the wireframe screens in an interactive phone mockup with realistic touch animations,
 * hotspot transitions, navigation stack, and gesture hints.
 */

export class PrototypeSimulatorModule {
  constructor(app) {
    this.app = app;
    this.currentScreenId = null;
    this.historyStack = [];
    this.showHotspotHints = true;
    this.deviceModel = 'iphone'; // 'iphone', 'pixel', 'minimal'
  }

  render(container, initialScreenId = null) {
    const project = this.app.currentProject;
    const screens = project.wireframes || [];

    if (screens.length === 0) {
      container.innerHTML = `<div class="empty-state">No wireframe screens to simulate. Please create screens in Phase 4.</div>`;
      return;
    }

    if (initialScreenId && screens.some(s => s.id === initialScreenId)) {
      this.currentScreenId = initialScreenId;
    } else if (!this.currentScreenId || !screens.some(s => s.id === this.currentScreenId)) {
      this.currentScreenId = screens[0].id;
    }

    container.innerHTML = `
      <div class="workflow-header">
        <div class="header-content">
          <div class="stage-tag"><span class="badge-dot"></span> Phase 5: Prototype & Test</div>
          <h2>Interactive Mobile Prototype Simulator</h2>
          <p class="subtitle">Experience your wireframes as an interactive mobile prototype. Test navigation paths, validate user flows, and identify usability bottlenecks.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-outline" id="btn-toggle-hotspots">
            <i class="icon-zap"></i> Hotspots: <span id="hotspots-label">${this.showHotspotHints ? '💡 Visible' : 'Hidden'}</span>
          </button>
          <button class="btn btn-outline" id="btn-restart-sim"><i class="icon-refresh"></i> Restart Flow</button>
          <button class="btn btn-primary" id="btn-export-case-study">Next: UX Case Study & Report →</button>
        </div>
      </div>

      <div class="simulator-wrapper">
        
        <!-- Left: Prototype Navigation & Flow Checklist -->
        <div class="simulator-nav-panel glass-card">
          <div class="panel-header">
            <h3>Screen Flow Map</h3>
            <span class="panel-badge">${screens.length} Screens</span>
          </div>

          <div class="sim-screen-list">
            ${screens.map((s, idx) => `
              <div class="sim-screen-item ${s.id === this.currentScreenId ? 'active-sim-screen' : ''}" data-id="${s.id}">
                <div class="sim-screen-num">${idx + 1}</div>
                <div class="sim-screen-info">
                  <div class="sim-screen-title">${this.escapeHtml(s.title)}</div>
                  <div class="sim-screen-sub">${this.escapeHtml(s.subtitle || '')}</div>
                </div>
                ${s.id === this.currentScreenId ? '<span class="live-dot">LIVE</span>' : ''}
              </div>
            `).join('')}
          </div>

          <div class="sim-instructions-card">
            <h4>💡 How to Test:</h4>
            <ul>
              <li>Click highlighted <strong>blue pulse areas</strong> to trigger screen transitions.</li>
              <li>Use the <strong>Back Chevron (‹)</strong> or bottom tabs to return.</li>
              <li>Press <strong>Restart Flow</strong> anytime to reset navigation history.</li>
            </ul>
          </div>
        </div>

        <!-- Center: Interactive Device Frame -->
        <div class="simulator-device-center">
          
          <div class="sim-device-container ${this.deviceModel}-frame">
            <!-- Hardware Frame Exterior -->
            <div class="device-body">
              
              <!-- Hardware buttons on side -->
              <div class="device-btn-volume-up"></div>
              <div class="device-btn-volume-down"></div>
              <div class="device-btn-power"></div>

              <!-- Screen Glass Surface -->
              <div class="device-screen-glass">
                
                <!-- Dynamic Island / Speaker -->
                <div class="sim-dynamic-island">
                  <div class="island-camera"></div>
                  <div class="island-sensor"></div>
                </div>

                <!-- Live Status Bar -->
                <div class="sim-status-bar">
                  <span class="sim-clock" id="sim-clock-display">9:41</span>
                  <span class="sim-status-icons">5G 📶 🛜 100% 🔋</span>
                </div>

                <!-- Live Screen Content Area with Slide Animations -->
                <div class="sim-viewport ${this.showHotspotHints ? 'show-hotspot-glow' : ''}" id="sim-viewport">
                  ${this.renderSimScreenHtml(this.getCurrentScreen())}
                </div>

                <!-- iOS Home Indicator -->
                <div class="sim-home-indicator"></div>
              </div>
            </div>
          </div>

        </div>

        <!-- Right: Usability Testing Observation Log -->
        <div class="simulator-test-notes glass-card">
          <div class="panel-header">
            <h3>Usability Feedback Notes</h3>
          </div>
          <p class="card-sub">Record observations during cognitive walkthroughs and user testing sessions.</p>
          
          <div class="form-group">
            <label>Current Screen Under Test:</label>
            <div class="active-test-title"><strong>${this.escapeHtml(this.getCurrentScreen().title)}</strong></div>
          </div>

          <div class="test-feedback-log" id="test-feedback-log">
            <div class="feedback-item">
              <span class="feedback-badge badge-pass">✅ Task Completion</span>
              <p>Primary CTA "${this.escapeHtml(this.getCurrentScreen().elements?.find(e => e.type === 'primary-button')?.label || 'Continue')}" is in prime thumb reach zone.</p>
            </div>
            <div class="feedback-item">
              <span class="feedback-badge badge-info">💡 User Flow Friction</span>
              <p>Consider adding quick filter shortcuts on top bar to minimize search queries.</p>
            </div>
          </div>

          <div class="feedback-input-wrap">
            <input type="text" id="input-test-feedback" class="form-input form-input-sm" placeholder="Add usability observation note...">
            <button class="btn btn-sm btn-primary" id="btn-add-test-feedback">+ Add Note</button>
          </div>
        </div>

      </div>
    `;

    this.bindEvents(container);
    this.startClock();
  }

  getCurrentScreen() {
    const screens = this.app.currentProject.wireframes || [];
    return screens.find(s => s.id === this.currentScreenId) || screens[0];
  }

  renderSimScreenHtml(screen) {
    if (!screen) return '<div class="empty-state">No screen found.</div>';
    const elements = screen.elements || [];

    return `
      <div class="sim-screen-content fade-in" id="sim-active-screen" data-screen-id="${screen.id}">
        ${elements.map(el => {
          const hasHotspot = !!el.hotspotTo || el.type === 'appbar-back';
          const targetScreen = el.hotspotTo || (el.type === 'appbar-back' ? el.backTo : null);

          return `
            <div class="sim-element ${hasHotspot ? 'interactive-hotspot' : ''}" 
                 data-id="${el.id}" 
                 data-target="${targetScreen || ''}" 
                 style="position: absolute; left: ${el.x}px; top: ${el.y}px; width: ${el.width}px; height: ${el.height}px;">
              ${this.app.wireframeEditor.renderElementInner(el)}
              ${hasHotspot && this.showHotspotHints ? `<div class="hotspot-ripple-ring"></div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  navigateToScreen(screenId) {
    const screens = this.app.currentProject.wireframes || [];
    if (!screens.some(s => s.id === screenId)) return;

    this.historyStack.push(this.currentScreenId);
    this.currentScreenId = screenId;
    this.updateViewportWithAnimation('slide-left');
    this.updateNavPanel();
  }

  navigateBack() {
    if (this.historyStack.length > 0) {
      this.currentScreenId = this.historyStack.pop();
    } else {
      const screens = this.app.currentProject.wireframes || [];
      this.currentScreenId = screens[0].id;
    }
    this.updateViewportWithAnimation('slide-right');
    this.updateNavPanel();
  }

  updateViewportWithAnimation(animClass) {
    const viewport = document.getElementById('sim-viewport');
    if (!viewport) return;

    const screen = this.getCurrentScreen();
    viewport.innerHTML = this.renderSimScreenHtml(screen);
    const content = document.getElementById('sim-active-screen');
    if (content) {
      content.classList.add(animClass);
    }
    this.bindViewportHotspots(viewport);
  }

  updateNavPanel() {
    document.querySelectorAll('.sim-screen-item').forEach(item => {
      const id = item.getAttribute('data-id');
      if (id === this.currentScreenId) {
        item.classList.add('active-sim-screen');
        if (!item.querySelector('.live-dot')) {
          item.insertAdjacentHTML('beforeend', '<span class="live-dot">LIVE</span>');
        }
      } else {
        item.classList.remove('active-sim-screen');
        const dot = item.querySelector('.live-dot');
        if (dot) dot.remove();
      }
    });

    const activeTitle = document.querySelector('.active-test-title strong');
    if (activeTitle) {
      activeTitle.innerText = this.getCurrentScreen().title;
    }
  }

  bindEvents(container) {
    // Screen list click
    container.querySelectorAll('.sim-screen-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = item.getAttribute('data-id');
        this.navigateToScreen(id);
      });
    });

    // Toggle Hotspot hints
    container.querySelector('#btn-toggle-hotspots')?.addEventListener('click', () => {
      this.showHotspotHints = !this.showHotspotHints;
      const vp = document.getElementById('sim-viewport');
      if (vp) vp.classList.toggle('show-hotspot-glow', this.showHotspotHints);
      const label = document.getElementById('hotspots-label');
      if (label) label.innerText = this.showHotspotHints ? '💡 Visible' : 'Hidden';
      this.updateViewportWithAnimation('fade-in');
    });

    // Restart Simulator
    container.querySelector('#btn-restart-sim')?.addEventListener('click', () => {
      const screens = this.app.currentProject.wireframes || [];
      this.historyStack = [];
      this.currentScreenId = screens[0].id;
      this.updateViewportWithAnimation('fade-in');
      this.updateNavPanel();
    });

    // Export Case Study
    container.querySelector('#btn-export-case-study')?.addEventListener('click', () => {
      this.app.switchTab('casestudy');
    });

    // Usability feedback note adding
    container.querySelector('#btn-add-test-feedback')?.addEventListener('click', () => {
      const input = container.querySelector('#input-test-feedback');
      const text = input?.value.trim();
      if (!text) return;

      const log = container.querySelector('#test-feedback-log');
      const itemHtml = `
        <div class="feedback-item fade-in">
          <span class="feedback-badge badge-user">📝 Usability Observation</span>
          <p>${this.escapeHtml(text)}</p>
        </div>
      `;
      log.insertAdjacentHTML('beforeend', itemHtml);
      input.value = '';
    });

    // Bind viewport click hotspots
    const viewport = container.querySelector('#sim-viewport');
    if (viewport) {
      this.bindViewportHotspots(viewport);
    }
  }

  bindViewportHotspots(viewport) {
    viewport.querySelectorAll('.sim-element').forEach(el => {
      el.addEventListener('click', (e) => {
        const target = el.getAttribute('data-target');
        if (target) {
          e.stopPropagation();
          // Create touch feedback ripple
          const rect = el.getBoundingClientRect();
          const ripple = document.createElement('span');
          ripple.className = 'touch-ripple';
          ripple.style.left = `${e.clientX - rect.left}px`;
          ripple.style.top = `${e.clientY - rect.top}px`;
          el.appendChild(ripple);
          setTimeout(() => ripple.remove(), 400);

          if (target === 'back' || el.querySelector('.lofi-appbar-back')) {
            this.navigateBack();
          } else {
            this.navigateToScreen(target);
          }
        }
      });
    });
  }

  startClock() {
    const updateTime = () => {
      const clock = document.getElementById('sim-clock-display');
      if (clock) {
        const now = new Date();
        const hrs = now.getHours();
        const mins = String(now.getMinutes()).padStart(2, '0');
        clock.innerText = `${hrs % 12 || 12}:${mins}`;
      }
    };
    updateTime();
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
