"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatWithLLM = chatWithLLM;
exports.checkOllamaConnection = checkOllamaConnection;
/**
 * DEPRECATED: Old LLM Service
 * This file is deprecated and replaced by agentService.ts and toolService.ts
 * Kept for backward compatibility only
 */
async function chatWithLLM(_question, _conversationHistory = []) {
    throw new Error('chatWithLLM is deprecated. Use agentService.runAgent instead.');
}
async function checkOllamaConnection() {
    throw new Error('checkOllamaConnection is deprecated. Use agentService.checkOllamaConnectivity instead.');
}
//# sourceMappingURL=llmService.js.map