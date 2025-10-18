const express = require('express');
const router = express.Router();

// POST /api/webhooks/help-request
router.post('/help-request', (req, res) => {
  const { request_id, question, caller_id } = req.body;
  console.log('\n' + '='.repeat(70));
  console.log('🔔 NEW HELP REQUEST WEBHOOK');
  console.log('='.repeat(70));
  console.log(`Request ID: ${request_id}`);
  console.log(`From: ${caller_id}`);
  console.log(`Question: ${question}`);
  console.log('='.repeat(70) + '\n');
  res.json({ received: true });
});

// POST /api/webhooks/timeout
router.post('/timeout', (req, res) => {
  const { request_id } = req.body;
  console.log(`⏰ Request ${request_id} timed out - no supervisor response`);
  res.json({ received: true });
});

module.exports = router;
