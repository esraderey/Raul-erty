const express = require('express');
const { getDb, generateId } = require('../database');
const { authenticateApiKey, authenticateAdmin } = require('../middleware/auth');

const router = express.Router();

// ── Public endpoint (widget uses this) ──────────────────────────────

// POST /api/feedback - Submit feedback (authenticated via API key)
router.post('/', authenticateApiKey, (req, res) => {
  const { type, message, email, metadata } = req.body;

  if (!type || !['feedback', 'bug', 'feature'].includes(type)) {
    return res.status(400).json({ error: 'Invalid type. Must be: feedback, bug, or feature' });
  }

  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  if (message.length > 5000) {
    return res.status(400).json({ error: 'Message too long (max 5000 characters)' });
  }

  const db = getDb();
  const id = generateId();

  db.prepare(`
    INSERT INTO feedback (id, project_id, type, message, email, user_agent, page_url, metadata)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    req.project.id,
    type,
    message.trim(),
    email || null,
    req.headers['user-agent'] || null,
    req.headers['referer'] || null,
    metadata ? JSON.stringify(metadata) : '{}'
  );

  res.status(201).json({ id, message: 'Feedback received. Thank you!' });
});

// ── Admin endpoints ─────────────────────────────────────────────────

// GET /api/feedback/admin - List feedback with filters (admin)
router.get('/admin', authenticateAdmin, (req, res) => {
  const { project_id, type, status, page = 1, limit = 50, search } = req.query;
  const db = getDb();

  let query = 'SELECT f.*, p.name as project_name FROM feedback f JOIN projects p ON p.id = f.project_id WHERE 1=1';
  const params = [];

  if (project_id) {
    query += ' AND f.project_id = ?';
    params.push(project_id);
  }
  if (type) {
    query += ' AND f.type = ?';
    params.push(type);
  }
  if (status) {
    query += ' AND f.status = ?';
    params.push(status);
  }
  if (search) {
    query += ' AND (f.message LIKE ? OR f.email LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  // Count total
  const countQuery = query.replace('SELECT f.*, p.name as project_name', 'SELECT COUNT(*) as total');
  const { total } = db.prepare(countQuery).get(...params);

  // Paginate
  const offset = (Math.max(1, parseInt(page)) - 1) * parseInt(limit);
  query += ' ORDER BY f.created_at DESC LIMIT ? OFFSET ?';
  params.push(parseInt(limit), offset);

  const items = db.prepare(query).all(...params);

  res.json({
    feedback: items,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / parseInt(limit))
    }
  });
});

// GET /api/feedback/admin/stats - Dashboard statistics
router.get('/admin/stats', authenticateAdmin, (req, res) => {
  const { project_id } = req.query;
  const db = getDb();

  let where = '';
  const params = [];
  if (project_id) {
    where = ' WHERE project_id = ?';
    params.push(project_id);
  }

  const total = db.prepare(`SELECT COUNT(*) as c FROM feedback${where}`).get(...params).c;
  const open = db.prepare(`SELECT COUNT(*) as c FROM feedback${where ? where + ' AND' : ' WHERE'} status = 'open'`).get(...params).c;

  const byType = db.prepare(`
    SELECT type, COUNT(*) as count FROM feedback${where} GROUP BY type
  `).all(...params);

  const byStatus = db.prepare(`
    SELECT status, COUNT(*) as count FROM feedback${where} GROUP BY status
  `).all(...params);

  const recent = db.prepare(`
    SELECT DATE(created_at) as date, COUNT(*) as count
    FROM feedback${where}
    GROUP BY DATE(created_at)
    ORDER BY date DESC
    LIMIT 30
  `).all(...params);

  res.json({ total, open, byType, byStatus, recent });
});

// PATCH /api/feedback/admin/:id - Update feedback status
router.patch('/admin/:id', authenticateAdmin, (req, res) => {
  const { status } = req.body;
  const db = getDb();

  if (!status || !['open', 'in_progress', 'resolved', 'closed'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  const item = db.prepare('SELECT * FROM feedback WHERE id = ?').get(req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Feedback not found' });
  }

  db.prepare('UPDATE feedback SET status = ? WHERE id = ?').run(status, req.params.id);
  const updated = db.prepare('SELECT * FROM feedback WHERE id = ?').get(req.params.id);
  res.json({ feedback: updated });
});

// DELETE /api/feedback/admin/:id - Delete a feedback entry
router.delete('/admin/:id', authenticateAdmin, (req, res) => {
  const db = getDb();
  const item = db.prepare('SELECT * FROM feedback WHERE id = ?').get(req.params.id);

  if (!item) {
    return res.status(404).json({ error: 'Feedback not found' });
  }

  db.prepare('DELETE FROM feedback WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// GET /api/feedback/admin/export - Export feedback as CSV
router.get('/admin/export', authenticateAdmin, (req, res) => {
  const { project_id } = req.query;
  const db = getDb();

  let query = 'SELECT f.*, p.name as project_name FROM feedback f JOIN projects p ON p.id = f.project_id';
  const params = [];

  if (project_id) {
    query += ' WHERE f.project_id = ?';
    params.push(project_id);
  }

  query += ' ORDER BY f.created_at DESC';
  const items = db.prepare(query).all(...params);

  const header = 'id,project,type,status,message,email,page_url,created_at\n';
  const rows = items.map(i => {
    const msg = i.message.replace(/"/g, '""');
    return `"${i.id}","${i.project_name}","${i.type}","${i.status}","${msg}","${i.email || ''}","${i.page_url || ''}","${i.created_at}"`;
  }).join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=erty-feedback-export.csv');
  res.send(header + rows);
});

module.exports = router;
