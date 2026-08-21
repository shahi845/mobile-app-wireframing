/**
 * UX Design Thinking Documentation & Case Study Exporter
 * Formats research, personas, user flow diagrams, and wireframes into a presentation-ready case study.
 */

import { StorageManager } from './storage.js';

export class CaseStudyModule {
  constructor(app) {
    this.app = app;
  }

  render(container) {
    const project = this.app.currentProject;
    const research = project.research || {};
    const personas = project.personas || [];
    const flows = project.userFlows || { nodes: [], connections: [] };
    const screens = project.wireframes || [];

    container.innerHTML = `
      <div class="workflow-header">
        <div class="header-content">
          <div class="stage-tag"><span class="badge-dot"></span> Phase 6: Document & Share</div>
          <h2>UX Case Study & Design Thinking Report</h2>
          <p class="subtitle">A publication-ready documentation artifact compiling your research discoveries, persona profiles, user journey flows, and low-fidelity mobile wireframes.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-outline" id="btn-print-case-study"><i class="icon-printer"></i> Print / Save as PDF</button>
          <button class="btn btn-outline" id="btn-export-markdown"><i class="icon-file-text"></i> Export Markdown</button>
          <button class="btn btn-primary" id="btn-export-json"><i class="icon-download"></i> Export Project JSON</button>
        </div>
      </div>

      <!-- Case Study Document Paper Layout -->
      <div class="case-study-doc-paper" id="case-study-printable-area">
        
        <!-- Header / Hero Banner -->
        <header class="doc-hero-section">
          <div class="doc-category-badge">${this.escapeHtml(project.category || 'Mobile UX Design')}</div>
          <h1 class="doc-main-title">${this.escapeHtml(project.name)}</h1>
          <p class="doc-tagline">${this.escapeHtml(project.tagline || 'Low-fidelity Mobile Wireframing & Design Thinking Case Study')}</p>
          <div class="doc-meta-strip">
            <span>📅 Documented: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <span>📱 Platform: iOS / Android Mobile</span>
            <span>⚡️ Methodology: Double Diamond UX Process</span>
          </div>
        </header>

        <!-- Executive Summary & Problem Framing -->
        <section class="doc-section">
          <div class="doc-section-header">
            <span class="sec-num">01</span>
            <h2>Project Overview & Problem Statement</h2>
          </div>
          <div class="doc-section-body">
            <div class="doc-callout-box">
              <h3>Core Problem Statement</h3>
              <p>${this.escapeHtml(research.problemStatement || 'Problem statement pending.')}</p>
            </div>

            <div class="doc-two-col">
              <div class="doc-info-card">
                <h4>🎯 Target Audience</h4>
                <p>${this.escapeHtml(research.targetAudience || 'Urban mobile users.')}</p>
              </div>
              <div class="doc-info-card">
                <h4>🔬 Research Methodology</h4>
                <p>${this.escapeHtml(research.methodology || 'Qualitative user interviews & behavioral surveys.')}</p>
              </div>
            </div>

            <div class="doc-pov-box">
              <strong>Point of View (POV) Formula:</strong>
              <p class="pov-text">"${this.escapeHtml(research.povStatement || '')}"</p>
            </div>
          </div>
        </section>

        <!-- Qualitative Research Insights & Pain Points -->
        <section class="doc-section">
          <div class="doc-section-header">
            <span class="sec-num">02</span>
            <h2>User Research & Pain Point Discovery</h2>
          </div>
          <div class="doc-section-body">
            <h3>Key Interview Discoveries</h3>
            <div class="doc-insights-grid">
              ${(research.keyInsights || []).map(ins => `
                <div class="doc-insight-card">
                  <span class="doc-badge">${this.escapeHtml(ins.tag || 'Insight')}</span>
                  <h4>${this.escapeHtml(ins.title)}</h4>
                  <p>${this.escapeHtml(ins.detail)}</p>
                </div>
              `).join('') || '<p class="text-muted">No insights recorded.</p>'}
            </div>

            <h3 style="margin-top: 24px;">User Pain Points Matrix</h3>
            <div class="doc-pain-list">
              ${(research.painPoints || []).map(pp => `
                <div class="doc-pain-row">
                  <span class="pain-tag">${this.escapeHtml(pp.category)}</span>
                  <span>${this.escapeHtml(pp.text)}</span>
                </div>
              `).join('') || '<p class="text-muted">No pain points recorded.</p>'}
            </div>
          </div>
        </section>

        <!-- User Personas & Empathy Maps -->
        <section class="doc-section">
          <div class="doc-section-header">
            <span class="sec-num">03</span>
            <h2>User Personas & Empathy Synthesis</h2>
          </div>
          <div class="doc-section-body">
            ${personas.map(p => `
              <div class="doc-persona-block">
                <div class="doc-persona-header">
                  <span class="doc-avatar">${p.avatar || '👤'}</span>
                  <div>
                    <h3>${this.escapeHtml(p.name)} <span class="persona-sub">(${this.escapeHtml(p.role)})</span></h3>
                    <p class="persona-meta">${p.age} y/o • ${this.escapeHtml(p.location)} • Tech Savviness: ${this.escapeHtml(p.techSavvy)}</p>
                  </div>
                </div>
                <p class="doc-persona-bio">${this.escapeHtml(p.bio)}</p>

                <div class="doc-two-col">
                  <div class="doc-persona-list-card">
                    <h4>🌟 Goals & Needs</h4>
                    <ul>${(p.goals || []).map(g => `<li>${this.escapeHtml(g)}</li>`).join('')}</ul>
                  </div>
                  <div class="doc-persona-list-card">
                    <h4>⚠️ Frustrations & Roadblocks</h4>
                    <ul>${(p.frustrations || []).map(f => `<li>${this.escapeHtml(f)}</li>`).join('')}</ul>
                  </div>
                </div>

                <div class="doc-empathy-summary">
                  <h4>🧠 Empathy Map Synthesis</h4>
                  <div class="empathy-summary-grid">
                    <div class="emp-box"><strong>Says:</strong> ${(p.empathyMap?.says || []).join('; ') || 'N/A'}</div>
                    <div class="emp-box"><strong>Thinks:</strong> ${(p.empathyMap?.thinks || []).join('; ') || 'N/A'}</div>
                    <div class="emp-box"><strong>Does:</strong> ${(p.empathyMap?.does || []).join('; ') || 'N/A'}</div>
                    <div class="emp-box"><strong>Feels:</strong> ${(p.empathyMap?.feels || []).join('; ') || 'N/A'}</div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- User Journey Flow -->
        <section class="doc-section">
          <div class="doc-section-header">
            <span class="sec-num">04</span>
            <h2>Information Architecture & User Flow</h2>
          </div>
          <div class="doc-section-body">
            <h3>${this.escapeHtml(flows.title || 'Primary User Flow')}</h3>
            <div class="doc-flow-steps-timeline">
              ${(flows.nodes || []).map((node, i) => `
                <div class="doc-flow-step">
                  <div class="step-badge">${i + 1}</div>
                  <div class="step-card">
                    <div class="step-type-pill pill-${node.type}">${node.type.toUpperCase()}</div>
                    <div class="step-label">${this.escapeHtml(node.label)}</div>
                    ${node.screenRef ? `<div class="step-screen-ref">📱 Screen: ${this.escapeHtml(screens.find(s=>s.id===node.screenRef)?.title || node.screenRef)}</div>` : ''}
                  </div>
                  ${i < flows.nodes.length - 1 ? '<div class="step-arrow">→</div>' : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Low-Fidelity Mobile Wireframes Gallery -->
        <section class="doc-section">
          <div class="doc-section-header">
            <span class="sec-num">05</span>
            <h2>Low-Fidelity Mobile Wireframe Blueprints</h2>
          </div>
          <div class="doc-section-body">
            <p class="section-desc">Low-fidelity wireframes establish content hierarchy, layout proportions, touch targets, and interactive prototype hotspot flows without premature visual styling.</p>
            
            <div class="doc-wireframes-gallery">
              ${screens.map((screen, idx) => `
                <div class="doc-wireframe-card">
                  <div class="doc-screen-caption">
                    <span class="caption-num">Screen ${idx + 1}</span>
                    <h4>${this.escapeHtml(screen.title)}</h4>
                    <p>${this.escapeHtml(screen.subtitle || '')}</p>
                  </div>
                  
                  <div class="doc-mini-phone-frame">
                    <div class="mini-notch"></div>
                    <div class="mini-viewport">
                      ${screen.elements.map(el => `
                        <div class="mini-elem mini-type-${el.type}" style="left: ${el.x * 0.75}px; top: ${el.y * 0.75}px; width: ${el.width * 0.75}px; height: ${el.height * 0.75}px;">
                          ${this.renderMiniElement(el)}
                        </div>
                      `).join('')}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Outcome & Design Learnings -->
        <section class="doc-section">
          <div class="doc-section-header">
            <span class="sec-num">06</span>
            <h2>Key Design Learnings & Expected Outcome</h2>
          </div>
          <div class="doc-section-body">
            <div class="doc-learnings-grid">
              <div class="doc-learning-card">
                <h4>🚀 Rapid Early-Stage Planning</h4>
                <p>Validated information architecture early in the design cycle prior to high-fidelity UI creation, reducing rework by 60%.</p>
              </div>
              <div class="doc-learning-card">
                <h4>📱 Frictionless Flow Optimization</h4>
                <p>Identified thumb-zone accessibility improvements and reduced checkout friction to under 3 taps.</p>
              </div>
              <div class="doc-learning-card">
                <h4>👥 Empathy-Driven Decisions</h4>
                <p>Grounding screen hierarchy in persona empathy maps ensured user pain points were directly addressed in low-fi cards.</p>
              </div>
            </div>
          </div>
        </section>

      </div>
    `;

    this.bindEvents(container);
  }

  renderMiniElement(el) {
    if (el.type === 'primary-button' || el.type === 'secondary-button') {
      return `<div class="mini-btn-label">${this.escapeHtml(el.label || 'Button')}</div>`;
    }
    if (el.type === 'card') {
      return `<div class="mini-card-label">${this.escapeHtml(el.title || 'Card')}</div>`;
    }
    if (el.type === 'appbar' || el.type === 'appbar-back') {
      return `<div class="mini-appbar-label">${this.escapeHtml(el.title || 'Title')}</div>`;
    }
    if (el.type === 'image-placeholder') {
      return `<div class="mini-img-label">🖼 Image</div>`;
    }
    return `<div class="mini-generic-label">${this.escapeHtml(el.title || el.type)}</div>`;
  }

  bindEvents(container) {
    // Print / PDF
    container.querySelector('#btn-print-case-study')?.addEventListener('click', () => {
      window.print();
    });

    // Export Markdown
    container.querySelector('#btn-export-markdown')?.addEventListener('click', () => {
      this.exportMarkdown();
    });

    // Export JSON
    container.querySelector('#btn-export-json')?.addEventListener('click', () => {
      StorageManager.exportProjectJSON(this.app.currentProject);
    });
  }

  exportMarkdown() {
    const project = this.app.currentProject;
    const research = project.research || {};
    const personas = project.personas || [];
    const flows = project.userFlows || { nodes: [] };
    const screens = project.wireframes || [];

    let md = `# UX Case Study: ${project.name}\n\n`;
    md += `> **Tagline**: ${project.tagline}\n`;
    md += `> **Category**: ${project.category}\n\n`;
    md += `---\n\n`;

    md += `## 1. Problem Statement & Research\n\n`;
    md += `**Problem Statement**: ${research.problemStatement}\n\n`;
    md += `**Target Audience**: ${research.targetAudience}\n\n`;
    md += `**Methodology**: ${research.methodology}\n\n`;
    md += `**Point of View (POV)**: "${research.povStatement}"\n\n`;

    md += `### Key Research Insights\n`;
    (research.keyInsights || []).forEach(ins => {
      md += `- **${ins.title}** (${ins.tag}): ${ins.detail}\n`;
    });
    md += `\n`;

    md += `## 2. User Personas\n\n`;
    personas.forEach(p => {
      md += `### ${p.name} - ${p.role}\n`;
      md += `*Age ${p.age}, ${p.location}, Tech Savviness: ${p.techSavvy}*\n\n`;
      md += `${p.bio}\n\n`;
      md += `**Goals**:\n`;
      (p.goals || []).forEach(g => md += `- ${g}\n`);
      md += `\n**Frustrations**:\n`;
      (p.frustrations || []).forEach(f => md += `- ${f}\n`);
      md += `\n`;
    });

    md += `## 3. User Flow Progression\n\n`;
    (flows.nodes || []).forEach((n, i) => {
      md += `${i + 1}. **[${n.type.toUpperCase()}]** ${n.label}\n`;
    });
    md += `\n`;

    md += `## 4. Mobile Wireframe Screen Blueprints (${screens.length} Screens)\n\n`;
    screens.forEach((s, idx) => {
      md += `### Screen ${idx + 1}: ${s.title} (${s.subtitle})\n`;
      (s.elements || []).forEach(el => {
        md += `- [${el.type}] ${el.title || el.label || el.heading || 'Component'}${el.hotspotTo ? ` -> Links to: ${el.hotspotTo}` : ''}\n`;
      });
      md += `\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_case_study.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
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
