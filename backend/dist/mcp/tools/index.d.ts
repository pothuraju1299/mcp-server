import { MCPTool } from '../types';
/**
 * Central registry of all MCP tools
 */
export declare const allTools: MCPTool[];
/**
 * Get tool by name
 */
export declare function getTool(name: string): MCPTool | undefined;
/**
 * Get all tools
 */
export declare function getTools(): MCPTool[];
/**
 * Get tools metadata (without execute function)
 */
export declare function getToolsMetadata(): {
    name: string;
    description: string;
    inputSchema: import("../types").ToolInputSchema;
}[];
//# sourceMappingURL=index.d.ts.map