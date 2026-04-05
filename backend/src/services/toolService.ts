/**
 * LangChain Tool Service
 * Provides the get_joke tool for the agent
 */

import { Tool } from 'langchain/tools';
import { getRandomJoke } from './jokeService';

/**
 * Get Random Joke Tool
 */
class GetJokeTool extends Tool {
  name = 'get_joke';
  description =
    'Fetch a real-time random joke. No input required. Use this whenever the user asks for a joke.';

  async _call(_input: string): Promise<string> {
    try {
      const joke = await getRandomJoke();
      return JSON.stringify({
        success: true,
        data: {
          type: joke.type,
          setup: joke.setup,
          punchline: joke.punchline,
        },
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch joke',
      });
    }
  }
}

/**
 * All tools array for agent
 */
export const tools = [new GetJokeTool()];

/**
 * Get tool descriptions
 */
export function getToolDescriptions(): string {
  return tools
    .map((tool) => `- **${tool.name}**: ${tool.description}`)
    .join('\n');
}

/**
 * Get tool by name
 */
export function getToolByName(name: string): Tool | undefined {
  return tools.find((tool) => tool.name === name);
}

