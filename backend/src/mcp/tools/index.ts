import { jokeTools } from './jokes/index';
import { MCPTool } from '../types';

/**
 * Central registry of all MCP tools
 */
export const allTools: MCPTool[] = [
  ...jokeTools,
];

/**
 * Get tool by name
 */
export function getTool(name: string): MCPTool | undefined {
  return allTools.find((tool) => tool.name === name);
}

/**
 * Get all tools
 */
export function getTools(): MCPTool[] {
  return allTools;
}

/**
 * Get tools metadata (without execute function)
 */
export function getToolsMetadata() {
  return allTools.map((tool) => ({
    name: tool.name,
    description: tool.description,
    inputSchema: tool.inputSchema,
  }));
}

