"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("./tools/index");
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
            tools: (0, index_1.getToolsMetadata)(),
        };
    }
    /**
     * Call a tool
     */
    async callTool(name, args) {
        try {
            const tool = (0, index_1.getTool)(name);
            if (!tool) {
                return {
                    success: false,
                    error: `Tool "${name}" not found`,
                };
            }
            // Execute the tool
            const result = await tool.execute(args);
            return result;
        }
        catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            };
        }
    }
}
exports.default = new MCPServer();
//# sourceMappingURL=server.js.map