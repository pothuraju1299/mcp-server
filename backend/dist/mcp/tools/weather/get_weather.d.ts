import { MCPTool, ToolResult } from '../../types';
/**
 * Get Current Weather Tool
 * Retrieves current weather conditions for a city
 */
declare class GetWeatherTool implements MCPTool {
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            city: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
    execute(args: Record<string, any>): Promise<ToolResult>;
}
declare const _default: GetWeatherTool;
export default _default;
//# sourceMappingURL=get_weather.d.ts.map