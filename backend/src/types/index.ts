// Types are now organized in respective modules
// See src/mcp/types.ts for MCP tool types
// See src/mcp/tools/* for specific tool implementations

export type { MCPTool, ToolInputSchema, ToolResult } from '../mcp/types';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

