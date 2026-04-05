import { getTool, getToolsMetadata } from './tools/index';
import { ToolResult } from './types';

/**
 * MCP Server Implementation
 * Handles tool discovery and execution
 */
class MCPServer {
  /**
   * List all available tools
   */
  async listTools() {
    return {
      tools: getToolsMetadata(),
    };
  }

  /**
   * Call a tool
   */
  async callTool(name: string, args: Record<string, any>): Promise<ToolResult> {
    try {
      const tool = getTool(name);

      if (!tool) {
        return {
          success: false,
          error: `Tool "${name}" not found`,
        };
      }

      // Execute the tool
      const result = await tool.execute(args);
      return result;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}

export default new MCPServer();

