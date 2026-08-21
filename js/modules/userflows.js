/**
 * Interactive User Flow & Architecture Diagram Module
 * Node-based flowchart canvas with live screen references and arrow connections.
 */

export class UserFlowsModule {
  constructor(app) {
    this.app = app;
    this.selectedNodeId = null;
    this.isDragging = false;
    this.draggedNode = null;
    this.dragOffset = { x: 0, y: 0 };
    this.zoom = 1;
    this.connectingFromId = null;
  }

  render(container) {
    const project = this.app.currentProject;
    const flows = project.userFlows || { title: 'Primary User Flow', nodes: [], connections: [] };

    container.innerHTML = `
      <div class="workflow-header">
        <div class="header-content">
          <div class="stage-tag"><span class="badge-dot"></span> Phase 3: Ideate & Architecture</div>
          <h2>User Flow Diagrams & Screen Progression</h2>
          <p class="subtitle">Map step-by-step user pathways, branching decisions, and screen transitions from entry point to goal accomplishment.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-outline" id="btn-add-start-node"><i class="icon-play"></i> + Start Node</button>
          <button class="btn btn-outline" id="btn-add-action-node"><i class="icon-square"></i> + Action</button>
          <button class="btn btn-outline" id="btn-add-decision-node"><i class="icon-diamond"></i> + Decision</button>
          <button class="btn btn-outline" id="btn-add-screen-node"><i class="icon-smartphone"></i> + Screen Node</button>
          <button class="btn btn-outline" id="btn-add-end-node"><i class="icon-flag"></i> + End Goal</button>
          <button class="btn btn-primary" id="btn-next-wireframes">Next: Wireframe Studio →</button>
        </div>
      </div>

      <!-- Flow Canvas Wrapper -->
      <div class="flow-editor-wrapper">
        <!-- Canvas Control Toolbar -->
        <div class="flow-toolbar glass-card">
          <div class="flow-title-input-wrap">
            <label>Flow Title:</label>
            <input type="text" id="flow-title-input" class="flow-title-input" value="${this.escapeHtml(flows.title || 'User Journey Flow')}">
          </div>
          <div class="flow-tools-group">
            <button class="btn btn-sm btn-ghost" id="flow-zoom-in" title="Zoom In">🔍 +</button>
            <button class="btn btn-sm btn-ghost" id="flow-zoom-reset" title="Reset Zoom">100%</button>
            <button class="btn btn-sm btn-ghost" id="flow-zoom-out" title="Zoom Out">🔍 -</button>
            <button class="btn btn-sm btn-outline" id="flow-connect-tool" title="Connect two nodes"><i class="icon-link"></i> Link Nodes</button>
            <button class="btn btn-sm btn-danger-outline" id="flow-delete-node" title="Delete selected node" disabled>Delete</button>
          </div>
        </div>

        <!-- Interactive Diagram Board -->
        <div class="flow-board-container" id="flow-board-container">
          <div class="flow-canvas" id="flow-canvas" style="transform: scale(${this.zoom}); transform-origin: 0 0;">
            <!-- SVG Line Connections Layer -->
            <svg class="flow-svg-layer" id="flow-svg-layer" width="2400" height="1200"></svg>

            <!-- HTML Nodes Layer -->
            <div class="flow-nodes-layer" id="flow-nodes-layer">
              ${this.renderNodesHtml(flows.nodes || [])}
            </div>
          </div>
        </div>

        <!-- Legend / Key Bar -->
        <div class="flow-legend-bar">
          <div class="legend-item"><span class="legend-pill pill-start"></span> Entry Point / Trigger</div>
          <div class="legend-item"><span class="legend-pill pill-action"></span> User Action / Input</div>
          <div class="legend-item"><span class="legend-pill pill-screen"></span> Mobile Wireframe Screen</div>
          <div class="legend-item"><span class="legend-pill pill-decision"></span> Branching Decision</div>
          <div class="legend-item"><span class="legend-pill pill-end"></span> Target Goal / End State</div>
        </div>
      </div>
    `;

    this.bindEvents(container);
    this.renderConnectionsSvg();
  }

  renderNodesHtml(nodes) {
    const screens = this.app.currentProject.wireframes || [];

    return nodes.map(node => {
      let typeClass = `node-${node.type}`;
      let icon = '⚡️';
      if (node.type === 'start') icon = '🟢 Start';
      else if (node.type === 'action') icon = '👆 Action';
      else if (node.type === 'decision') icon = '❓ Decision';
      else if (node.type === 'screen') icon = '📱 Screen';
      else if (node.type === 'end') icon = '🏁 Goal';

      const screenRefTitle = node.screenRef ? (screens.find(s => s.id === node.screenRef)?.title || node.screenRef) : '';

      return `
        <div class="flow-node ${typeClass} ${this.selectedNodeId === node.id ? 'selected' : ''}" 
             id="node-${node.id}" 
             data-id="${node.id}" 
             style="left: ${node.x}px; top: ${node.y}px;">
          <div class="node-badge">${icon}</div>
          <div class="node-label">${this.escapeHtml(node.label)}</div>
          ${node.screenRef ? `<div class="node-screen-tag" data-screen="${node.screenRef}">🔗 ${this.escapeHtml(screenRefTitle)}</div>` : ''}
          <div class="node-connect-handle" title="Drag or click to link" data-id="${node.id}"></div>
        </div>
      `;
    }).join('');
  }

