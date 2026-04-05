import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRoute from './routes/health';
import mcpRoute from './routes/mcp';
import apiRoute from './routes/api';
import { initializeAgent } from './services/agentService';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/health', healthRoute);
app.use('/mcp', mcpRoute);
app.use('/api', apiRoute);

// Root endpoint
app.get('/', (_req, res) => {
  res.json({
    message: 'MCP Backend Server with LangGraph Agent',
    version: '2.0.0',
    endpoints: {
      health: 'GET /health',
      chat: 'POST /api/chat',
      tools: 'POST /mcp/tools',
    },
  });
});

// Error handling
app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error('Error:', err);
    res.status(500).json({
      error: 'Internal server error',
      message: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
  }
);

// Initialize agent and start server
async function startServer() {
  try {
    await initializeAgent();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📍 Health check: GET http://localhost:${PORT}/health`);
      console.log(`💬 Chat endpoint: POST http://localhost:${PORT}/api/chat`);
      console.log(`🛠️  Tools discovery: POST http://localhost:${PORT}/mcp/tools`);
      console.log('\n✨ Ready to process queries with LangGraph Agent + MCP Tools');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

