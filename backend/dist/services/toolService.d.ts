/**
 * LangChain Tool Service
 * Converts MCP tools to LangChain Tool format
 */
import { Tool } from 'langchain/tools';
/**
 * Get Current Weather Tool
 */
declare class GetWeatherTool extends Tool {
    name: string;
    description: string;
    _call(city: string): Promise<string>;
}
/**
 * Analyze Weather Trends Tool
 */
declare class AnalyzeWeatherTrendsTool extends Tool {
    name: string;
    description: string;
    _call(city: string): Promise<string>;
}
/**
 * Get Weather Forecast Tool
 */
declare class GetWeatherForecastTool extends Tool {
    name: string;
    description: string;
    _call(city: string): Promise<string>;
}
/**
 * Search Properties Tool
 */
declare class SearchPropertiesTool extends Tool {
    name: string;
    description: string;
    _call(input: string): Promise<string>;
}
/**
 * Get Market Analysis Tool
 */
declare class GetMarketAnalysisTool extends Tool {
    name: string;
    description: string;
    _call(location: string): Promise<string>;
}
/**
 * Get Property Recommendations Tool
 */
declare class GetPropertyRecommendationsTool extends Tool {
    name: string;
    description: string;
    _call(input: string): Promise<string>;
}
/**
 * All tools array for agent
 */
export declare const tools: (GetWeatherTool | AnalyzeWeatherTrendsTool | GetWeatherForecastTool | SearchPropertiesTool | GetMarketAnalysisTool | GetPropertyRecommendationsTool)[];
/**
 * Get tool descriptions
 */
export declare function getToolDescriptions(): string;
/**
 * Get tool by name
 */
export declare function getToolByName(name: string): Tool | undefined;
export {};
//# sourceMappingURL=toolService.d.ts.map