/**
 * Tool interface - simplified MCP tool format
 */
export interface MCPTool {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: Record<string, any>;
        required: string[];
    };
}
/**
 * List available tools
 */
export declare function getAvailableTools(): MCPTool[];
/**
 * Initialize MCP Server (no-op for HTTP environments)
 */
export declare function initializeMCPServer(): Promise<void>;
declare const _default: {
    getAvailableTools: typeof getAvailableTools;
    initializeMCPServer: typeof initializeMCPServer;
};
export default _default;
//# sourceMappingURL=mcpServer.d.ts.map