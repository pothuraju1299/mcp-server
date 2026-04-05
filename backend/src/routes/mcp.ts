import { Router, Request, Response } from 'express';
import mcpServer from '../mcp/server';

const router = Router();

/**
 * POST /mcp/tools
 * List all available MCP tools
 */
router.post('/tools', async (_req: Request, res: Response) => {
  try {
    const result = await mcpServer.listTools();
    res.json({
      status: 'ok',
      toolsCount: result.tools.length,
      tools: result.tools,
    });
  } catch (error) {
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
router.post('/call', async (req: Request, res: Response) => {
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

    const result = await mcpServer.callTool(tool, args);

    return res.json({
      status: result.success ? 'ok' : 'error',
      tool,
      result,
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      error: error instanceof Error ? error.message : 'Tool execution failed',
    });
  }
});

export default router;

