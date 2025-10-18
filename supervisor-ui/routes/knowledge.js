const express = require('express');
const router = express.Router();
const { db } = require('../utils/firebase');

// GET /api/knowledge
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.ref('knowledge_base').once('value');
    const kb = [];
    snapshot.forEach(child => kb.push(child.val()));
    kb.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    res.json(kb);
  } catch (error) {
    console.error('Error fetching knowledge base:', error);
    res.status(500).json({ error: 'Failed to fetch knowledge base' });
  }
});

// GET /api/knowledge/search?q=
router.get('/search', async (req, res) => {
  try {
    const q = req.query.q?.toLowerCase();
    if (!q) return res.status(400).json({ error: 'Query required' });

    const snapshot = await db.ref('knowledge_base').once('value');
    const all = [];
    snapshot.forEach(child => all.push(child.val()));

    const results = all.filter(entry =>
      entry.question.toLowerCase().includes(q) ||
      entry.answer.toLowerCase().includes(q) ||
      entry.keywords.some(kw => kw.includes(q))
    );

    res.json(results);
  } catch (error) {
    console.error('Error searching knowledge base:', error);
    res.status(500).json({ error: 'Failed to search knowledge base' });
  }
});

module.exports = router;