  renderConnectionsSvg() {
    const svg = document.getElementById('flow-svg-layer');
    if (!svg) return;

    const flows = this.app.currentProject.userFlows || { nodes: [], connections: [] };
    const nodesMap = {};
    (flows.nodes || []).forEach(n => nodesMap[n.id] = n);

    let html = `
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#6366f1" />
        </marker>
        <marker id="arrowhead-active" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#ec4899" />
        </marker>
      </defs>
    `;

    (flows.connections || []).forEach((conn, idx) => {
      const fromNode = nodesMap[conn.from];
      const toNode = nodesMap[conn.to];
      if (!fromNode || !toNode) return;

      const fromX = fromNode.x + 140; // approx width center / right
      const fromY = fromNode.y + 40;  // approx height center
      const toX = toNode.x;
      const toY = toNode.y + 40;

      // Calculate smooth bezier control points
      const dx = Math.max(40, Math.abs(toX - fromX) / 2);
      const pathD = `M ${fromX} ${fromY} C ${fromX + dx} ${fromY}, ${toX - dx} ${toY}, ${toX} ${toY}`;

      const midX = (fromX + toX) / 2;
      const midY = (fromY + toY) / 2;

      html += `
        <g class="flow-connection-group" data-index="${idx}">
          <path d="${pathD}" class="flow-line" marker-end="url(#arrowhead)"/>
          ${conn.label ? `
            <rect x="${midX - 35}" y="${midY - 12}" width="70" height="24" rx="12" class="flow-line-tag-bg" />
            <text x="${midX}" y="${midY + 4}" class="flow-line-text">${this.escapeHtml(conn.label)}</text>
          ` : ''}
        </g>
      `;
    });

    svg.innerHTML = html;
  }

