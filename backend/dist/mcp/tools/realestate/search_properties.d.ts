import { MCPTool, ToolResult } from '../../types';
/**
 * Search Properties Tool
 * Searches for real estate properties by location
 */
declare class SearchPropertiesTool implements MCPTool {
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            location: {
                type: string;
                description: string;
            };
            maxPrice: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
    execute(args: Record<string, any>): Promise<ToolResult>;
}
declare const _default: SearchPropertiesTool;
export default _default;
//# sourceMappingURL=search_properties.d.ts.map