# MedCRM AI: Intelligent HCP Interaction System 🏥🤖

MedCRM AI is a state-of-the-art, AI-first Customer Relationship Management module designed specifically for the life sciences and healthcare sectors. It streamlines how medical representatives log and analyze interactions with Healthcare Professionals (HCPs) using a dual-mode interface: a structured luxury form and a conversational "Neural Assistant."

---

## 💎 The Experience
- **Luxury Design System**: Built with a custom glassmorphic framework, featuring animated mesh backgrounds, glowing UI states, and precision 'Outfit' typography.
- **Neural Assistant**: A conversational AI powered by **Llama 3.3** that extracts clinical intelligence from raw meeting notes in real-time.
- **Bi-Directional Sync**: Chatting with the AI automatically populates the CRM form fields using Redux state management.

---

## 🛠️ Tech Stack

### Frontend
- **React.js**: Modern component-based architecture.
- **Redux Toolkit**: Centralized state management for real-time form-assistant synchronization.
- **Custom CSS Framework**: Premium glass-morphism and animations (Tailwind-independent for maximum stability).
- **Lucide Icons**: High-fidelity medical iconography.

### Backend
- **Python / FastAPI**: High-performance asynchronous API layer.
- **LangGraph**: Orchestrating the AI agent logic and tool-calling sequences.
- **Groq Llama 3.3 70B**: Ultra-fast, state-of-the-art LLM for entity extraction and sentiment analysis.
- **SQLAlchemy & SQLite**: Robust, relational data persistence for interaction logs.

---

## 🧠 LangGraph AI Architecture

MedCRM AI utilizes a sophisticated LangGraph agent to manage the complexity of HCP interactions. The agent functions as a "Medical Command Center" that processes natural language and decides which tools to invoke.

### Integrated Tools (5 Mandatory)
1.  **`log_interaction_tool`**: Intelligently parses raw text to extract structured clinical data (HCP name, topics, outcomes).
2.  **`edit_interaction_tool`**: Safely modifies existing records via conversational commands.
3.  **`get_hcp_info_tool`**: Fetches specialized doctor profiles and clinical history from the database.
4.  **`suggest_followup_tool`**: Analyzes doctor sentiment to generate AI-driven next best actions (e.g., MSL referral).
5.  **`analyze_sentiment_tool`**: Detects nuanced clinical sentiment (Positive/Neutral/Negative) from meeting summaries.

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+
- Groq API Key

### Backend Setup
1. Navigate to the `backend` directory.
2. Install dependencies:
   ```bash
   pip install fastapi uvicorn sqlalchemy langchain-groq langgraph python-dotenv
   ```
3. Create a `.env` file and add your key:
   ```env
   GROQ_API_KEY=your_key_here
   DATABASE_URL=sqlite:///./medcrm.db
   ```
4. Start the server:
   ```bash
   python main.py
   ```

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

---

## 📁 Project Structure
```
├── backend/
│   ├── main.py        # FastAPI endpoints & Server
│   ├── agent.py       # LangGraph Orchestration
│   ├── tools.py       # AI Agent Tools
│   ├── models.py      # Database Schema
│   └── database.py    # SQL Configuration
├── frontend/
│   ├── src/
│   │   ├── components/ # AI & Form Components
│   │   ├── store/      # Redux Logic
│   │   └── App.jsx     # Dashboard Layout
│   └── index.css      # Luxury Design System
└── README.md
```

---

## 🎯 Implementation Goals
This project was developed with a "Life Science Expert" mindset, ensuring that the technology serves the user by reducing administrative burden while maximizing clinical intelligence extraction.
