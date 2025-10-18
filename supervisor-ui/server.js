const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Import routes
const requestsRouter = require('./routes/requests');
const knowledgeRouter = require('./routes/knowledge');
const webhooksRouter = require('./routes/webhooks');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API Routes
app.use('/api/requests', requestsRouter);
app.use('/api/knowledge', knowledgeRouter);
app.use('/api/webhooks', webhooksRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Supervisor Dashboard'
  });
});


app.get('/api/help-requests', async (req, res) => {
  try {
    const snapshot = await admin.database().ref('help_requests').once('value');
    res.json(snapshot.val() || {});
  } catch (error) {
    console.error('Error fetching help requests:', error);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

app.get('/api/knowledge-base', async (req, res) => {
  try {
    const snapshot = await admin.database().ref('knowledge_base').once('value');
    res.json(snapshot.val() || {});
  } catch (error) {
    console.error('Error fetching knowledge base:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Other routes and static file handling go here

app.listen(PORT, () => {
  console.log('\n' + '='.repeat(70));
  console.log('🚀 Supervisor Dashboard');
  console.log('='.repeat(70));
  console.log(`📊 Listening on http://localhost:${PORT}`);
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
  console.log('='.repeat(70) + '\n');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n👋 Shutting down gracefully...');
  process.exit(0);
});
