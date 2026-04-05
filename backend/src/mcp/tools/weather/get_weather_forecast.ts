import { MCPTool, ToolResult } from '../../types';

/**
 * Get Weather Forecast Tool
 * Provides weather forecast for the next days
 */
class GetWeatherForecastTool implements MCPTool {
  name = 'get_weather_forecast';
  description = 'Get weather forecast for the next few days';

  inputSchema = {
    type: 'object' as const,
    properties: {
      city: {
        type: 'string',
        description: 'City name (e.g., New York)',
      },
      days: {
        type: 'number',
        description: 'Number of days to forecast (default: 5)',
      },
    },
    required: ['city'],
  };

  async execute(args: Record<string, any>): Promise<ToolResult> {
    try {
      const { city, days = 5 } = args;

      if (!city || typeof city !== 'string') {
        return {
          success: false,
          error: 'Invalid city parameter',
        };
      }

      // Mock forecast data
      const forecast = {
        city,
        days: Math.min(days, 10),
        forecast: Array.from({ length: Math.min(days, 5) }).map((_, i) => ({
          day: i + 1,
          high: 75 - i,
          low: 62 - i,
          condition: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Clear'][i % 5],
          precipitation: Math.random() * 30,
        })),
        timestamp: new Date().toISOString(),
      };

      return {
        success: true,
        data: forecast,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}

export default new GetWeatherForecastTool();

