import { Router, Request, Response } from 'express';
import { runAgent, convertToLangChainMessages } from '../services/agentService';

const router = Router();

interface ChatRequest {
  question: string;
  conversationHistory?: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

interface ChatResponse {
  answer: string;
  sources?: string[];
  error?: string;
}

/**
 * POST /api/chat
 * Chat endpoint that processes user questions with LangGraph agent and MCP tools
 */
router.post('/chat', async (req: Request, res: Response) => {
  try {
    const { question, conversationHistory = [] } = req.body as ChatRequest;

    if (!question || question.trim().length === 0) {
      return res.status(400).json({
        error: 'Question is required',
      });
    }

    console.log('\n========== API: /api/chat ==========');
    console.log('Question: ' + question);
    console.log('Conversation History: ' + conversationHistory.length + ' messages');

    // Convert conversation history to LangChain message format
    const langChainHistory = convertToLangChainMessages(conversationHistory);

    // Use LangGraph agent to process the question with MCP tools
    const answer = await runAgent(question, langChainHistory);

    const response: ChatResponse = {
      answer,
      sources: ['LangGraph Agent + Ollama LLM + MCP Tools'],
    };

    console.log('Response: ' + answer.substring(0, 100) + '...');
    console.log('====================================\n');

    return res.json(response);
  } catch (error) {
    console.error('Chat error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to process chat request';

    console.log('ERROR: ' + errorMessage);
    console.log('====================================\n');

    return res.status(500).json({
      error: errorMessage,
      answer: 'Error: ' + errorMessage,
    });
  }
});

export default router;

