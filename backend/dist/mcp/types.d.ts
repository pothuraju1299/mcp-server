/**
 * Base MCP Tool Interface
 * All tools must implement this interface
 */
export interface ToolInputSchema {
    type: 'object';
    properties: Record<string, any>;
    required: string[];
}
export interface MCPTool {
    name: string;
    description: string;
    inputSchema: ToolInputSchema;
    execute: (args: Record<string, any>) => Promise<any>;
}
export interface ToolResult {
    success: boolean;
    data?: any;
    error?: string;
}
//# sourceMappingURL=types.d.ts.map