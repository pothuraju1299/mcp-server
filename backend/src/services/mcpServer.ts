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
 * Define all available tools
 */
const tools: MCPTool[] = [
  {
    name: 'get_joke',
    description:
      'Fetch a real-time random joke from the Official Joke API. No input required.',
    inputSchema: {
      type: 'object' as const,
      properties: {},
      required: [],
    },
  },
];

/**
 * List available tools
 */
export function getAvailableTools(): MCPTool[] {
  return tools;
}

/**
 * Initialize MCP Server (no-op for HTTP environments)
 */
export async function initializeMCPServer(): Promise<void> {
  console.log(`✅ MCP Tools Server initialized with ${tools.length} tools`);
  console.log('📋 Available tools:');
  tools.forEach((tool) => {
    console.log(`  - ${tool.name}: ${tool.description}`);
  });
}

export default { getAvailableTools, initializeMCPServer };
