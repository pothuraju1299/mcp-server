"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const agentService_1 = require("../services/agentService");
const router = (0, express_1.Router)();
/**
 * GET /health
 * Health check endpoint that verifies Ollama connectivity via LangChain
 */
router.get('/', async (_req, res) => {
    try {
        const ollamaConnected = await (0, agentService_1.checkOllamaConnectivity)();
        res.json({
            status: 'ok',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
            ollama: ollamaConnected ? 'connected' : 'disconnected',
        });
    }
    catch (error) {
        res.status(500).json({
            status: 'error',
            error: error instanceof Error ? error.message : 'Health check failed',
        });
    }
});
exports.default = router;
//# sourceMappingURL=health.js.map