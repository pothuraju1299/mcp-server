/**
 * Direct tool executor - bypasses MCP server transport
 * Used when MCP server stdio transport is not available (like in HTTP/Express environments)
 */
export interface ToolExecutionResult {
    success: boolean;
    data?: any;
    error?: string;
}
/**
 * Execute a tool directly without MCP server transport
 */
export declare function executeToolDirect(toolName: string, args: Record<string, any>): Promise<ToolExecutionResult>;
//# sourceMappingURL=toolExecutor.d.ts.map