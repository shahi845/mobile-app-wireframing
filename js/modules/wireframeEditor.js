/**
 * Low-Fidelity Mobile Wireframing Studio (Figma / Balsamiq Inspired)
 * Includes multi-screen artboards, drag-and-drop UI component library,
 * real-time resizing, hotspot link configuration, and property inspector.
 */

export class WireframeEditorModule {
  constructor(app) {
    this.app = app;
    this.activeScreenId = null;
    this.selectedElementId = null;
    this.isDragging = false;
    this.isResizing = false;
    this.resizeHandle = null;
    this.dragStart = { x: 0, y: 0 };
    this.elementStart = { x: 0, y: 0, w: 0, h: 0 };
    this.canvasZoom = 1;
    this.sketchyMode = false;
    this.snapToGrid = true;
    this.gridSize = 8;
  }

  render(container, targetScreenId = null) {
    const project = this.app.currentProject;
    const screens = project.wireframes || [];

    if (screens.length === 0) {
      screens.push({
        id: 'screen-' + Date.now(),
        title: 'Screen 1',
        subtitle: 'Initial mobile view',
        elements: []
      });
      project.wireframes = screens;
      this.app.saveCurrentProject();
    }

    if (targetScreenId && screens.some(s => s.id === targetScreenId)) {
      this.activeScreenId = targetScreenId;
    } else if (!this.activeScreenId || !screens.some(s => s.id === this.activeScreenId)) {
      this.activeScreenId = screens[0].id;
    }

    const currentScreen = screens.find(s => s.id === this.activeScreenId) || screens[0];

    container.innerHTML = `
      <div class="workflow-header">
        <div class="header-content">
          <div class="stage-tag"><span class="badge-dot"></span> Phase 4: Low-Fi Wireframing</div>
          <h2>Low-Fidelity Mobile Wireframe Studio</h2>
          <p class="subtitle">Draft structural screen blueprints, define content hierarchies, and wire up interactive prototype hotspots.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-outline" id="btn-toggle-sketchy">
            <i class="icon-brush"></i> Style: <span id="sketchy-mode-label">${this.sketchyMode ? '✏️ Sketchy' : '📐 Clean Lo-Fi'}</span>
          </button>
          <button class="btn btn-outline" id="btn-toggle-grid">
            <i class="icon-grid"></i> Grid: <span id="grid-mode-label">${this.snapToGrid ? 'ON (8px)' : 'OFF'}</span>
          </button>
          <button class="btn btn-success" id="btn-play-prototype"><i class="icon-play"></i> ▶ Run Interactive Prototype</button>
        </div>
      </div>

      <!-- Studio Layout: Left Components, Center Canvas, Right Properties -->
      <div class="wireframe-studio-grid">
        
        <!-- Left: UI Component Library Drawer -->
        <div class="component-library-panel glass-card">
          <div class="panel-header">
            <h3>Lo-Fi Components</h3>
            <span class="panel-badge">Drag & Drop</span>
          </div>

          <div class="component-categories-list">
            <!-- Navigation -->
            <div class="comp-group">
              <div class="comp-group-title">Navigation & Bars</div>
              <div class="comp-draggables-grid">
                <div class="comp-draggable-item" draggable="true" data-type="appbar">
                  <span class="comp-icon">📱</span>
                  <span class="comp-title">Top App Bar</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="appbar-back">
                  <span class="comp-icon">⬅️</span>
                  <span class="comp-title">Back Nav Bar</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="tabbar">
                  <span class="comp-icon">🔘</span>
                  <span class="comp-title">Bottom Tab Bar</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="searchbar">
                  <span class="comp-icon">🔍</span>
                  <span class="comp-title">Search Input</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="filterchips">
                  <span class="comp-icon">🏷</span>
                  <span class="comp-title">Filter Chips</span>
                </div>
              </div>
            </div>

            <!-- Content & Cards -->
            <div class="comp-group">
              <div class="comp-group-title">Content & Containers</div>
              <div class="comp-draggables-grid">
                <div class="comp-draggable-item" draggable="true" data-type="card">
                  <span class="comp-icon">📦</span>
                  <span class="comp-title">Feed / Item Card</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="image-placeholder">
                  <span class="comp-icon">🖼</span>
                  <span class="comp-title">Image Placeholder</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="text-block">
                  <span class="comp-icon">📄</span>
                  <span class="comp-title">Heading + Text</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="info-box">
                  <span class="comp-icon">ℹ️</span>
                  <span class="comp-title">Info Box</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="qr-card">
                  <span class="comp-icon">🏁</span>
                  <span class="comp-title">QR Pass / Voucher</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="summary-card">
                  <span class="comp-icon">📋</span>
                  <span class="comp-title">Checkout Summary</span>
                </div>
              </div>
            </div>

            <!-- Interactive & Controls -->
            <div class="comp-group">
              <div class="comp-group-title">Buttons & Controls</div>
              <div class="comp-draggables-grid">
                <div class="comp-draggable-item" draggable="true" data-type="primary-button">
                  <span class="comp-icon">🟦</span>
                  <span class="comp-title">Primary Button (CTA)</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="secondary-button">
                  <span class="comp-icon">🔲</span>
                  <span class="comp-title">Secondary Button</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="pickup-pill">
                  <span class="comp-icon">🕒</span>
                  <span class="comp-title">Time / Status Pill</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="payment-selector">
                  <span class="comp-icon">💳</span>
                  <span class="comp-title">Payment Select</span>
                </div>
                <div class="comp-draggable-item" draggable="true" data-type="annotation-note">
                  <span class="comp-icon">📌</span>
                  <span class="comp-title">Sticky Annotation</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Center: Mobile Artboard & Screen Strips -->
        <div class="artboard-center-area">
          
          <!-- Screen Tabs Manager -->
          <div class="screen-switcher-strip glass-card">
            <div class="screen-tabs-list" id="screen-tabs-list">
              ${screens.map((s, idx) => `
                <button class="screen-tab-btn ${s.id === this.activeScreenId ? 'active' : ''}" data-id="${s.id}">
                  <span class="tab-screen-num">${idx + 1}</span>
                  <span class="tab-screen-title">${this.escapeHtml(s.title)}</span>
                </button>
              `).join('')}
            </div>
            <div class="screen-tab-actions">
              <button class="btn btn-sm btn-outline" id="btn-add-screen" title="Add new mobile screen">+ Screen</button>
              <button class="btn btn-sm btn-ghost" id="btn-dup-screen" title="Duplicate current screen">Duplicate</button>
              <button class="btn btn-sm btn-ghost text-danger" id="btn-del-screen" title="Delete screen" ${screens.length <= 1 ? 'disabled' : ''}>Delete</button>
            </div>
          </div>

          <!-- Phone Viewport Canvas Container -->
          <div class="phone-canvas-outer" id="phone-canvas-outer">
            <div class="mobile-phone-frame ${this.sketchyMode ? 'sketchy-theme' : 'clean-theme'}" id="mobile-phone-artboard">
              
              <!-- Device Bezel & Hardware Details -->
              <div class="device-notch-island">
                <div class="camera-lens"></div>
              </div>
              <div class="device-status-bar">
                <span class="status-time">9:41</span>
                <span class="status-icons">📶 🛜 🔋</span>
              </div>

              <!-- Inner Screen Droppable Area -->
              <div class="screen-elements-viewport ${this.snapToGrid ? 'has-grid' : ''}" id="screen-viewport">
                ${this.renderScreenElements(currentScreen)}
              </div>

              <!-- Home Indicator Bar -->
              <div class="device-home-bar"></div>
            </div>
          </div>

          <!-- Bottom Artboard Controls -->
          <div class="canvas-zoom-bar">
            <button class="btn btn-sm btn-ghost" id="artboard-zoom-out">-</button>
            <span class="zoom-label" id="artboard-zoom-label">100%</span>
            <button class="btn btn-sm btn-ghost" id="artboard-zoom-in">+</button>
            <span class="canvas-hint-text">💡 Tip: Drag components onto screen, click to select & resize, double-click to edit text & set clickable prototype links.</span>
          </div>
        </div>

        <!-- Right: Element & Screen Property Inspector -->
        <div class="property-inspector-panel glass-card" id="property-inspector">
          ${this.renderPropertyInspector(currentScreen)}
        </div>

      </div>
    `;

    this.bindEvents(container, currentScreen);
  }

