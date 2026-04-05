export declare const weatherTools: ({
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
    execute(args: Record<string, any>): Promise<import("../../types").ToolResult>;
} | {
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
    execute(args: Record<string, any>): Promise<import("../../types").ToolResult>;
})[];
//# sourceMappingURL=index.d.ts.map