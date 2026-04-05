import { MCPTool, ToolResult } from '../../types';
/**
 * Get Weather Forecast Tool
 * Provides weather forecast for the next days
 */
declare class GetWeatherForecastTool implements MCPTool {
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            city: {
                type: string;
                description: string;
            };
            days: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
    execute(args: Record<string, any>): Promise<ToolResult>;
}
declare const _default: GetWeatherForecastTool;
export default _default;
//# sourceMappingURL=get_weather_forecast.d.ts.map