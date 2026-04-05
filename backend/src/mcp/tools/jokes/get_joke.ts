import { MCPTool, ToolResult } from '../../types';
import { getRandomJoke } from '../../../services/jokeService';

/**
 * Get Random Joke Tool
 * Fetches a real-time random joke from the Official Joke API
 */
class GetJokeTool implements MCPTool {
  name = 'get_joke';
  description = 'Fetch a real-time random joke. No parameters required.';

  inputSchema = {
    type: 'object' as const,
    properties: {},
    required: [],
  };

  async execute(_args: Record<string, any>): Promise<ToolResult> {
    try {
      const joke = await getRandomJoke();
      return {
        success: true,
        data: {
          type: joke.type,
          setup: joke.setup,
          punchline: joke.punchline,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch joke',
      };
    }
  }
}

export default new GetJokeTool();

