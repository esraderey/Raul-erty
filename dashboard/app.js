/**
 * ERTY Dashboard — Single Page Application
 */
(function () {
  'use strict';

  const API = window.location.origin + '/api';
  let token = localStorage.getItem('erty_token');
  let currentView = 'dashboard';
  let currentPage = 1;

  // ── API Helper ──────────────────────────────────────────────────

  async function api(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(API + path, { ...options, headers });

    if (res.status === 401) {
      logout();
      throw new Error('Session expired');
    }

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'Request failed');
    }

    if (res.headers.get('content-type')?.includes('text/csv')) {
      return res.text();
    }

    return res.json();
  }

  // ── Auth ────────────────────────────────────────────────────────

  async function checkAuth() {
    if (!token) return showAuth();
    try {
      await api('/auth/me');
      showMain();
    } catch {
      showAuth();
    }
  }

  function showAuth() {
    document.getElementById('auth-screen').style.display = 'flex';
    document.getElementById('main-screen').style.display = 'none';
  }

  function showMain() {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('main-screen').style.display = 'flex';
    navigateTo('dashboard');
  }

  function logout() {
    token = null;
    localStorage.removeItem('erty_token');
    showAuth();
  }

  document.getElementById('auth-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('auth-username').value;
    const password = document.getElementById('auth-password').value;
    const hint = document.getElementById('auth-hint');
    hint.textContent = '';

    try {
      // Try login first, if fails try setup
      let data;
      try {
        data = await api('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ username, password })
        });
      } catch {
        data = await api('/auth/setup', {
          method: 'POST',
          body: JSON.stringify({ username, password })
        });
      }

      token = data.token;
      localStorage.setItem('erty_token', token);
      showMain();
    } catch (err) {
      hint.textContent = err.message;
    }
  });

  document.getElementById('logout-btn').addEventListener('click', (e) => {
    e.preventDefault();
    api('/auth/logout', { method: 'POST' }).catch(() => {});
    logout();
  });

  // ── Navigation ──────────────────────────────────────────────────

  document.querySelectorAll('.nav-item[data-view]').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(item.dataset.view);
    });
  });

  function navigateTo(view) {
    currentView = view;
    document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
    document.getElementById(`view-${view}`).style.display = 'block';
    document.querySelectorAll('.nav-item[data-view]').forEach(n => {
      n.classList.toggle('active', n.dataset.view === view);
    });

    if (view === 'dashboard') loadDashboard();
    if (view === 'feedback') loadFeedback();
    if (view === 'projects') loadProjects();
  }

  // ── Dashboard View ──────────────────────────────────────────────

  async function loadDashboard() {
    try {
      const stats = await api('/feedback/admin/stats');
      document.getElementById('stat-total').textContent = stats.total;
      document.getElementById('stat-open').textContent = stats.open;

      const bugs = stats.byType.find(t => t.type === 'bug');
      const features = stats.byType.find(t => t.type === 'feature');
      document.getElementById('stat-bugs').textContent = bugs?.count || 0;
      document.getElementById('stat-features').textContent = features?.count || 0;

      drawChart(stats.recent);
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  }

  function drawChart(data) {
    const canvas = document.getElementById('activity-chart');
    const ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width - 48;
    canvas.height = 200;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!data || data.length === 0) {
      ctx.fillStyle = '#636e72';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('No data yet', canvas.width / 2, 100);
      return;
    }

    const sorted = [...data].reverse();
    const max = Math.max(...sorted.map(d => d.count), 1);
    const barWidth = Math.min(40, (canvas.width - 60) / sorted.length - 4);
    const chartHeight = canvas.height - 40;
    const startX = 40;

    // Y axis
    ctx.strokeStyle = '#e0e0e0';
    ctx.fillStyle = '#636e72';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'right';

    for (let i = 0; i <= 4; i++) {
      const y = chartHeight - (chartHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(startX, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
      ctx.fillText(Math.round((max / 4) * i), startX - 8, y + 4);
    }

    // Bars
    sorted.forEach((d, i) => {
      const x = startX + i * (barWidth + 4) + 4;
      const height = (d.count / max) * chartHeight;
      const y = chartHeight - height;

      ctx.fillStyle = '#6C5CE7';
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, height, 4);
      ctx.fill();

      // Date label
      ctx.fillStyle = '#636e72';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(d.date.slice(5), x + barWidth / 2, chartHeight + 16);
    });
  }

  // ── Feedback View ───────────────────────────────────────────────

  const filterProject = document.getElementById('filter-project');
  const filterType = document.getElementById('filter-type');
  const filterStatus = document.getElementById('filter-status');
  const filterSearch = document.getElementById('filter-search');

  [filterProject, filterType, filterStatus].forEach(el => {
    el.addEventListener('change', () => { currentPage = 1; loadFeedback(); });
  });

  let searchTimeout;
  filterSearch.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => { currentPage = 1; loadFeedback(); }, 300);
  });

  async function loadFeedback() {
    try {
      // Load project options
      const { projects } = await api('/projects');
      filterProject.innerHTML = '<option value="">All Projects</option>';
      projects.forEach(p => {
        filterProject.innerHTML += `<option value="${p.id}">${escapeHtml(p.name)}</option>`;
      });

      const params = new URLSearchParams();
      if (filterProject.value) params.set('project_id', filterProject.value);
      if (filterType.value) params.set('type', filterType.value);
      if (filterStatus.value) params.set('status', filterStatus.value);
      if (filterSearch.value) params.set('search', filterSearch.value);
      params.set('page', currentPage);

      const data = await api(`/feedback/admin?${params}`);
      renderFeedback(data.feedback, data.pagination);
    } catch (err) {
      console.error('Failed to load feedback:', err);
    }
  }

  function renderFeedback(items, pagination) {
    const list = document.getElementById('feedback-list');

    if (items.length === 0) {
      list.innerHTML = '<div style="text-align:center;padding:40px;color:#636e72;">No feedback found</div>';
      document.getElementById('pagination').innerHTML = '';
      return;
    }

    list.innerHTML = items.map(item => `
      <div class="feedback-card" data-id="${item.id}">
        <div class="feedback-top">
          <div class="feedback-badges">
            <span class="badge badge-${item.type}">${item.type}</span>
            <span class="badge badge-${item.status}">${item.status.replace('_', ' ')}</span>
          </div>
          <span style="font-size:13px;color:#636e72;">${item.project_name}</span>
        </div>
        <div class="feedback-message">${escapeHtml(item.message)}</div>
        <div class="feedback-meta">
          ${item.email ? `<span>📧 ${escapeHtml(item.email)}</span>` : ''}
          <span>📅 ${new Date(item.created_at).toLocaleDateString()}</span>
          ${item.page_url ? `<span>🔗 ${escapeHtml(item.page_url)}</span>` : ''}
          <div class="feedback-actions">
            <select class="status-select" onchange="window.ertyUpdateStatus('${item.id}', this.value)">
              <option value="open" ${item.status === 'open' ? 'selected' : ''}>Open</option>
              <option value="in_progress" ${item.status === 'in_progress' ? 'selected' : ''}>In Progress</option>
              <option value="resolved" ${item.status === 'resolved' ? 'selected' : ''}>Resolved</option>
              <option value="closed" ${item.status === 'closed' ? 'selected' : ''}>Closed</option>
            </select>
            <button class="btn btn-sm btn-danger" onclick="window.ertyDeleteFeedback('${item.id}')">Delete</button>
          </div>
        </div>
      </div>
    `).join('');

    // Pagination
    const pag = document.getElementById('pagination');
    if (pagination.pages <= 1) {
      pag.innerHTML = '';
      return;
    }

    let html = `<button ${pagination.page <= 1 ? 'disabled' : ''} onclick="window.ertyGoToPage(${pagination.page - 1})">← Prev</button>`;
    for (let i = 1; i <= pagination.pages; i++) {
      html += `<button class="${i === pagination.page ? 'active' : ''}" onclick="window.ertyGoToPage(${i})">${i}</button>`;
    }
    html += `<button ${pagination.page >= pagination.pages ? 'disabled' : ''} onclick="window.ertyGoToPage(${pagination.page + 1})">Next →</button>`;
    pag.innerHTML = html;
  }

  window.ertyGoToPage = (page) => { currentPage = page; loadFeedback(); };

  window.ertyUpdateStatus = async (id, status) => {
    try {
      await api(`/feedback/admin/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      });
      loadFeedback();
    } catch (err) {
      alert('Failed to update: ' + err.message);
    }
  };

  window.ertyDeleteFeedback = async (id) => {
    if (!confirm('Delete this feedback?')) return;
    try {
      await api(`/feedback/admin/${id}`, { method: 'DELETE' });
      loadFeedback();
    } catch (err) {
      alert('Failed to delete: ' + err.message);
    }
  };

  document.getElementById('export-btn').addEventListener('click', async () => {
    try {
      const params = new URLSearchParams();
      if (filterProject.value) params.set('project_id', filterProject.value);
      const csv = await api(`/feedback/admin/export?${params}`);
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'erty-feedback-export.csv';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to export: ' + err.message);
    }
  });

  // ── Projects View ──────────────────────────────────────────────

  async function loadProjects() {
    try {
      const { projects } = await api('/projects');
      const list = document.getElementById('projects-list');

      if (projects.length === 0) {
        list.innerHTML = '<div style="text-align:center;padding:40px;color:#636e72;">No projects yet. Create one to get started!</div>';
        return;
      }

      const origin = window.location.origin;
      list.innerHTML = projects.map(p => `
        <div class="project-card">
          <div class="project-header">
            <span class="project-name">${escapeHtml(p.name)}</span>
            <span class="project-count">${p.feedback_count} feedback entries</span>
          </div>
          <div class="project-key">
            <span>${p.api_key}</span>
            <button class="btn btn-sm btn-secondary" onclick="navigator.clipboard.writeText('${p.api_key}')">Copy</button>
          </div>
          <div class="project-snippet">&lt;script src="${origin}/widget/erty.js" data-key="${p.api_key}"&gt;&lt;/script&gt;</div>
          <div class="project-actions">
            <button class="btn btn-sm btn-secondary" onclick="window.ertyRotateKey('${p.id}')">Rotate Key</button>
            <button class="btn btn-sm btn-danger" onclick="window.ertyDeleteProject('${p.id}', '${escapeHtml(p.name)}')">Delete</button>
          </div>
        </div>
      `).join('');
    } catch (err) {
      console.error('Failed to load projects:', err);
    }
  }

  document.getElementById('new-project-btn').addEventListener('click', () => {
    document.getElementById('modal-overlay').style.display = 'flex';
    document.getElementById('project-name-input').value = '';
    document.getElementById('project-name-input').focus();
  });

  document.getElementById('modal-cancel').addEventListener('click', () => {
    document.getElementById('modal-overlay').style.display = 'none';
  });

  document.getElementById('modal-create').addEventListener('click', async () => {
    const name = document.getElementById('project-name-input').value.trim();
    if (!name) return;
    try {
      await api('/projects', {
        method: 'POST',
        body: JSON.stringify({ name })
      });
      document.getElementById('modal-overlay').style.display = 'none';
      loadProjects();
    } catch (err) {
      alert('Failed to create project: ' + err.message);
    }
  });

  window.ertyRotateKey = async (id) => {
    if (!confirm('Rotate API key? The old key will stop working immediately.')) return;
    try {
      await api(`/projects/${id}/rotate-key`, { method: 'POST' });
      loadProjects();
    } catch (err) {
      alert('Failed to rotate key: ' + err.message);
    }
  };

  window.ertyDeleteProject = async (id, name) => {
    if (!confirm(`Delete project "${name}" and all its feedback? This cannot be undone.`)) return;
    try {
      await api(`/projects/${id}`, { method: 'DELETE' });
      loadProjects();
    } catch (err) {
      alert('Failed to delete project: ' + err.message);
    }
  };

  // ── Helpers ─────────────────────────────────────────────────────

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  // ── Init ────────────────────────────────────────────────────────
  checkAuth();
})();
