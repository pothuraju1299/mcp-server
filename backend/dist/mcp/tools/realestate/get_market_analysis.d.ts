import { MCPTool, ToolResult } from '../../types';
/**
 * Get Market Analysis Tool
 * Provides real estate market analysis for a location
 */
declare class GetMarketAnalysisTool implements MCPTool {
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            location: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
    execute(args: Record<string, any>): Promise<ToolResult>;
}
declare const _default: GetMarketAnalysisTool;
export default _default;
//# sourceMappingURL=get_market_analysis.d.ts.map