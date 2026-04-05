"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAvailableTools = getAvailableTools;
exports.initializeMCPServer = initializeMCPServer;
/**
 * Define all available tools
 */
const tools = [
    {
        name: 'get_weather',
        description: 'Get current weather data for a specific city. Returns temperature, humidity, description, wind speed, and feels like temperature.',
        inputSchema: {
            type: 'object',
            properties: {
                city: {
                    type: 'string',
                    description: 'The name of the city to get weather for (e.g., "San Francisco")',
                },
            },
            required: ['city'],
        },
    },
    {
        name: 'analyze_weather_trends',
        description: 'Analyze weather trends and forecast for a city. Provides temperature analysis and trends for the next few days.',
        inputSchema: {
            type: 'object',
            properties: {
                city: {
                    type: 'string',
                    description: 'The name of the city to analyze weather trends for',
                },
            },
            required: ['city'],
        },
    },
    {
        name: 'get_weather_forecast',
        description: 'Get detailed weather forecast data for a specific city including multiple data points.',
        inputSchema: {
            type: 'object',
            properties: {
                city: {
                    type: 'string',
                    description: 'The name of the city to get forecast for',
                },
            },
            required: ['city'],
        },
    },
    {
        name: 'search_properties',
        description: 'Search for real estate properties in a specific location with optional price filtering.',
        inputSchema: {
            type: 'object',
            properties: {
                location: {
                    type: 'string',
                    description: 'The location to search for properties (e.g., "San Francisco")',
                },
                maxPrice: {
                    type: 'number',
                    description: 'Optional: Maximum price filter for properties',
                },
            },
            required: ['location'],
        },
    },
    {
        name: 'get_market_analysis',
        description: 'Get real estate market analysis for a specific location including average prices and property statistics.',
        inputSchema: {
            type: 'object',
            properties: {
                location: {
                    type: 'string',
                    description: 'The location to analyze real estate market for',
                },
            },
            required: ['location'],
        },
    },
    {
        name: 'get_property_recommendations',
        description: 'Get property recommendations based on location and budget. Returns properties sorted by size.',
        inputSchema: {
            type: 'object',
            properties: {
                location: {
                    type: 'string',
                    description: 'The location to search for property recommendations',
                },
                budget: {
                    type: 'number',
                    description: 'The budget for property search in dollars',
                },
            },
            required: ['location', 'budget'],
        },
    },
];
/**
 * List available tools
 */
function getAvailableTools() {
    return tools;
}
/**
 * Initialize MCP Server (no-op for HTTP environments)
 */
async function initializeMCPServer() {
    console.log(`✅ MCP Tools Server initialized with ${tools.length} tools`);
    console.log('📋 Available tools:');
    tools.forEach((tool) => {
        console.log(`  - ${tool.name}: ${tool.description}`);
    });
}
exports.default = { getAvailableTools, initializeMCPServer };
//# sourceMappingURL=mcpServer.js.map