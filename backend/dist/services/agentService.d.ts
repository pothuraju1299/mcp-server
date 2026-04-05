/**
 * LangChain Agent Service
 * Implements agent with tool use for weather and real estate queries
 */
/**
 * Run the agent with a query
 */
export declare function runAgent(userMessage: string, conversationHistory?: Array<{
    role: string;
    content: string;
}>): Promise<string>;
/**
 * Check Ollama connectivity
 */
export declare function checkOllamaConnectivity(): Promise<boolean>;
/**
 * Convert chat history format (no-op for legacy compatibility)
 */
export declare function convertToLangChainMessages(history: Array<{
    role: string;
    content: string;
}>): Array<{
    role: string;
    content: string;
}>;
/**
 * Initialize agent (preload model)
 */
export declare function initializeAgent(): Promise<void>;
//# sourceMappingURL=agentService.d.ts.map