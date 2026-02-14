const express = require('express');
const { getDb, generateId, generateApiKey } = require('../database');
const { authenticateAdmin } = require('../middleware/auth');

const router = express.Router();

// All routes require admin auth
router.use(authenticateAdmin);

// GET /api/projects - List all projects
router.get('/', (req, res) => {
  const db = getDb();
  const projects = db.prepare(`
    SELECT p.*, COUNT(f.id) as feedback_count
    FROM projects p
    LEFT JOIN feedback f ON f.project_id = p.id
    GROUP BY p.id
    ORDER BY p.created_at DESC
  `).all();

  res.json({ projects });
});

// POST /api/projects - Create a new project
router.post('/', (req, res) => {
  const { name } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Project name required' });
  }

  const db = getDb();
  const id = generateId();
  const apiKey = generateApiKey();

  db.prepare('INSERT INTO projects (id, name, api_key) VALUES (?, ?, ?)').run(id, name.trim(), apiKey);

  const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  res.status(201).json({ project });
});

// GET /api/projects/:id - Get project details
router.get('/:id', (req, res) => {
  const db = getDb();
  const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);

  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }

  res.json({ project });
});

// PATCH /api/projects/:id - Update project
router.patch('/:id', (req, res) => {
  const { name, settings } = req.body;
  const db = getDb();

  const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }

  if (name) {
    db.prepare('UPDATE projects SET name = ? WHERE id = ?').run(name.trim(), req.params.id);
  }
  if (settings) {
    db.prepare('UPDATE projects SET settings = ? WHERE id = ?').run(JSON.stringify(settings), req.params.id);
  }

  const updated = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);
  res.json({ project: updated });
});

// DELETE /api/projects/:id - Delete project and all its feedback
router.delete('/:id', (req, res) => {
  const db = getDb();
  const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);

  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }

  db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// POST /api/projects/:id/rotate-key - Generate a new API key
router.post('/:id/rotate-key', (req, res) => {
  const db = getDb();
  const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);

  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }

  const newKey = generateApiKey();
  db.prepare('UPDATE projects SET api_key = ? WHERE id = ?').run(newKey, req.params.id);

  res.json({ api_key: newKey });
});

module.exports = router;
