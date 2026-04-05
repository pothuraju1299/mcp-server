export type { MCPTool, ToolInputSchema, ToolResult } from '../mcp/types';
export interface WeatherData {
    temp: number;
    humidity: number;
    description: string;
    windSpeed: number;
    feelsLike: number;
    pressure: number;
}
export interface RealEstateData {
    address: string;
    price: number;
    beds: number;
    baths: number;
    sqft: number;
    type: string;
}
export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}
//# sourceMappingURL=index.d.ts.map