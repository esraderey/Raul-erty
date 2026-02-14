const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const feedbackRoutes = require('./routes/feedback');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ───────────────────────────────────────────────────────

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Serve the embeddable widget
app.use('/widget', express.static(path.join(__dirname, '..', 'widget')));

// Serve the admin dashboard
app.use('/dashboard', express.static(path.join(__dirname, '..', 'dashboard')));

// ── API Routes ──────────────────────────────────────────────────────

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/feedback', feedbackRoutes);

// ── Health check ────────────────────────────────────────────────────

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0', name: 'erty' });
});

// ── Root redirect ───────────────────────────────────────────────────

app.get('/', (req, res) => {
  res.redirect('/dashboard');
});

// ── Session store init ──────────────────────────────────────────────

app.locals.sessions = new Map();

// Clean expired sessions every hour (24h TTL)
setInterval(() => {
  const now = Date.now();
  const TTL = 24 * 60 * 60 * 1000;
  for (const [token, session] of app.locals.sessions) {
    if (now - session.createdAt > TTL) {
      app.locals.sessions.delete(token);
    }
  }
}, 60 * 60 * 1000);

// ── Start ───────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`
  ┌─────────────────────────────────────────┐
  │                                         │
  │   erty v1.0.0                           │
  │   Feedback collection made simple       │
  │                                         │
  │   Server:     http://localhost:${PORT}      │
  │   Dashboard:  http://localhost:${PORT}/dashboard  │
  │   API:        http://localhost:${PORT}/api        │
  │                                         │
  └─────────────────────────────────────────┘
  `);
});

module.exports = app;