  renderScreenElements(screen) {
    const elements = screen.elements || [];
    return elements.map(el => {
      const isSelected = el.id === this.selectedElementId;
      const hotspotBadge = el.hotspotTo ? `<span class="hotspot-badge" title="Links to: ${el.hotspotTo}">⚡️ ${this.getScreenTitle(el.hotspotTo)}</span>` : '';

      return `
        <div class="wireframe-element elem-type-${el.type} ${isSelected ? 'selected' : ''}" 
             id="wf-el-${el.id}" 
             data-id="${el.id}" 
             style="left: ${el.x}px; top: ${el.y}px; width: ${el.width}px; height: ${el.height}px;">
          
          ${hotspotBadge}
          ${this.renderElementInner(el)}

          ${isSelected ? `
            <div class="resize-handle rh-nw" data-handle="nw"></div>
            <div class="resize-handle rh-ne" data-handle="ne"></div>
            <div class="resize-handle rh-sw" data-handle="sw"></div>
            <div class="resize-handle rh-se" data-handle="se"></div>
            <div class="resize-handle rh-e" data-handle="e"></div>
            <div class="resize-handle rh-s" data-handle="s"></div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  renderElementInner(el) {
    switch (el.type) {
      case 'appbar':
        return `
          <div class="lofi-appbar">
            <div class="appbar-brand"><strong>${this.escapeHtml(el.title || 'App Bar')}</strong></div>
            ${el.showLocation ? `<div class="appbar-loc">${this.escapeHtml(el.showLocation)}</div>` : ''}
            ${el.showProfile ? `<div class="appbar-avatar">👤</div>` : ''}
            ${el.showDone ? `<span class="appbar-action">${this.escapeHtml(el.showDone)}</span>` : ''}
          </div>
        `;

      case 'appbar-back':
        return `
          <div class="lofi-appbar-back">
            <span class="back-chevron">‹</span>
            <div class="appbar-title">${this.escapeHtml(el.title || 'Header')}</div>
            <span class="appbar-more">•••</span>
          </div>
        `;

      case 'searchbar':
        return `
          <div class="lofi-searchbar">
            <span class="search-icon">🔍</span>
            <span class="search-ph">${this.escapeHtml(el.placeholder || 'Search...')}</span>
            <span class="search-mic">🎙</span>
          </div>
        `;

      case 'filterchips':
        return `
          <div class="lofi-chips-row">
            ${(el.items || ['Filter 1', 'Filter 2', 'Filter 3']).map((c, i) => `
              <span class="lofi-chip ${i === 0 ? 'active' : ''}">${this.escapeHtml(c)}</span>
            `).join('')}
          </div>
        `;

      case 'card':
        return `
          <div class="lofi-card">
            <div class="lofi-card-img-placeholder">
              <span class="cross-line-1"></span><span class="cross-line-2"></span>
              <span class="img-badge">${this.escapeHtml(el.badge || 'New')}</span>
            </div>
            <div class="lofi-card-content">
              <div class="lofi-card-title">${this.escapeHtml(el.title || 'Card Title')}</div>
              <div class="lofi-card-sub">${this.escapeHtml(el.subtitle || 'Card subtitle description')}</div>
              ${el.time ? `<div class="lofi-card-time">${this.escapeHtml(el.time)}</div>` : ''}
              <div class="lofi-card-bottom">
                <span class="lofi-card-price">${this.escapeHtml(el.price || '$0.00')}</span>
                ${el.origPrice ? `<span class="lofi-card-orig">${this.escapeHtml(el.origPrice)}</span>` : ''}
              </div>
            </div>
          </div>
        `;

      case 'image-placeholder':
        return `
          <div class="lofi-image-box">
            <span class="cross-line-1"></span><span class="cross-line-2"></span>
            <div class="lofi-img-label">🖼 ${this.escapeHtml(el.label || 'Image Placeholder')}</div>
          </div>
        `;

      case 'text-block':
        return `
          <div class="lofi-text-block">
            <h3>${this.escapeHtml(el.heading || 'Heading Title')}</h3>
            <p>${this.escapeHtml(el.subtext || 'Supporting description copy for this section.')}</p>
          </div>
        `;

      case 'info-box':
        return `
          <div class="lofi-info-box">
            <strong>ℹ️ ${this.escapeHtml(el.title || 'Information Note')}</strong>
            <p>${this.escapeHtml(el.content || 'Details and guidelines...')}</p>
          </div>
        `;

      case 'pickup-pill':
        return `
          <div class="lofi-pill-box">
            <span>${this.escapeHtml(el.label || 'Status / Timer Pill')}</span>
          </div>
        `;

      case 'price-summary':
        return `
          <div class="lofi-price-summary">
            <div class="price-val">${this.escapeHtml(el.price || '$0.00')}</div>
            <div class="price-orig">${this.escapeHtml(el.origPrice || '')}</div>
            <div class="price-tag">${this.escapeHtml(el.savings || 'Discount')}</div>
          </div>
        `;

      case 'primary-button':
        return `
          <div class="lofi-primary-btn">
            ${this.escapeHtml(el.label || 'Primary Action')}
          </div>
        `;

      case 'secondary-button':
        return `
          <div class="lofi-secondary-btn">
            ${this.escapeHtml(el.label || 'Secondary Action')}
          </div>
        `;

      case 'summary-card':
        return `
          <div class="lofi-summary-card">
            <div class="sum-row"><strong>${this.escapeHtml(el.item || 'Item Name')}</strong> <span>${this.escapeHtml(el.total || '$0.00')}</span></div>
            <div class="sum-sub">${this.escapeHtml(el.store || 'Store Location')}</div>
          </div>
        `;

      case 'pickup-notice':
        return `
          <div class="lofi-notice-card">
            <strong>${this.escapeHtml(el.heading || 'Notice')}</strong>
            <p>${this.escapeHtml(el.text || 'Important notice description')}</p>
          </div>
        `;

      case 'payment-selector':
        return `
          <div class="lofi-payment-card">
            <div class="pay-title">Select Payment Method</div>
            ${(el.options || ['Apple Pay', 'Credit Card']).map((opt, i) => `
              <div class="pay-option ${i === 0 ? 'selected-pay' : ''}">
                <span class="pay-radio">${i === 0 ? '●' : '○'}</span>
                <span class="pay-label">${this.escapeHtml(opt)}</span>
              </div>
            `).join('')}
          </div>
        `;

      case 'price-breakdown':
        return `
          <div class="lofi-breakdown-card">
            <div class="bd-row"><span>Subtotal</span><span>${this.escapeHtml(el.subtotal || '$0.00')}</span></div>
            <div class="bd-row"><span>Taxes & Fees</span><span>${this.escapeHtml(el.taxes || '$0.00')}</span></div>
            <div class="bd-row bd-total"><span>Total</span><span>${this.escapeHtml(el.total || '$0.00')}</span></div>
          </div>
        `;

      case 'qr-card':
        return `
          <div class="lofi-qr-card">
            <div class="qr-store-name">${this.escapeHtml(el.store || 'Store Name')}</div>
            <div class="qr-mockup-graphic">
              <div class="qr-square"></div>
            </div>
            <div class="qr-order-no">${this.escapeHtml(el.orderNumber || '#EB-12345')}</div>
            <div class="qr-pin-code">${this.escapeHtml(el.pinCode || 'PIN: 1234')}</div>
          </div>
        `;

      case 'directions-button':
        return `
          <div class="lofi-directions-btn">
            ${this.escapeHtml(el.label || '📍 Get Directions')}
          </div>
        `;

      case 'success-banner':
        return `
          <div class="lofi-success-banner">
            <div class="succ-title">${this.escapeHtml(el.title || 'Success!')}</div>
            <div class="succ-sub">${this.escapeHtml(el.timeRemaining || '')}</div>
          </div>
        `;

      case 'tabbar':
        return `
          <div class="lofi-tabbar">
            ${(el.tabs || ['Home', 'Search', 'Profile']).map(tab => `
              <div class="lofi-tab-item ${tab === el.activeTab ? 'active' : ''}">
                <div class="tab-icon">▪</div>
                <div class="tab-text">${this.escapeHtml(tab)}</div>
              </div>
            `).join('')}
          </div>
        `;

      case 'annotation-note':
        return `
          <div class="lofi-annotation-pin">
            <span class="pin-icon">📌</span>
            <div class="pin-text">${this.escapeHtml(el.label || 'UX Annotation: User needs instant feedback here.')}</div>
          </div>
        `;

      default:
        return `<div class="lofi-generic-box">${this.escapeHtml(el.title || el.type)}</div>`;
    }
  }

  renderPropertyInspector(screen) {
    const screens = this.app.currentProject.wireframes || [];
    const element = screen.elements.find(e => e.id === this.selectedElementId);

    return `
      <div class="panel-header">
        <h3>Properties Inspector</h3>
      </div>

      <!-- Screen Metadata Section -->
      <div class="inspector-section">
        <div class="section-title">Screen Settings</div>
        <div class="form-group">
          <label>Screen Title</label>
          <input type="text" id="prop-screen-title" class="form-input form-input-sm" value="${this.escapeHtml(screen.title)}">
        </div>
        <div class="form-group">
          <label>Screen Subtitle</label>
          <input type="text" id="prop-screen-subtitle" class="form-input form-input-sm" value="${this.escapeHtml(screen.subtitle || '')}">
        </div>
      </div>

      ${element ? `
        <!-- Selected Component Properties -->
        <div class="inspector-section">
          <div class="section-title">Selected Element: <span class="badge-tag">${element.type}</span></div>
          
          <div class="form-row-2">
            <div class="form-group">
              <label>X (px)</label>
              <input type="number" id="prop-el-x" class="form-input form-input-sm" value="${element.x}">
            </div>
            <div class="form-group">
              <label>Y (px)</label>
              <input type="number" id="prop-el-y" class="form-input form-input-sm" value="${element.y}">
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-group">
              <label>Width</label>
              <input type="number" id="prop-el-w" class="form-input form-input-sm" value="${element.width}">
            </div>
            <div class="form-group">
              <label>Height</label>
              <input type="number" id="prop-el-h" class="form-input form-input-sm" value="${element.height}">
            </div>
          </div>

          <!-- Hotspot Link Config -->
          <div class="form-group hotspot-config-group">
            <label class="hotspot-label"><i class="icon-link"></i> Interactive Prototype Hotspot</label>
            <select id="prop-el-hotspot" class="form-select form-input-sm">
              <option value="">-- No Transition Link --</option>
              ${screens.map(s => `
                <option value="${s.id}" ${element.hotspotTo === s.id ? 'selected' : ''}>🔗 Navigate to: ${this.escapeHtml(s.title)}</option>
              `).join('')}
            </select>
            <small class="text-muted">Tapping this component in the simulator will navigate to the selected screen.</small>
          </div>

          <!-- Text Edit fields based on element type -->
          <div class="form-group">
            <label>Primary Label / Title</label>
            <input type="text" id="prop-el-title" class="form-input form-input-sm" value="${this.escapeHtml(element.title || element.label || element.heading || '')}">
          </div>

          ${(element.subtitle || element.subtext || element.content || element.placeholder) !== undefined ? `
            <div class="form-group">
              <label>Subtitle / Body Text</label>
              <textarea id="prop-el-sub" class="form-input form-input-sm" rows="2">${this.escapeHtml(element.subtitle || element.subtext || element.content || element.placeholder || '')}</textarea>
            </div>
          ` : ''}

          <div class="inspector-actions">
            <button class="btn btn-sm btn-outline" id="btn-duplicate-el">Duplicate Element</button>
            <button class="btn btn-sm btn-danger-outline" id="btn-delete-el">Delete Element</button>
          </div>
        </div>
      ` : `
        <div class="empty-inspector">
          <p class="text-muted">Select an element on the mobile screen to edit its position, size, copy, and clickable prototype links.</p>
        </div>
      `}
    `;
  }

  bindEvents(container, currentScreen) {
    // Screen switcher buttons
    container.querySelectorAll('.screen-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        this.activeScreenId = id;
        this.selectedElementId = null;
        this.render(container, id);
      });
    });

    // Add Screen
    container.querySelector('#btn-add-screen')?.addEventListener('click', () => {
      const title = prompt('Enter New Screen Name (e.g., Profile, Cart, Filter Modal):') || 'New Screen';
      const newScreen = {
        id: 'screen-' + Date.now(),
        title,
        subtitle: 'Custom wireframe view',
        elements: [
          { id: 'el-' + Date.now(), type: 'appbar-back', x: 20, y: 20, width: 335, height: 44, title, backTo: currentScreen.id }
        ]
      };
      this.app.currentProject.wireframes.push(newScreen);
      this.activeScreenId = newScreen.id;
      this.selectedElementId = null;
      this.app.saveCurrentProject();
      this.render(container, newScreen.id);
    });

    // Duplicate Screen
    container.querySelector('#btn-dup-screen')?.addEventListener('click', () => {
      const dup = JSON.parse(JSON.stringify(currentScreen));
      dup.id = 'screen-' + Date.now();
      dup.title = `${currentScreen.title} (Copy)`;
      dup.elements.forEach(e => e.id = 'el-' + Date.now() + Math.random().toString(36).substring(2, 5));
      this.app.currentProject.wireframes.push(dup);
      this.activeScreenId = dup.id;
      this.app.saveCurrentProject();
      this.render(container, dup.id);
    });

    // Delete Screen
    container.querySelector('#btn-del-screen')?.addEventListener('click', () => {
      if (this.app.currentProject.wireframes.length <= 1) return;
      if (confirm(`Delete screen "${currentScreen.title}"?`)) {
        this.app.currentProject.wireframes = this.app.currentProject.wireframes.filter(s => s.id !== currentScreen.id);
        this.activeScreenId = this.app.currentProject.wireframes[0].id;
        this.selectedElementId = null;
        this.app.saveCurrentProject();
        this.render(container, this.activeScreenId);
      }
    });

    // Run Prototype
    container.querySelector('#btn-play-prototype')?.addEventListener('click', () => {
      this.app.switchTab('prototype', this.activeScreenId);
    });

    // Toggle Sketchy Mode
    container.querySelector('#btn-toggle-sketchy')?.addEventListener('click', () => {
      this.sketchyMode = !this.sketchyMode;
      const artboard = document.getElementById('mobile-phone-artboard');
      if (artboard) {
        artboard.className = `mobile-phone-frame ${this.sketchyMode ? 'sketchy-theme' : 'clean-theme'}`;
      }
      const label = document.getElementById('sketchy-mode-label');
      if (label) label.innerText = this.sketchyMode ? '✏️ Sketchy' : '📐 Clean Lo-Fi';
    });

    // Toggle Grid
    container.querySelector('#btn-toggle-grid')?.addEventListener('click', () => {
      this.snapToGrid = !this.snapToGrid;
      const vp = document.getElementById('screen-viewport');
      if (vp) {
        vp.classList.toggle('has-grid', this.snapToGrid);
      }
      const label = document.getElementById('grid-mode-label');
      if (label) label.innerText = this.snapToGrid ? 'ON (8px)' : 'OFF';
    });

    // Screen title / sub edit
    container.querySelector('#prop-screen-title')?.addEventListener('input', (e) => {
      currentScreen.title = e.target.value;
      this.app.saveCurrentProject();
      const tabTitle = container.querySelector(`.screen-tab-btn[data-id="${currentScreen.id}"] .tab-screen-title`);
      if (tabTitle) tabTitle.innerText = currentScreen.title;
    });
    container.querySelector('#prop-screen-subtitle')?.addEventListener('input', (e) => {
      currentScreen.subtitle = e.target.value;
      this.app.saveCurrentProject();
    });

    // Drag from Component Library into Screen Viewport
    container.querySelectorAll('.comp-draggable-item').forEach(item => {
      item.addEventListener('dragstart', (e) => {
        const type = item.getAttribute('data-type');
        e.dataTransfer.setData('text/plain', type);
      });
    });

    const viewport = container.querySelector('#screen-viewport');
    if (viewport) {
      viewport.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
      });

