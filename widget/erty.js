/**
 * ERTY - Embeddable Feedback Widget
 * Usage: <script src="https://your-server.com/widget/erty.js" data-key="erty_xxx"></script>
 */
(function () {
  'use strict';

  // ── Configuration ───────────────────────────────────────────────
  const script = document.currentScript;
  const API_KEY = script?.getAttribute('data-key') || '';
  const SERVER = script?.getAttribute('data-server') || script?.src.replace(/\/widget\/erty\.js.*$/, '');
  const POSITION = script?.getAttribute('data-position') || 'bottom-right';
  const COLOR = script?.getAttribute('data-color') || '#6C5CE7';
  const LANG = script?.getAttribute('data-lang') || 'en';

  const i18n = {
    en: {
      title: 'Send Feedback',
      placeholder: 'Tell us what you think...',
      emailPlaceholder: 'Email (optional)',
      feedback: 'Feedback',
      bug: 'Bug Report',
      feature: 'Feature Request',
      submit: 'Send',
      thanks: 'Thank you for your feedback!',
      error: 'Something went wrong. Please try again.',
      close: 'Close'
    },
    es: {
      title: 'Enviar Comentario',
      placeholder: 'Cuéntanos qué piensas...',
      emailPlaceholder: 'Email (opcional)',
      feedback: 'Comentario',
      bug: 'Reporte de Error',
      feature: 'Solicitud',
      submit: 'Enviar',
      thanks: '¡Gracias por tu comentario!',
      error: 'Algo salió mal. Intenta de nuevo.',
      close: 'Cerrar'
    }
  };

  const t = i18n[LANG] || i18n.en;

  // ── Styles ──────────────────────────────────────────────────────
  const styles = `
    #erty-widget * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }

    #erty-trigger {
      position: fixed;
      ${POSITION.includes('bottom') ? 'bottom: 24px;' : 'top: 24px;'}
      ${POSITION.includes('right') ? 'right: 24px;' : 'left: 24px;'}
      width: 56px; height: 56px;
      border-radius: 50%;
      background: ${COLOR};
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 16px rgba(0,0,0,0.2);
      display: flex; align-items: center; justify-content: center;
      transition: transform 0.2s, box-shadow 0.2s;
      z-index: 999998;
    }
    #erty-trigger:hover { transform: scale(1.1); box-shadow: 0 6px 24px rgba(0,0,0,0.3); }
    #erty-trigger svg { width: 24px; height: 24px; fill: white; }

    #erty-panel {
      position: fixed;
      ${POSITION.includes('bottom') ? 'bottom: 92px;' : 'top: 92px;'}
      ${POSITION.includes('right') ? 'right: 24px;' : 'left: 24px;'}
      width: 380px;
      max-height: 480px;
      background: #fff;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.15);
      z-index: 999999;
      overflow: hidden;
      display: none;
      animation: erty-slide-in 0.25s ease-out;
    }
    @keyframes erty-slide-in {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }

    #erty-panel.erty-open { display: block; }

    .erty-header {
      background: ${COLOR};
      color: white;
      padding: 18px 20px;
      font-size: 16px;
      font-weight: 600;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .erty-close {
      background: none; border: none; color: white;
      font-size: 20px; cursor: pointer; padding: 0 4px;
      opacity: 0.8;
    }
    .erty-close:hover { opacity: 1; }

    .erty-body { padding: 20px; }

    .erty-types {
      display: flex; gap: 8px; margin-bottom: 16px;
    }
    .erty-type-btn {
      flex: 1;
      padding: 10px 6px;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      background: white;
      cursor: pointer;
      text-align: center;
      font-size: 12px;
      font-weight: 500;
      color: #555;
      transition: all 0.15s;
    }
    .erty-type-btn:hover { border-color: ${COLOR}; color: ${COLOR}; }
    .erty-type-btn.active { border-color: ${COLOR}; background: ${COLOR}10; color: ${COLOR}; font-weight: 600; }
    .erty-type-icon { font-size: 20px; display: block; margin-bottom: 4px; }

    .erty-textarea {
      width: 100%;
      min-height: 100px;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      padding: 12px;
      font-size: 14px;
      resize: vertical;
      outline: none;
      transition: border-color 0.15s;
    }
    .erty-textarea:focus { border-color: ${COLOR}; }

    .erty-email {
      width: 100%;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 14px;
      margin-top: 10px;
      outline: none;
      transition: border-color 0.15s;
    }
    .erty-email:focus { border-color: ${COLOR}; }

    .erty-submit {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 10px;
      background: ${COLOR};
      color: white;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      margin-top: 14px;
      transition: opacity 0.15s;
    }
    .erty-submit:hover { opacity: 0.9; }
    .erty-submit:disabled { opacity: 0.5; cursor: not-allowed; }

    .erty-success {
      text-align: center;
      padding: 40px 20px;
      color: #333;
    }
    .erty-success-icon { font-size: 48px; margin-bottom: 12px; }
    .erty-success-text { font-size: 16px; font-weight: 500; }

    .erty-error { color: #e74c3c; font-size: 13px; margin-top: 8px; }

    @media (max-width: 440px) {
      #erty-panel { width: calc(100vw - 32px); right: 16px; left: 16px; }
    }
  `;

  // ── Create DOM ──────────────────────────────────────────────────
  const container = document.createElement('div');
  container.id = 'erty-widget';

  const styleEl = document.createElement('style');
  styleEl.textContent = styles;
  container.appendChild(styleEl);

  // Trigger button
  const trigger = document.createElement('button');
  trigger.id = 'erty-trigger';
  trigger.setAttribute('aria-label', t.title);
  trigger.innerHTML = `<svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg>`;
  container.appendChild(trigger);

  // Panel
  const panel = document.createElement('div');
  panel.id = 'erty-panel';
  panel.innerHTML = `
    <div class="erty-header">
      <span>${t.title}</span>
      <button class="erty-close" aria-label="${t.close}">&times;</button>
    </div>
    <div class="erty-body">
      <div class="erty-form-view">
        <div class="erty-types">
          <button class="erty-type-btn active" data-type="feedback">
            <span class="erty-type-icon">💬</span>${t.feedback}
          </button>
          <button class="erty-type-btn" data-type="bug">
            <span class="erty-type-icon">🐛</span>${t.bug}
          </button>
          <button class="erty-type-btn" data-type="feature">
            <span class="erty-type-icon">✨</span>${t.feature}
          </button>
        </div>
        <textarea class="erty-textarea" placeholder="${t.placeholder}"></textarea>
        <input type="email" class="erty-email" placeholder="${t.emailPlaceholder}">
        <div class="erty-error" style="display:none"></div>
        <button class="erty-submit">${t.submit}</button>
      </div>
      <div class="erty-success-view" style="display:none">
        <div class="erty-success">
          <div class="erty-success-icon">✅</div>
          <div class="erty-success-text">${t.thanks}</div>
        </div>
      </div>
    </div>
  `;
  container.appendChild(panel);

  // ── Logic ───────────────────────────────────────────────────────
  let selectedType = 'feedback';

  function init() {
    document.body.appendChild(container);

    trigger.addEventListener('click', () => {
      panel.classList.toggle('erty-open');
    });

    panel.querySelector('.erty-close').addEventListener('click', () => {
      panel.classList.remove('erty-open');
    });

    panel.querySelectorAll('.erty-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        panel.querySelectorAll('.erty-type-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedType = btn.dataset.type;
      });
    });

    panel.querySelector('.erty-submit').addEventListener('click', submit);

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!container.contains(e.target)) {
        panel.classList.remove('erty-open');
      }
    });
  }

  async function submit() {
    const message = panel.querySelector('.erty-textarea').value.trim();
    const email = panel.querySelector('.erty-email').value.trim();
    const errorEl = panel.querySelector('.erty-error');
    const submitBtn = panel.querySelector('.erty-submit');

    errorEl.style.display = 'none';

    if (!message) {
      errorEl.textContent = t.placeholder;
      errorEl.style.display = 'block';
      return;
    }

    submitBtn.disabled = true;

    try {
      const response = await fetch(`${SERVER}/api/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY
        },
        body: JSON.stringify({
          type: selectedType,
          message,
          email: email || undefined,
          metadata: {
            screenWidth: window.innerWidth,
            screenHeight: window.innerHeight,
            url: window.location.href
          }
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || t.error);
      }

      // Show success
      panel.querySelector('.erty-form-view').style.display = 'none';
      panel.querySelector('.erty-success-view').style.display = 'block';

      // Reset after 2.5s
      setTimeout(() => {
        panel.querySelector('.erty-form-view').style.display = 'block';
        panel.querySelector('.erty-success-view').style.display = 'none';
        panel.querySelector('.erty-textarea').value = '';
        panel.querySelector('.erty-email').value = '';
        panel.classList.remove('erty-open');
        submitBtn.disabled = false;
      }, 2500);

    } catch (err) {
      errorEl.textContent = err.message || t.error;
      errorEl.style.display = 'block';
      submitBtn.disabled = false;
    }
  }

  // ── Init ────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
