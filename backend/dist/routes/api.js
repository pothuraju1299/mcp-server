"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const agentService_1 = require("../services/agentService");
const router = (0, express_1.Router)();
/**
 * POST /api/chat
 * Chat endpoint that processes user questions with LangGraph agent and MCP tools
 */
router.post('/chat', async (req, res) => {
    try {
        const { question, conversationHistory = [] } = req.body;
        if (!question || question.trim().length === 0) {
            return res.status(400).json({
                error: 'Question is required',
            });
        }
        console.log('\n========== API: /api/chat ==========');
        console.log('Question: ' + question);
        console.log('Conversation History: ' + conversationHistory.length + ' messages');
        // Convert conversation history to LangChain message format
        const langChainHistory = (0, agentService_1.convertToLangChainMessages)(conversationHistory);
        // Use LangGraph agent to process the question with MCP tools
        const answer = await (0, agentService_1.runAgent)(question, langChainHistory);
        const response = {
            answer,
            sources: ['LangGraph Agent + Ollama LLM + MCP Tools'],
        };
        console.log('Response: ' + answer.substring(0, 100) + '...');
        console.log('====================================\n');
        return res.json(response);
    }
    catch (error) {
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
exports.default = router;
//# sourceMappingURL=api.js.map