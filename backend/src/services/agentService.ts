/**
 * LangChain Agent Service
 * Implements agent with tool use for joke queries
 */

import { Ollama } from 'langchain/llms/ollama';
import { AgentExecutor, initializeAgentExecutorWithOptions } from 'langchain/agents';
import { tools } from './toolService';


/**
 * Initialize Ollama LLM with LangChain
 */
function initializeLLM(): Ollama {
  return new Ollama({
    baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
    model: process.env.OLLAMA_MODEL || 'mixtral:8x7b',
  });
}


/**
 * Agent executor
 */
let agentExecutor: AgentExecutor | null = null;

async function createAgentExecutor(): Promise<AgentExecutor> {
  const llm = initializeLLM();

  // Initialize agent with tools
  const executor = await initializeAgentExecutorWithOptions(tools, llm, {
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
export async function runAgent(
  userMessage: string,
  conversationHistory: Array<{ role: string; content: string }> = []
): Promise<string> {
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
  } catch (error) {
    console.error('❌ Agent Error:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Agent execution failed'
    );
  }
}

/**
 * Check Ollama connectivity
 */
export async function checkOllamaConnectivity(): Promise<boolean> {
  try {
    console.log('🔍 Checking Ollama connectivity...');
    const llm = initializeLLM();

    // Try a simple call
    await llm.call('test connection');
    console.log('✅ Ollama is connected');
    return true;
  } catch (error) {
    console.error('❌ Ollama connection failed:', error);
    return false;
  }
}

/**
 * Convert chat history format (no-op for legacy compatibility)
 */
export function convertToLangChainMessages(
  history: Array<{ role: string; content: string }>
): Array<{ role: string; content: string }> {
  return history;
}

/**
 * Initialize agent (preload model)
 */
export async function initializeAgent(): Promise<void> {
  try {
    console.log('🚀 Initializing agent...');
    const isConnected = await checkOllamaConnectivity();

    if (!isConnected) {
      console.warn('⚠️  Warning: Ollama not available yet');
    }

    const executor = await createAgentExecutor();
    agentExecutor = executor;
    console.log('✅ Agent initialized');
  } catch (error) {
    console.error('❌ Agent initialization error:', error);
  }
}

