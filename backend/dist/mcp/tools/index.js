"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.allTools = void 0;
exports.getTool = getTool;
exports.getTools = getTools;
exports.getToolsMetadata = getToolsMetadata;
const index_1 = require("./weather/index");
const index_2 = require("./realestate/index");
/**
 * Central registry of all MCP tools
 */
exports.allTools = [
    ...index_1.weatherTools,
    ...index_2.realEstateTools,
];
/**
 * Get tool by name
 */
function getTool(name) {
    return exports.allTools.find((tool) => tool.name === name);
}
/**
 * Get all tools
 */
function getTools() {
    return exports.allTools;
}
/**
 * Get tools metadata (without execute function)
 */
function getToolsMetadata() {
    return exports.allTools.map((tool) => ({
        name: tool.name,
        description: tool.description,
        inputSchema: tool.inputSchema,
    }));
}
//# sourceMappingURL=index.js.map