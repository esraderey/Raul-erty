const express = require('express');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { getDb, generateId } = require('../database');
const { authenticateAdmin } = require('../middleware/auth');

const router = express.Router();

// POST /api/auth/setup - Create initial admin account (only works if no admins exist)
router.post('/setup', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  if (password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters' });
  }

  const db = getDb();
  const existingAdmin = db.prepare('SELECT id FROM admin_users LIMIT 1').get();

  if (existingAdmin) {
    return res.status(403).json({ error: 'Admin account already exists. Use /api/auth/login instead.' });
  }

  const hash = bcrypt.hashSync(password, 10);
  const id = generateId();
  db.prepare('INSERT INTO admin_users (id, username, password_hash) VALUES (?, ?, ?)').run(id, username, hash);

  const token = crypto.randomBytes(32).toString('hex');
  if (!req.app.locals.sessions) req.app.locals.sessions = new Map();
  req.app.locals.sessions.set(token, { user: { id, username }, createdAt: Date.now() });

  res.status(201).json({ token, user: { id, username } });
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  const db = getDb();
  const user = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(username);

  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = crypto.randomBytes(32).toString('hex');
  if (!req.app.locals.sessions) req.app.locals.sessions = new Map();
  req.app.locals.sessions.set(token, { user: { id: user.id, username: user.username }, createdAt: Date.now() });

  res.json({ token, user: { id: user.id, username: user.username } });
});

// POST /api/auth/logout
router.post('/logout', authenticateAdmin, (req, res) => {
  const token = req.headers.authorization.slice(7);
  req.app.locals.sessions.delete(token);
  res.json({ ok: true });
});

// GET /api/auth/me
router.get('/me', authenticateAdmin, (req, res) => {
  res.json({ user: req.adminUser });
});

module.exports = router;
