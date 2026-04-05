"use strict";
/**
 * Direct tool executor - bypasses MCP server transport
 * Used when MCP server stdio transport is not available (like in HTTP/Express environments)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeToolDirect = executeToolDirect;
const weatherService_1 = require("./weatherService");
const realEstateService_1 = require("./realEstateService");
/**
 * Execute a tool directly without MCP server transport
 */
async function executeToolDirect(toolName, args) {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    console.log('\n🔧 MCP TOOL EXECUTION: ' + toolName);
    console.log('📝 Arguments:', JSON.stringify(args, null, 2));
    try {
        switch (toolName) {
            case 'get_weather':
                if (!apiKey) {
                    console.log('⚠️  No API Key - using mock data');
                    return {
                        success: false,
                        error: 'OPENWEATHER_API_KEY not set',
                    };
                }
                console.log('🌐 Calling: OpenWeather API');
                const weather = await (0, weatherService_1.getWeatherByCity)(args.city, apiKey);
                if (!weather) {
                    console.log('❌ API Call Failed');
                    return {
                        success: false,
                        error: `Unable to fetch weather for ${args.city}`,
                    };
                }
                console.log('✅ API Response Received');
                return {
                    success: true,
                    data: weather,
                };
            case 'analyze_weather_trends':
                if (!apiKey) {
                    console.log('⚠️  No API Key - using mock data');
                    return {
                        success: false,
                        error: 'OPENWEATHER_API_KEY not set',
                    };
                }
                console.log('🌐 Calling: OpenWeather Forecast API');
                const trends = await (0, weatherService_1.analyzeWeatherTrends)(args.city, apiKey);
                console.log('✅ API Response Received');
                return {
                    success: true,
                    data: trends,
                };
            case 'get_weather_forecast':
                if (!apiKey) {
                    console.log('⚠️  No API Key - using mock data');
                    return {
                        success: false,
                        error: 'OPENWEATHER_API_KEY not set',
                    };
                }
                console.log('🌐 Calling: OpenWeather Forecast API');
                const forecast = await (0, weatherService_1.getWeatherForecast)(args.city, apiKey);
                if (!forecast) {
                    console.log('❌ API Call Failed');
                    return {
                        success: false,
                        error: `Unable to fetch forecast for ${args.city}`,
                    };
                }
                console.log('✅ API Response Received');
                return {
                    success: true,
                    data: forecast,
                };
            case 'search_properties':
                console.log('🌐 Calling: Real Estate Database');
                const properties = await (0, realEstateService_1.searchProperties)(args.location, args.maxPrice);
                console.log(`✅ Found ${properties.length} properties`);
                return {
                    success: true,
                    data: properties,
                };
            case 'get_market_analysis':
                console.log('🌐 Calling: Market Analysis');
                const analysis = await (0, realEstateService_1.getMarketAnalysis)(args.location);
                console.log('✅ Analysis Complete');
                return {
                    success: true,
                    data: analysis,
                };
            case 'get_property_recommendations':
                console.log('🌐 Calling: Property Recommendations');
                const recommendations = await (0, realEstateService_1.getPropertyRecommendations)(args.location, args.budget);
                console.log(`✅ Found ${recommendations.length} recommendations`);
                return {
                    success: true,
                    data: recommendations,
                };
            default:
                console.log('❌ Unknown tool');
                return {
                    success: false,
                    error: `Unknown tool: ${toolName}`,
                };
        }
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.log('❌ Tool Error: ' + errorMessage);
        return {
            success: false,
            error: errorMessage,
        };
    }
}
//# sourceMappingURL=toolExecutor.js.map