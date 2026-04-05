# MCP Server - Weather & Real Estate Chat

**✅ REFACTORED & OPTIMIZED** - Clean, minimal code using React Query & Zustand (Native Fetch API)

**⚠️ IMPORTANT: This is the ONLY documentation file. Update ONLY this file for any changes.**

---

## 📌 DOCUMENTATION RULE

**✅ ALWAYS:** Update this README.md file for any changes
**❌ NEVER:** Create new documentation files
**✅ ALWAYS:** Keep all context here
**✅ ALWAYS:** Maintain this file as single source of truth

---

## Quick Start (3 Commands)

```bash
# Terminal 1
ollama serve

# Terminal 2 - WITH AUTO-RESTART (Recommended)
cd backend && npm run dev

# Terminal 2 - Alternative (without auto-restart)
cd backend && npm run dev:watch

# Terminal 3
cd frontend && npm run dev

# Browser
http://localhost:3000
```

**Note**: Backend runs with `nodemon` for automatic restart on file changes. Any changes to `src/` files will automatically restart the server.

---

## What It Is

- **MCP Server** (Port 3001): Backend providing tools (get_weather, get_real_estate)
- **Frontend** (Port 3000): Interactive chatbox, real-time messaging
- **Ollama** (Port 11434): Mixtral:8x7b local LLM
- **Flow**: User → Frontend → Backend MCP Server → Ollama → Response

---

## Architecture

```
USER (Browser)
  ↓ Types question
FRONTEND (3000)
  ↓ POST /api/chat {question, history}
BACKEND (3001) - MCP Server
  ├─ Intent detection (weather/real estate/general)
  ├─ Tool invocation (get_weather, get_real_estate)
  ├─ Live data fetch
  ├─ Prompt building with context
  ↓ Calls
OLLAMA (11434) - Mixtral:8x7b
  ├─ Process with context + data
  ├─ Generate response
  ↓ Returns
BACKEND
  ↓ {answer, sources}
FRONTEND
  ↓ Display to user
```

---

## Key Concepts

### MCP (Not REST)
- **Tools**: get_weather(city), get_real_estate(location), analyze_intent()
- **Data Provider**: Backend returns raw data, not processed responses
- **Frontend Orchestration**: Frontend controls tool invocation
- **Live Data**: Fresh fetch each request, not cached

### Context Preservation
- Full conversation history sent with each query
- Backend understands context automatically
- Follow-ups work without repeating location

### Example Flow
```
User: "Weather in Boston?"
→ Backend: Intent=WEATHER, Entity=Boston
→ Fetch: Boston weather data
→ Ollama: Generate response with data
→ User sees: Real-time weather ✅

User: "What about housing?"
→ Backend: Intent=REAL_ESTATE, Entity=Boston (from history!)
→ Fetch: Boston real estate data
→ User sees: Context-aware answer ✅
```

---

## API Endpoints

### POST /api/chat
```json
Request:
{
  "question": "What's the weather in Boston?",
  "conversationHistory": [
    {"role": "user", "content": "..."},
    {"role": "assistant", "content": "..."}
  ]
}

Response:
{
  "answer": "Boston has clear skies, 72°F...",
  "sources": ["Weather API", "Real Estate Market Data"]
}
```

### GET /api/health
```json
Response:
{
  "status": "ok",
  "timestamp": "2026-04-03T...",
  "ollama": "connected"
}
```

---

## Configuration

### Backend (.env)
```env
PORT=3001
OLLAMA_BASE_URL=http://localhost:11434
OPENWEATHER_API_KEY=          # Optional
NODE_ENV=development
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## Testing

```bash
# Health check
curl http://localhost:3001/api/health

# Weather query
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "Weather in Miami?"}'

# Context test
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What about housing?",
    "conversationHistory": [
      {"role": "user", "content": "Weather in Miami?"},
      {"role": "assistant", "content": "Miami has..."}
    ]
  }'

# Full test
./test_api.sh
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port already in use | `lsof -i :PORT \| tail -1 \| awk '{print $2}' \| xargs kill -9` |
| Ollama not connected | `ollama serve` in new terminal |
| Frontend not updating | `cd frontend && rm -rf .next && npm run dev` |
| Backend errors | `cd backend && rm -rf node_modules dist && npm install && npm run dev` |

---

## Project Structure

```
mcp server/
├── README.md                  ← ONLY documentation file
├── backend/
│   ├── src/
│   │   ├── index.ts          # Server
│   │   ├── routes/chat.ts    # Endpoints
│   │   ├── services/         # Business logic
│   │   └── types/
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   └── components/ChatInterface.tsx
│   └── .env.local
├── start.sh                   # Start script
└── test_api.sh               # Test script
```

---

## Features Implemented

✅ MCP Server (tools, not endpoints)  
✅ Real-time interactive chatbox  
✅ Live data injection (weather, real estate)  
✅ Conversation context preservation  
✅ Intent detection & routing  
✅ Ollama integration (Mixtral:8x7b)  
✅ Error handling & validation  
✅ Status indicators  
✅ Full conversation history  

