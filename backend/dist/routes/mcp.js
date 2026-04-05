"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const server_1 = __importDefault(require("../mcp/server"));
const router = (0, express_1.Router)();
/**
 * POST /mcp/tools
 * List all available MCP tools
 */
router.post('/tools', async (_req, res) => {
    try {
        const result = await server_1.default.listTools();
        res.json({
            status: 'ok',
            toolsCount: result.tools.length,
            tools: result.tools,
        });
    }
    catch (error) {
        res.status(500).json({
            status: 'error',
            error: error instanceof Error ? error.message : 'Failed to list tools',
        });
    }
});
/**
 * POST /mcp/call
 * Call a specific MCP tool
 * Body: { "tool": "tool_name", "args": { ... } }
 */
router.post('/call', async (req, res) => {
    try {
        const { tool, args } = req.body;
        if (!tool || typeof tool !== 'string') {
            return res.status(400).json({
                status: 'error',
                error: 'Tool name is required',
            });
        }
        if (!args || typeof args !== 'object') {
            return res.status(400).json({
                status: 'error',
                error: 'Tool arguments are required',
            });
        }
        const result = await server_1.default.callTool(tool, args);
        return res.json({
            status: result.success ? 'ok' : 'error',
            tool,
            result,
        });
    }
    catch (error) {
        return res.status(500).json({
            status: 'error',
            error: error instanceof Error ? error.message : 'Tool execution failed',
        });
    }
});
exports.default = router;
//# sourceMappingURL=mcp.js.map