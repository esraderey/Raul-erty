const { getDb } = require('../database');

// Authenticate widget requests via API key (x-api-key header or query param)
function authenticateApiKey(req, res, next) {
  const apiKey = req.headers['x-api-key'] || req.query.key;

  if (!apiKey) {
    return res.status(401).json({ error: 'API key required' });
  }

  const db = getDb();
  const project = db.prepare('SELECT * FROM projects WHERE api_key = ?').get(apiKey);

  if (!project) {
    return res.status(401).json({ error: 'Invalid API key' });
  }

  req.project = project;
  next();
}

// Authenticate admin dashboard via session token (simple bearer token)
function authenticateAdmin(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const token = authHeader.slice(7);

  // Verify the token matches a valid admin session
  if (!req.app.locals.sessions || !req.app.locals.sessions.has(token)) {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }

  const session = req.app.locals.sessions.get(token);
  req.adminUser = session.user;
  next();
}

module.exports = { authenticateApiKey, authenticateAdmin };
