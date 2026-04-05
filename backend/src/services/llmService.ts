/**
 * DEPRECATED: Old LLM Service
 * This file is deprecated and replaced by agentService.ts and toolService.ts
 * Kept for backward compatibility only
 */
export async function chatWithLLM(
  _question: string,
  _conversationHistory: Array<{ role: string; content: string }> = []
): Promise<string> {
  throw new Error('chatWithLLM is deprecated. Use agentService.runAgent instead.');
}
export async function checkOllamaConnection(): Promise<boolean> {
  throw new Error('checkOllamaConnection is deprecated. Use agentService.checkOllamaConnectivity instead.');
}
