"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const health_1 = __importDefault(require("./routes/health"));
const mcp_1 = __importDefault(require("./routes/mcp"));
const api_1 = __importDefault(require("./routes/api"));
const agentService_1 = require("./services/agentService");
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
app.use('/health', health_1.default);
app.use('/mcp', mcp_1.default);
app.use('/api', api_1.default);
// Root endpoint
app.get('/', (_req, res) => {
    res.json({
        message: 'MCP Backend Server with LangGraph Agent',
        version: '2.0.0',
        endpoints: {
            health: 'GET /health',
            chat: 'POST /api/chat',
            tools: 'POST /mcp/tools',
        },
    });
});
// Error handling
app.use((err, _req, res, _next) => {
    console.error('Error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
});
// Initialize agent and start server
async function startServer() {
    try {
        await (0, agentService_1.initializeAgent)();
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📍 Health check: GET http://localhost:${PORT}/health`);
            console.log(`💬 Chat endpoint: POST http://localhost:${PORT}/api/chat`);
            console.log(`🛠️  Tools discovery: POST http://localhost:${PORT}/mcp/tools`);
            console.log('\n✨ Ready to process queries with LangGraph Agent + MCP Tools');
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=index.js.map