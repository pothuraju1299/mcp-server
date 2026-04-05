import { Router, Request, Response } from 'express';
import { checkOllamaConnectivity } from '../services/agentService';

const router = Router();

/**
 * GET /health
 * Health check endpoint that verifies Ollama connectivity via LangChain
 */
router.get('/', async (_req: Request, res: Response) => {
  try {
    const ollamaConnected = await checkOllamaConnectivity();

    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      ollama: ollamaConnected ? 'connected' : 'disconnected',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      error: error instanceof Error ? error.message : 'Health check failed',
    });
  }
});

export default router;