      viewport.addEventListener('drop', (e) => {
        e.preventDefault();
        const type = e.dataTransfer.getData('text/plain');
        if (!type) return;

        const rect = viewport.getBoundingClientRect();
        let dropX = e.clientX - rect.left;
        let dropY = e.clientY - rect.top;

        if (this.snapToGrid) {
          dropX = Math.round(dropX / this.gridSize) * this.gridSize;
          dropY = Math.round(dropY / this.gridSize) * this.gridSize;
        }

        const newElement = this.createNewElementData(type, dropX, dropY);
        if (!currentScreen.elements) currentScreen.elements = [];
        currentScreen.elements.push(newElement);
        this.selectedElementId = newElement.id;
        this.app.saveCurrentProject();
        this.render(container, this.activeScreenId);
      });
    }

    // Element Selection & Drag/Resize inside canvas
    if (viewport) {
      viewport.addEventListener('mousedown', (e) => {
        const handle = e.target.closest('.resize-handle');
        if (handle) {
          e.stopPropagation();
          this.isResizing = true;
          this.resizeHandle = handle.getAttribute('data-handle');
          const el = currentScreen.elements.find(item => item.id === this.selectedElementId);
          if (el) {
            this.dragStart = { x: e.clientX, y: e.clientY };
            this.elementStart = { x: el.x, y: el.y, w: el.width, h: el.height };
          }
          return;
        }

        const elemEl = e.target.closest('.wireframe-element');
        if (elemEl) {
          const id = elemEl.getAttribute('data-id');
          this.selectedElementId = id;
          this.isDragging = true;
          const el = currentScreen.elements.find(item => item.id === id);
          if (el) {
            this.dragStart = { x: e.clientX, y: e.clientY };
            this.elementStart = { x: el.x, y: el.y, w: el.width, h: el.height };
          }
          this.render(container, this.activeScreenId);
        } else {
          // Clicked background
          this.selectedElementId = null;
          this.render(container, this.activeScreenId);
        }
      });
    }

    window.addEventListener('mousemove', (e) => {
      if (!this.selectedElementId) return;
      const el = currentScreen.elements.find(item => item.id === this.selectedElementId);
      if (!el) return;

      if (this.isDragging) {
        const dx = e.clientX - this.dragStart.x;
        const dy = e.clientY - this.dragStart.y;
        let nx = this.elementStart.x + dx;
        let ny = this.elementStart.y + dy;

        if (this.snapToGrid) {
          nx = Math.round(nx / this.gridSize) * this.gridSize;
          ny = Math.round(ny / this.gridSize) * this.gridSize;
        }

        el.x = Math.max(0, Math.min(375 - el.width, nx));
        el.y = Math.max(0, Math.min(720 - el.height, ny));

        const domEl = document.getElementById(`wf-el-${el.id}`);
        if (domEl) {
          domEl.style.left = `${el.x}px`;
          domEl.style.top = `${el.y}px`;
        }
        this.updateInspectorCoords(el);
      } else if (this.isResizing) {
        const dx = e.clientX - this.dragStart.x;
        const dy = e.clientY - this.dragStart.y;

        if (this.resizeHandle.includes('e')) {
          el.width = Math.max(40, this.elementStart.w + dx);
        }
        if (this.resizeHandle.includes('s')) {
          el.height = Math.max(24, this.elementStart.h + dy);
        }
        if (this.resizeHandle.includes('w')) {
          const nw = Math.max(40, this.elementStart.w - dx);
          el.x = this.elementStart.x + (this.elementStart.w - nw);
          el.width = nw;
        }
        if (this.resizeHandle.includes('n')) {
          const nh = Math.max(24, this.elementStart.h - dy);
          el.y = this.elementStart.y + (this.elementStart.h - nh);
          el.height = nh;
        }

        const domEl = document.getElementById(`wf-el-${el.id}`);
        if (domEl) {
          domEl.style.left = `${el.x}px`;
          domEl.style.top = `${el.y}px`;
          domEl.style.width = `${el.width}px`;
          domEl.style.height = `${el.height}px`;
        }
        this.updateInspectorCoords(el);
      }
    });

    window.addEventListener('mouseup', () => {
      if (this.isDragging || this.isResizing) {
        this.isDragging = false;
        this.isResizing = false;
        this.app.saveCurrentProject();
      }
    });

    // Double click to edit copy
    viewport?.addEventListener('dblclick', (e) => {
      const elemEl = e.target.closest('.wireframe-element');
      if (!elemEl) return;
      const id = elemEl.getAttribute('data-id');
      const el = currentScreen.elements.find(item => item.id === id);
      if (!el) return;

      const newText = prompt('Edit Primary Text / Title:', el.title || el.label || el.heading || '');
      if (newText !== null) {
        if (el.title !== undefined) el.title = newText;
        if (el.label !== undefined) el.label = newText;
        if (el.heading !== undefined) el.heading = newText;
        this.app.saveCurrentProject();
        this.render(container, this.activeScreenId);
      }
    });

    // Property Inspector fields binding
    this.bindInspectorEvents(container, currentScreen);
  }

  bindInspectorEvents(container, currentScreen) {
    const el = currentScreen.elements.find(item => item.id === this.selectedElementId);
    if (!el) return;

    container.querySelector('#prop-el-x')?.addEventListener('input', (e) => {
      el.x = parseInt(e.target.value, 10) || 0;
      this.app.saveCurrentProject();
      this.updateDomElem(el);
    });

    container.querySelector('#prop-el-y')?.addEventListener('input', (e) => {
      el.y = parseInt(e.target.value, 10) || 0;
      this.app.saveCurrentProject();
      this.updateDomElem(el);
    });

    container.querySelector('#prop-el-w')?.addEventListener('input', (e) => {
      el.width = parseInt(e.target.value, 10) || 40;
      this.app.saveCurrentProject();
      this.updateDomElem(el);
    });

    container.querySelector('#prop-el-h')?.addEventListener('input', (e) => {
      el.height = parseInt(e.target.value, 10) || 24;
      this.app.saveCurrentProject();
      this.updateDomElem(el);
    });

    container.querySelector('#prop-el-hotspot')?.addEventListener('change', (e) => {
      el.hotspotTo = e.target.value || null;
      this.app.saveCurrentProject();
      this.render(container, this.activeScreenId);
    });

    container.querySelector('#prop-el-title')?.addEventListener('input', (e) => {
      const val = e.target.value;
      if (el.title !== undefined) el.title = val;
      if (el.label !== undefined) el.label = val;
      if (el.heading !== undefined) el.heading = val;
      this.app.saveCurrentProject();
      this.updateDomElemInner(el);
    });

    container.querySelector('#prop-el-sub')?.addEventListener('input', (e) => {
      const val = e.target.value;
      if (el.subtitle !== undefined) el.subtitle = val;
      if (el.subtext !== undefined) el.subtext = val;
      if (el.content !== undefined) el.content = val;
      if (el.placeholder !== undefined) el.placeholder = val;
      this.app.saveCurrentProject();
      this.updateDomElemInner(el);
    });

    container.querySelector('#btn-duplicate-el')?.addEventListener('click', () => {
      const dup = JSON.parse(JSON.stringify(el));
      dup.id = 'el-' + Date.now();
      dup.y = Math.min(680, dup.y + 20);
      currentScreen.elements.push(dup);
      this.selectedElementId = dup.id;
      this.app.saveCurrentProject();
      this.render(container, this.activeScreenId);
    });

    container.querySelector('#btn-delete-el')?.addEventListener('click', () => {
      currentScreen.elements = currentScreen.elements.filter(item => item.id !== el.id);
      this.selectedElementId = null;
      this.app.saveCurrentProject();
      this.render(container, this.activeScreenId);
    });
  }

  updateInspectorCoords(el) {
    const xInput = document.getElementById('prop-el-x');
    const yInput = document.getElementById('prop-el-y');
    const wInput = document.getElementById('prop-el-w');
    const hInput = document.getElementById('prop-el-h');
    if (xInput) xInput.value = el.x;
    if (yInput) yInput.value = el.y;
    if (wInput) wInput.value = el.width;
    if (hInput) hInput.value = el.height;
  }

  updateDomElem(el) {
    const domEl = document.getElementById(`wf-el-${el.id}`);
    if (domEl) {
      domEl.style.left = `${el.x}px`;
      domEl.style.top = `${el.y}px`;
      domEl.style.width = `${el.width}px`;
      domEl.style.height = `${el.height}px`;
    }
  }

  updateDomElemInner(el) {
    const domEl = document.getElementById(`wf-el-${el.id}`);
    if (domEl) {
      const hotspotBadge = el.hotspotTo ? `<span class="hotspot-badge" title="Links to: ${el.hotspotTo}">⚡️ ${this.getScreenTitle(el.hotspotTo)}</span>` : '';
      domEl.innerHTML = `
        ${hotspotBadge}
        ${this.renderElementInner(el)}
        <div class="resize-handle rh-nw" data-handle="nw"></div>
        <div class="resize-handle rh-ne" data-handle="ne"></div>
        <div class="resize-handle rh-sw" data-handle="sw"></div>
        <div class="resize-handle rh-se" data-handle="se"></div>
        <div class="resize-handle rh-e" data-handle="e"></div>
        <div class="resize-handle rh-s" data-handle="s"></div>
      `;
    }
  }

  createNewElementData(type, x, y) {
    const id = 'el-' + Date.now();
    const defaults = {
      appbar: { width: 335, height: 44, title: 'Screen Title', showProfile: true },
      'appbar-back': { width: 335, height: 44, title: 'Detail Title', backTo: 'screen-1' },
      searchbar: { width: 335, height: 40, placeholder: 'Search...' },
      filterchips: { width: 335, height: 32, items: ['All', 'Popular', 'Nearby', 'Recent'] },
      card: { width: 335, height: 160, title: 'Item Title', subtitle: 'Detailed item description goes here', price: '$9.99', badge: 'Featured' },
      'image-placeholder': { width: 335, height: 160, label: 'Hero Image Placeholder' },
      'text-block': { width: 335, height: 64, heading: 'Section Heading', subtext: 'Descriptive secondary body copy.' },
      'info-box': { width: 335, height: 80, title: 'Important Info', content: 'Guidelines and contextual tips for the user.' },
      'qr-card': { width: 335, height: 220, store: 'Store Name', orderNumber: '#EB-9012', pinCode: 'PIN: 5541' },
      'summary-card': { width: 335, height: 90, item: '1x Selected Item', store: 'Location', total: '$14.50' },
      'pickup-pill': { width: 335, height: 44, label: '🕒 Time Window: 2:00 PM - 4:00 PM' },
      'primary-button': { width: 335, height: 48, label: 'Primary Action →' },
      'secondary-button': { width: 335, height: 44, label: 'Secondary Action' },
      'payment-selector': { width: 335, height: 120, options: ['Apple Pay', 'Credit Card', 'Account Credits'] },
      tabbar: { width: 335, height: 56, activeTab: 'Home', tabs: ['Home', 'Search', 'Orders', 'Profile'] },
      'annotation-note': { width: 240, height: 60, label: '💡 UX Note: Emphasize primary button hierarchy here.' }
    };

    const template = defaults[type] || { width: 200, height: 60, title: type };
    return {
      id,
      type,
      x: Math.max(20, Math.min(375 - template.width, x)),
      y: Math.max(20, Math.min(720 - template.height, y)),
      ...template
    };
  }

  getScreenTitle(screenId) {
    const screen = (this.app.currentProject.wireframes || []).find(s => s.id === screenId);
    return screen ? screen.title : screenId;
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
