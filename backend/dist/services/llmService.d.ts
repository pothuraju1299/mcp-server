/**
 * DEPRECATED: Old LLM Service
 * This file is deprecated and replaced by agentService.ts and toolService.ts
 * Kept for backward compatibility only
 */
export declare function chatWithLLM(_question: string, _conversationHistory?: Array<{
    role: string;
    content: string;
}>): Promise<string>;
export declare function checkOllamaConnection(): Promise<boolean>;
//# sourceMappingURL=llmService.d.ts.map