  bindEvents(container) {
    const flows = this.app.currentProject.userFlows;

    // Title edit
    const titleInput = container.querySelector('#flow-title-input');
    if (titleInput) {
      titleInput.addEventListener('input', () => {
        flows.title = titleInput.value;
        this.app.saveCurrentProject();
      });
    }

    // Zoom buttons
    container.querySelector('#flow-zoom-in')?.addEventListener('click', () => {
      this.zoom = Math.min(2.0, this.zoom + 0.15);
      this.updateZoom();
    });
    container.querySelector('#flow-zoom-out')?.addEventListener('click', () => {
      this.zoom = Math.max(0.5, this.zoom - 0.15);
      this.updateZoom();
    });
    container.querySelector('#flow-zoom-reset')?.addEventListener('click', () => {
      this.zoom = 1;
      this.updateZoom();
    });

    // Add node buttons
    container.querySelector('#btn-add-start-node')?.addEventListener('click', () => this.addNode('start', 'User Opens App'));
    container.querySelector('#btn-add-action-node')?.addEventListener('click', () => this.addNode('action', 'User Performs Action'));
    container.querySelector('#btn-add-decision-node')?.addEventListener('click', () => this.addNode('decision', 'Condition Met?'));
    container.querySelector('#btn-add-screen-node')?.addEventListener('click', () => this.addNode('screen', 'View Screen'));
    container.querySelector('#btn-add-end-node')?.addEventListener('click', () => this.addNode('end', 'Success Goal'));

    // Link nodes tool
    container.querySelector('#flow-connect-tool')?.addEventListener('click', () => {
      if (!this.selectedNodeId) {
        alert('Please click to select the source node first, then click "Link Nodes".');
        return;
      }
      const targetId = prompt('Enter target node ID or choose target: (You can also select another node directly)');
      const label = prompt('Enter connector label (e.g. Tap Next, Yes, Success):') || '';
      
      const nodes = flows.nodes || [];
      const nodeOptions = nodes.filter(n => n.id !== this.selectedNodeId);
      if (nodeOptions.length === 0) return;

      const toNode = nodeOptions.find(n => n.id === targetId || n.label.toLowerCase().includes((targetId||'').toLowerCase())) || nodeOptions[0];
      
      if (!flows.connections) flows.connections = [];
      flows.connections.push({
        from: this.selectedNodeId,
        to: toNode.id,
        label: label || 'Next'
      });
      this.app.saveCurrentProject();
      this.renderConnectionsSvg();
    });

    // Delete node
    const delBtn = container.querySelector('#flow-delete-node');
    delBtn?.addEventListener('click', () => {
      if (!this.selectedNodeId) return;
      flows.nodes = flows.nodes.filter(n => n.id !== this.selectedNodeId);
      flows.connections = (flows.connections || []).filter(c => c.from !== this.selectedNodeId && c.to !== this.selectedNodeId);
      this.selectedNodeId = null;
      this.app.saveCurrentProject();
      this.render(container);
    });

    // Handle node clicking & dragging
    const nodesLayer = container.querySelector('#flow-nodes-layer');
    nodesLayer?.addEventListener('mousedown', (e) => {
      const nodeEl = e.target.closest('.flow-node');
      if (!nodeEl) {
        this.selectedNodeId = null;
        this.updateSelection();
        return;
      }

      const id = nodeEl.getAttribute('data-id');
      this.selectedNodeId = id;
      this.updateSelection();

      // Double click or screen tag click opens screen
      if (e.target.classList.contains('node-screen-tag')) {
        const screenId = e.target.getAttribute('data-screen');
        this.app.switchTab('wireframes', screenId);
        return;
      }

      this.isDragging = true;
      const nodeObj = flows.nodes.find(n => n.id === id);
      this.draggedNode = nodeObj;
      this.dragOffset = {
        x: (e.clientX / this.zoom) - nodeObj.x,
        y: (e.clientY / this.zoom) - nodeObj.y
      };
    });

    // Node double click to edit label or screen link
    nodesLayer?.addEventListener('dblclick', (e) => {
      const nodeEl = e.target.closest('.flow-node');
      if (!nodeEl) return;
      const id = nodeEl.getAttribute('data-id');
      const nodeObj = flows.nodes.find(n => n.id === id);
      if (!nodeObj) return;

      const newLabel = prompt('Edit Node Label:', nodeObj.label);
      if (newLabel !== null && newLabel.trim()) {
        nodeObj.label = newLabel.trim();
      }

      if (nodeObj.type === 'screen' || prompt('Link this node to a Wireframe Screen? (y/n)')?.toLowerCase().startsWith('y')) {
        const screens = this.app.currentProject.wireframes || [];
        const screenList = screens.map((s, idx) => `${idx + 1}. ${s.title} (${s.id})`).join('\n');
        const chosen = prompt(`Select Wireframe Screen ID to link:\n${screenList}`, nodeObj.screenRef || (screens[0]?.id || ''));
        if (chosen) {
          const matched = screens.find(s => s.id === chosen || s.title.toLowerCase().includes(chosen.toLowerCase()));
          nodeObj.screenRef = matched ? matched.id : chosen;
        }
      }

      this.app.saveCurrentProject();
      this.render(container);
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging || !this.draggedNode) return;
      this.draggedNode.x = Math.max(10, Math.round((e.clientX / this.zoom) - this.dragOffset.x));
      this.draggedNode.y = Math.max(10, Math.round((e.clientY / this.zoom) - this.dragOffset.y));

      const el = document.getElementById(`node-${this.draggedNode.id}`);
      if (el) {
        el.style.left = `${this.draggedNode.x}px`;
        el.style.top = `${this.draggedNode.y}px`;
      }
      this.renderConnectionsSvg();
    });

    window.addEventListener('mouseup', () => {
      if (this.isDragging) {
        this.isDragging = false;
        this.draggedNode = null;
        this.app.saveCurrentProject();
      }
    });

    // Next button
    container.querySelector('#btn-next-wireframes')?.addEventListener('click', () => {
      this.app.switchTab('wireframes');
    });
  }

  addNode(type, defaultLabel) {
    const flows = this.app.currentProject.userFlows;
    if (!flows.nodes) flows.nodes = [];

    const label = prompt(`Enter label for new ${type.toUpperCase()} node:`, defaultLabel) || defaultLabel;
    const lastNode = flows.nodes[flows.nodes.length - 1];
    const x = lastNode ? lastNode.x + 220 : 60;
    const y = lastNode ? lastNode.y : 140;

    const newNode = {
      id: 'node-' + Date.now(),
      type,
      label,
      x,
      y
    };

    flows.nodes.push(newNode);
    if (lastNode) {
      if (!flows.connections) flows.connections = [];
      flows.connections.push({
        from: lastNode.id,
        to: newNode.id,
        label: ''
      });
    }

    this.selectedNodeId = newNode.id;
    this.app.saveCurrentProject();
    const container = document.getElementById('main-content');
    if (container) this.render(container);
  }

  updateSelection() {
    document.querySelectorAll('.flow-node').forEach(el => {
      const id = el.getAttribute('data-id');
      if (id === this.selectedNodeId) {
        el.classList.add('selected');
      } else {
        el.classList.remove('selected');
      }
    });

    const delBtn = document.getElementById('flow-delete-node');
    if (delBtn) {
      delBtn.disabled = !this.selectedNodeId;
    }
  }

  updateZoom() {
    const canvas = document.getElementById('flow-canvas');
    if (canvas) {
      canvas.style.transform = `scale(${this.zoom})`;
    }
    const resetBtn = document.getElementById('flow-zoom-reset');
    if (resetBtn) {
      resetBtn.innerText = `${Math.round(this.zoom * 100)}%`;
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
