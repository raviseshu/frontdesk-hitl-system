const express = require('express');
const router = express.Router();
const { db } = require('../utils/firebase');
const { extractKeywords } = require('../utils/helpers');

// GET /api/requests/pending
router.get('/pending', async (req, res) => {
  try {
    const snapshot = await db.ref('help_requests')
      .orderByChild('status')
      .equalTo('pending')
      .once('value');
    const requests = [];
    snapshot.forEach(child => requests.push(child.val()));
    requests.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    res.json(requests);
  } catch (error) {
    console.error('Error fetching pending requests:', error);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

// GET /api/requests
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    let query = db.ref('help_requests');
    if (status) query = query.orderByChild('status').equalTo(status);
    const snapshot = await query.once('value');
    const requests = [];
    snapshot.forEach(child => requests.push(child.val()));
    res.json(requests);
  } catch (error) {
    console.error('Error fetching requests:', error);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

// POST /api/requests/:id/resolve
router.post('/:id/resolve', async (req, res) => {
  try {
    const { id } = req.params;
    const { answer, supervisor_id = 'supervisor' } = req.body;
    if (!answer) return res.status(400).json({ error: 'Answer required' });

    const snap = await db.ref(`help_requests/${id}`).once('value');
    const request = snap.val();
    if (!request) return res.status(404).json({ error: 'Request not found' });
    if (request.status !== 'pending') return res.status(400).json({ error: 'Not pending' });

    // Update request
    await db.ref(`help_requests/${id}`).update({
      status: 'resolved',
      supervisor_answer: answer.trim(),
      supervisor_id,
      resolved_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });

    // Add to knowledge base
    const kbId = `kb-${Date.now()}`;
    await db.ref(`knowledge_base/${kbId}`).set({
      id: kbId,
      question: request.question,
      answer: answer.trim(),
      keywords: extractKeywords(request.question),
      created_at: new Date().toISOString(),
      usage_count: 0,
      confidence_score: 1.0
    });

    // Simulate caller callback
    console.log('\n' + '='.repeat(70));
    console.log('📞 CALLER CALLBACK SIMULATION');
    console.log('='.repeat(70));
    console.log(`To: ${request.caller_id}`);
    console.log(`Question: "${request.question}"`);
    console.log(`Answer: "${answer.trim()}"`);
    console.log('='.repeat(70) + '\n');

    res.json({ success: true, caller_notified: true });
  } catch (error) {
    console.error('Error resolving request:', error);
    res.status(500).json({ error: 'Failed to resolve request' });
  }
});

module.exports = router;
