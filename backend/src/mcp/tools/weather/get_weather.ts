import { MCPTool, ToolResult } from '../../types';

/**
 * Get Current Weather Tool
 * Retrieves current weather conditions for a city
 */
class GetWeatherTool implements MCPTool {
  name = 'get_weather';
  description = 'Get current weather data for a specific city';

  inputSchema = {
    type: 'object' as const,
    properties: {
      city: {
        type: 'string',
        description: 'City name (e.g., San Francisco)',
      },
    },
    required: ['city'],
  };

  async execute(args: Record<string, any>): Promise<ToolResult> {
    try {
      const { city } = args;

      if (!city || typeof city !== 'string') {
        return {
          success: false,
          error: 'Invalid city parameter',
        };
      }

      // Mock weather data
      const weatherData = {
        city,
        temperature: 72,
        humidity: 65,
        condition: 'Partly Cloudy',
        windSpeed: 8,
        feelsLike: 70,
        pressure: 1013,
        timestamp: new Date().toISOString(),
      };

      return {
        success: true,
        data: weatherData,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}

export default new GetWeatherTool();

