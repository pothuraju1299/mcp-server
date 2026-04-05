import { ToolResult } from './types';
/**
 * MCP Server Implementation
 * Handles tool discovery and execution
 */
declare class MCPServer {
    /**
     * List all available tools
     */
    listTools(): Promise<{
        tools: {
            name: string;
            description: string;
            inputSchema: import("./types").ToolInputSchema;
        }[];
    }>;
    /**
     * Call a tool
     */
    callTool(name: string, args: Record<string, any>): Promise<ToolResult>;
}
declare const _default: MCPServer;
export default _default;
//# sourceMappingURL=server.d.ts.map