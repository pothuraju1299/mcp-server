"use strict";
/**
 * LangChain Agent Service
 * Implements agent with tool use for weather and real estate queries
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.runAgent = runAgent;
exports.checkOllamaConnectivity = checkOllamaConnectivity;
exports.convertToLangChainMessages = convertToLangChainMessages;
exports.initializeAgent = initializeAgent;
const ollama_1 = require("langchain/llms/ollama");
const agents_1 = require("langchain/agents");
const toolService_1 = require("./toolService");
/**
 * Initialize Ollama LLM with LangChain
 */
function initializeLLM() {
    return new ollama_1.Ollama({
        baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
        model: process.env.OLLAMA_MODEL || 'mixtral:8x7b',
    });
}
/**
 * Agent executor
 */
let agentExecutor = null;
async function createAgentExecutor() {
    const llm = initializeLLM();
    // Initialize agent with tools
    const executor = await (0, agents_1.initializeAgentExecutorWithOptions)(toolService_1.tools, llm, {
        agentType: 'zero-shot-react-description',
        maxIterations: 5,
        verbose: true,
    });
    return executor;
}
function getAgentExecutor() {
    if (!agentExecutor) {
        return createAgentExecutor();
    }
    return Promise.resolve(agentExecutor);
}
/**
 * Run the agent with a query
 */
async function runAgent(userMessage, conversationHistory = []) {
    try {
        console.log('\n--- Agent Execution Started ---');
        console.log(`💬 User: ${userMessage}`);
        const executor = await getAgentExecutor();
        console.log(`📜 History: ${conversationHistory.length} messages`);
        // Build context from conversation history
        let context = '';
        if (conversationHistory.length > 0) {
            context = conversationHistory
                .map((msg) => `${msg.role}: ${msg.content}`)
                .join('\n');
            context += '\n\n';
        }
        const fullPrompt = context + userMessage;
        // Invoke the agent
        const result = await executor.call({ input: fullPrompt });
        const response = result.output || String(result);
        console.log(`📤 Response: ${String(response).substring(0, 100)}...`);
        console.log('--- Agent Execution Complete ---\n');
        return String(response);
    }
    catch (error) {
        console.error('❌ Agent Error:', error);
        throw new Error(error instanceof Error ? error.message : 'Agent execution failed');
    }
}
/**
 * Check Ollama connectivity
 */
async function checkOllamaConnectivity() {
    try {
        console.log('🔍 Checking Ollama connectivity...');
        const llm = initializeLLM();
        // Try a simple call
        await llm.call('test connection');
        console.log('✅ Ollama is connected');
        return true;
    }
    catch (error) {
        console.error('❌ Ollama connection failed:', error);
        return false;
    }
}
/**
 * Convert chat history format (no-op for legacy compatibility)
 */
function convertToLangChainMessages(history) {
    return history;
}
/**
 * Initialize agent (preload model)
 */
async function initializeAgent() {
    try {
        console.log('🚀 Initializing agent...');
        const isConnected = await checkOllamaConnectivity();
        if (!isConnected) {
            console.warn('⚠️  Warning: Ollama not available yet');
        }
        const executor = await createAgentExecutor();
        agentExecutor = executor;
        console.log('✅ Agent initialized');
    }
    catch (error) {
        console.error('❌ Agent initialization error:', error);
    }
}
//# sourceMappingURL=agentService.js.map