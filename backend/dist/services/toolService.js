"use strict";
/**
 * LangChain Tool Service
 * Converts MCP tools to LangChain Tool format
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.tools = void 0;
exports.getToolDescriptions = getToolDescriptions;
exports.getToolByName = getToolByName;
const tools_1 = require("langchain/tools");
const weatherService_1 = require("./weatherService");
const realEstateService_1 = require("./realEstateService");
/**
 * Get Current Weather Tool
 */
class GetWeatherTool extends tools_1.Tool {
    constructor() {
        super(...arguments);
        this.name = 'get_weather';
        this.description = 'Get current weather data for a specific city. Use this to fetch real-time weather conditions including temperature, humidity, wind speed, and weather condition.';
    }
    async _call(city) {
        try {
            const apiKey = process.env.OPENWEATHER_API_KEY;
            if (!apiKey) {
                return JSON.stringify({
                    success: false,
                    error: 'OPENWEATHER_API_KEY not configured',
                    mock: true,
                    data: {
                        city,
                        temperature: 72,
                        humidity: 65,
                        condition: 'Partly Cloudy',
                        windSpeed: 8,
                        feelsLike: 70,
                        pressure: 1013,
                        note: 'Using mock data - API key not available',
                    },
                });
            }
            const weather = await (0, weatherService_1.getWeatherByCity)(city, apiKey);
            if (!weather) {
                return JSON.stringify({
                    success: false,
                    error: `Unable to fetch weather for ${city}`,
                });
            }
            return JSON.stringify({
                success: true,
                data: weather,
            });
        }
        catch (error) {
            return JSON.stringify({
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    }
}
/**
 * Analyze Weather Trends Tool
 */
class AnalyzeWeatherTrendsTool extends tools_1.Tool {
    constructor() {
        super(...arguments);
        this.name = 'analyze_weather_trends';
        this.description = 'Analyze weather trends and patterns for a city over time. Use this to understand climate patterns, seasonal changes, and weather forecast trends.';
    }
    async _call(city) {
        try {
            const apiKey = process.env.OPENWEATHER_API_KEY;
            if (!apiKey) {
                return JSON.stringify({
                    success: false,
                    error: 'OPENWEATHER_API_KEY not configured',
                    mock: true,
                });
            }
            const trends = await (0, weatherService_1.analyzeWeatherTrends)(city, apiKey);
            return JSON.stringify({
                success: true,
                data: trends,
            });
        }
        catch (error) {
            return JSON.stringify({
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    }
}
/**
 * Get Weather Forecast Tool
 */
class GetWeatherForecastTool extends tools_1.Tool {
    constructor() {
        super(...arguments);
        this.name = 'get_weather_forecast';
        this.description = 'Get weather forecast for the next 5-7 days for a specific city. Use this for planning activities or understanding upcoming weather conditions.';
    }
    async _call(city) {
        try {
            const apiKey = process.env.OPENWEATHER_API_KEY;
            if (!apiKey) {
                return JSON.stringify({
                    success: false,
                    error: 'OPENWEATHER_API_KEY not configured',
                    mock: true,
                });
            }
            const forecast = await (0, weatherService_1.getWeatherForecast)(city, apiKey);
            if (!forecast) {
                return JSON.stringify({
                    success: false,
                    error: `Unable to fetch forecast for ${city}`,
                });
            }
            return JSON.stringify({
                success: true,
                data: forecast,
            });
        }
        catch (error) {
            return JSON.stringify({
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    }
}
/**
 * Search Properties Tool
 */
class SearchPropertiesTool extends tools_1.Tool {
    constructor() {
        super(...arguments);
        this.name = 'search_properties';
        this.description = 'Search for properties in a specific location with optional budget filter. Use this to find available properties for sale or rent. Input format: "location" or "location,maxPrice"';
    }
    async _call(input) {
        try {
            const [location, maxPriceStr] = input.split(',');
            const maxPrice = maxPriceStr ? parseInt(maxPriceStr.trim(), 10) : undefined;
            const properties = await (0, realEstateService_1.searchProperties)(location.trim(), maxPrice);
            return JSON.stringify({
                success: true,
                data: properties,
                count: properties.length,
            });
        }
        catch (error) {
            return JSON.stringify({
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    }
}
/**
 * Get Market Analysis Tool
 */
class GetMarketAnalysisTool extends tools_1.Tool {
    constructor() {
        super(...arguments);
        this.name = 'get_market_analysis';
        this.description = 'Get market analysis and trends for real estate in a specific location. Use this to understand market conditions, pricing trends, and investment opportunities.';
    }
    async _call(location) {
        try {
            const analysis = await (0, realEstateService_1.getMarketAnalysis)(location);
            return JSON.stringify({
                success: true,
                data: analysis,
            });
        }
        catch (error) {
            return JSON.stringify({
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    }
}
/**
 * Get Property Recommendations Tool
 */
class GetPropertyRecommendationsTool extends tools_1.Tool {
    constructor() {
        super(...arguments);
        this.name = 'get_property_recommendations';
        this.description = 'Get personalized property recommendations based on location and budget. Use this to find the best properties matching specific criteria. Input format: "location,budget"';
    }
    async _call(input) {
        try {
            const [location, budgetStr] = input.split(',');
            const budget = parseInt(budgetStr.trim(), 10);
            const recommendations = await (0, realEstateService_1.getPropertyRecommendations)(location.trim(), budget);
            return JSON.stringify({
                success: true,
                data: recommendations,
                count: recommendations.length,
            });
        }
        catch (error) {
            return JSON.stringify({
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    }
}
/**
 * All tools array for agent
 */
exports.tools = [
    new GetWeatherTool(),
    new AnalyzeWeatherTrendsTool(),
    new GetWeatherForecastTool(),
    new SearchPropertiesTool(),
    new GetMarketAnalysisTool(),
    new GetPropertyRecommendationsTool(),
];
/**
 * Get tool descriptions
 */
function getToolDescriptions() {
    return exports.tools
        .map((tool) => `- **${tool.name}**: ${tool.description}`)
        .join('\n');
}
/**
 * Get tool by name
 */
function getToolByName(name) {
    return exports.tools.find((tool) => tool.name === name);
}
//# sourceMappingURL=toolService.js.map