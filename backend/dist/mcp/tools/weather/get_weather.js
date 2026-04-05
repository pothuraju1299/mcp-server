"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Get Current Weather Tool
 * Retrieves current weather conditions for a city
 */
class GetWeatherTool {
    constructor() {
        this.name = 'get_weather';
        this.description = 'Get current weather data for a specific city';
        this.inputSchema = {
            type: 'object',
            properties: {
                city: {
                    type: 'string',
                    description: 'City name (e.g., San Francisco)',
                },
            },
            required: ['city'],
        };
    }
    async execute(args) {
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
        }
        catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            };
        }
    }
}
exports.default = new GetWeatherTool();
//# sourceMappingURL=get_weather.js.map