---

## Development Commands

```bash
# Build backend
cd backend && npm run build

# Type check
cd backend && npm run ts-check

# Production
cd backend && npm run build && npm start
```

---

## Performance

- First response: 10-30 seconds (model loading)
- Subsequent: 5-10 seconds
- Status check: <1 second
- Model size: ~26GB (Mixtral:8x7b)

---

## Environment

- Node.js 18+
- Ollama (local)
- Mixtral:8x7b model
- GPU recommended (optional)

---

## Ports

| Service | Port |
|---------|------|
| Ollama | 11434 |
| Backend | 3001 |
| Frontend | 3000 |

---

## Summary

✅ Backend IS MCP Server (provides tools, not endpoints)  
✅ Frontend is smart orchestrator (calls tools)  
✅ Local LLM processes with context & data  
✅ Live data fetched each request  
✅ Context preserved across conversation  
✅ Real-time, interactive experience  

---

## Verification - Check Backend Logs

### How to Verify UI is Connected to Backend MCP Server

**Check Terminal 2 (Backend Logs) for:**

```
============================================================
🚀 MCP SERVER STARTED
============================================================
🌐 Backend running on http://localhost:3001
📚 API Documentation:
   - POST /api/chat - Send chat messages with context
   - GET /api/health - Check server and Ollama status

🔗 Frontend should connect to: http://localhost:3001
⚠️  Make sure Ollama is running: ollama serve
============================================================
```

### When Frontend Sends Query, Look for Backend Logs:

```
────────────────────────────────────────────────────────────
📥 INCOMING REQUEST - POST /api/chat
────────────────────────────────────────────────────────────
👤 User Question: "What's the weather in Boston?"
📜 Conversation History: 0 messages

✅ Request validation passed
🔄 Processing with MCP Server...

  📋 MCP SERVER PROCESSING
  ───────────────────────────────────────────────────────
  1️⃣  Intent Detection:
     • Type: WEATHER
     • Entity: Boston
  2️⃣  Data Injection:
     • Context Type: WEATHER
     • Data Preview: Current conditions: Clear skies...
  3️⃣  Building Prompt:
     • Total Messages: 1
     • Current Question: "What's the weather in Boston?"
     • Previous Context: 0 messages included
  4️⃣  Calling Local LLM:
     • Model: Mixtral:8x7b
     • URL: http://localhost:11434
     • Status: Generating response...
  5️⃣  Response Generated:
     • Length: 245 characters
     • Preview: "Boston has clear skies, 72°F..."
  ───────────────────────────────────────────────────────

✅ Response generated
📤 Sending response: "Boston has clear skies..."
────────────────────────────────────────────────────────────
```

### Test Flow in UI

1. **Open Frontend**: http://localhost:3000
2. **Check Status Indicators**: 
   - 🟢 Backend LLM Connected
   - 🔵 Local LLM Available
3. **Type Query**: "What's the weather in Boston?"
4. **Watch Backend Logs**: Should show:
   - Request received
   - Intent: WEATHER
   - Data injected: Boston weather
   - LLM called
   - Response generated
5. **See UI Response**: "Boston has clear skies, 72°F..."

### Code Does This Exactly:

✅ **Frontend (Port 3000)**:
- Takes user input
- Sends: `POST /api/chat` with question + conversation history
- Calls: `http://localhost:3001/api/chat`
- Receives: Response from backend
- Shows console logs in browser DevTools

✅ **Backend (Port 3001) - MCP Server**:
- Receives request
- Detects intent (weather/real estate/general)
- Extracts entity (city name, location)
- Calls appropriate tool (get_weather, get_real_estate)
- Fetches LIVE data
- Builds prompt with data + context
- Calls Ollama (Port 11434)
- Returns response to frontend

✅ **Ollama (Port 11434)**:
- Receives prompt with real data
- Processes with context
- Generates response
- Returns to backend

✅ **Frontend (Port 3000)**:
- Optionally summarizes with local Ollama
- Displays response
- Preserves conversation history

### Key Verification Points

| Check | Location | What to Look For |
|-------|----------|------------------|
| Connection | Browser DevTools Console | No CORS errors, requests to :3001 |
| Backend Logs | Terminal 2 | Incoming requests, intent detection |
| Data Injection | Terminal 2 | "Context Type:" showing WEATHER or REALESTATE |
| LLM Call | Terminal 2 | "Calling Local LLM" with response |
| Response | UI | Message appears with real data |

---

## Update Instructions

**⚠️ This is the ONLY source of truth for implementation.**

When changes are made:
1. Update this README.md immediately
2. Keep sections organized
3. Use minimal words (watch token usage)
4. Keep all context intact
5. Don't create new documentation files
6. Keep sections in this order

---

**Status**: ✅ Complete  
**Last Updated**: April 3, 2026  
**Ready**: YES

🚀 Open http://localhost:3000 and start chatting!
🔍 Watch Terminal 2 for detailed backend logs!
