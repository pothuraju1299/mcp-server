export declare const realEstateTools: ({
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
    execute(args: Record<string, any>): Promise<import("../../types").ToolResult>;
} | {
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
    execute(args: Record<string, any>): Promise<import("../../types").ToolResult>;
})[];
//# sourceMappingURL=index.d.ts.map