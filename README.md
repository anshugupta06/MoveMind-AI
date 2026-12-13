# MoveMind AI - Smart Relocation Guide

## 🎯 Overview

**MoveMind AI** is an intelligent relocation planning system that leverages multi-agent architecture, Retrieval-Augmented Generation (RAG), and dynamic replanning to provide personalized, data-grounded recommendations for people relocating between cities in India.

Unlike traditional approaches, MoveMind AI employs **five specialized AI agents** that work together to analyze different aspects of relocation: housing, commute, budget, essential services, and moving logistics.

---

## 🌟 Key Features

### 🤖 Multi-Agent System
- **Housing Agent**: Finds localities and properties based on BHK, budget, and lifestyle preferences
- **Commute Agent**: Calculates optimal routes and travel times to workplace
- **Budget Agent**: Validates financial feasibility and estimates cost of living
- **Services Agent**: Maps essential facilities (hospitals, schools, supermarkets) within search radius
- **Moving Agent**: Creates timeline-based relocation checklist

### 📚 RAG with ChromaDB
- Real-time retrieval of locality data, transport routes, facility locations
- Grounded in actual data, not just parametric knowledge
- Semantic search with embedding-based retrieval

### 🔄 Dynamic Replanning
- Adapts when user constraints change (e.g., budget adjustment)
- Selective re-execution: only affected agents run again
- Preserves unaffected outputs using LangGraph state management

### 📊 REALM-Bench Evaluation
- Comparative evaluation of 3 approaches:
  1. Single LLM
  2. Multi-Agent (without RAG)
  3. Multi-Agent + RAG + Replanning ⭐
- LLM-as-judge scoring on 5 parameters
- Interactive charts and detailed comparisons

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend (React)                        │
│  • Interactive form with preference collection               │
│  • Real-time agent progress visualization                    │
│  • Dynamic dashboard with personalized recommendations       │
│  • REALM-Bench evaluation charts                             │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   Backend (FastAPI + LangGraph)              │
│                                                               │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐             │
│  │  Housing   │  │  Commute   │  │   Budget   │             │
│  │   Agent    │  │   Agent    │  │   Agent    │             │
│  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘             │
│        │               │               │                     │
│        └───────────────┴───────────────┘                     │
│  ┌────────────┐                  ┌────────────┐             │
│  │ Services   │                  │   Moving   │             │
│  │   Agent    │                  │   Agent    │             │
│  └─────┬──────┘                  └─────┬──────┘             │
│        │                               │                     │
│        └───────────────┬───────────────┘                     │
│                        ↓                                     │
│            ┌───────────────────────┐                         │
│            │  LangGraph Synthesis  │                         │
│            └───────────────────────┘                         │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   RAG Layer (ChromaDB)                       │
│  • Locality profiles        • Cost of living data           │
│  • Transport routes         • Facility locations            │
│  • Semantic search with embeddings                          │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+)
- **Python** (3.10+)
- **npm** or **yarn**

### Installation

#### 1. Clone the repository
```bash
cd movemind-ai
```

#### 2. Backend Setup
```bash
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your API keys (OpenAI, etc.)

# Run the backend
python main.py
```
Backend runs on `http://localhost:8000`

#### 3. Frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```
Frontend runs on `http://localhost:5173`

---

## 📋 User Input Fields

The form collects comprehensive user preferences:

### 🏙️ Cities & Location
- Current City
- Destination City
- Workplace / College Area

### 💰 Budget
- Total Monthly Budget (₹)
- Max Rent Budget (₹/month)

### 🏠 Housing Preferences
- BHK Type (1BHK, 2BHK, 3BHK, Studio)
- Furnished Type (unfurnished, semi-furnished, fully-furnished)
- Household Size (number of people)

### 📍 Location Preferences
- **Max one-way commute** (minutes)
- **Facility search radius** (km)
- **Days until move**

### 🚇 Transport & Preferences
- **Preferred Transport** (multiple selection):
  - Bus, Metro, Driving, Two-wheeler, Auto-rickshaw, Cycling, Walking
- **Lifestyle Preferences** (optional):
  - Safe neighbourhood, Walkable, Near metro, Family-friendly, Quiet, Vibrant, Pet-friendly, Vegetarian food nearby

### 🏥 Required Facilities
- Hospital, Pharmacy, Supermarket, Bank, ATM, School, Park, Gym, Restaurant, Petrol station

---

## 🎨 Frontend Features

### Real-time Agent Progress
Watch all 5 agents work in real-time with:
- Task-by-task progress for each agent
- Visual indicators of completion
- User preference context display
- Estimated time remaining

### Enhanced Dashboard
- Personalized recommendations based on your inputs
- Clear visualization of how preferences influenced results
- Agent-specific outputs (Housing, Commute, Budget, Services, Moving)
- Replan trace showing dynamic adaptation

### REALM-Bench Evaluation
- **Overview Tab**: Detailed comparison of 3 approaches
  - Architecture components
  - Strengths and limitations
  - Feature comparison matrix
- **Score Charts**: Radar and bar charts showing performance
- **Score Table**: Paper-ready comparison table
- **Generated Plans**: Side-by-side plan viewer
- **Evaluation Reasoning**: LLM's justification for scores

### Case Study Page
- Problem statement and motivation
- Three approaches explained
- System architecture deep dive
- REALM-Bench methodology

---

## 📊 REALM-Bench: 3 Approaches Compared

### 1️⃣ Single LLM
**Architecture**: One monolithic LLM handles everything

**Strengths**:
- Simple architecture
- Fast initial setup

**Weaknesses**:
- Generic, non-personalized advice
- No real-time data retrieval
- Cannot adapt to changes
- Poor constraint satisfaction

**Typical Score**: ~4-5/10

---

### 2️⃣ Multi-Agent (No RAG)
**Architecture**: 5 specialized agents coordinated by LangGraph

**Strengths**:
- Domain expertise per agent
- Better coordination
- Modular and extensible

**Weaknesses**:
- No real-world data grounding
- Relies only on parametric knowledge
- No dynamic replanning

**Typical Score**: ~6-7/10

---

### 3️⃣ Multi-Agent + RAG + Replanning ⭐ (MoveMind AI)
**Architecture**: 5 agents + ChromaDB RAG + Dynamic replanning

**Strengths**:
- Real-world data grounding
- Personalized recommendations
- Adaptive replanning
- High constraint satisfaction
- Optimal coordination

**Weaknesses**:
- More complex setup
- Higher computational cost

**Typical Score**: ~8-9/10

---

## 🧪 Running Evaluation

1. Generate a relocation plan from the **Plan** page
2. Navigate to **Evaluation** page
3. Click "Run REALM-Bench Evaluation"
4. Wait 5-10 minutes (runs all 3 approaches)
5. View results in:
   - **Overview**: Approach comparison
   - **Charts**: Visual performance metrics
   - **Table**: Paper-ready score table
   - **Plans**: Side-by-side generated plans
   - **Reasoning**: LLM evaluation justifications

---

## 🔧 Tech Stack

### Frontend
- **React 18** + **Vite**
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Recharts** for data visualization
- **Axios** for API calls
- **Lucide React** for icons

### Backend
- **FastAPI** for REST API
- **LangGraph** for agent orchestration
- **ChromaDB** for vector database
- **OpenAI** for LLM models
- **JWT** for authentication
- **Pydantic** for data validation

---

## 📝 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/google` - Google OAuth login

### Core Features
- `POST /api/relocate` - Generate relocation plan
- `POST /api/replan` - Dynamic replanning with updated constraints
- `POST /api/evaluate/export` - Run REALM-Bench evaluation

### Plans
- `GET /api/plans` - Get user's saved plans
- `GET /api/plans/{plan_id}` - Get specific plan

---

## 🎯 Key Differentiators

### RAG (Retrieval Augmented Generation)
MoveMind AI retrieves real-time data from ChromaDB including:
- Actual localities and neighborhoods
- Live transport routes and schedules
- Facility locations with ratings
- Current cost of living data

### Dynamic Replanning
When user constraints change:
1. System detects affected agents
2. Only affected agents re-execute
3. Unaffected outputs preserved via LangGraph state
4. New plan synthesized with updated + preserved data

### Multi-Agent Specialization
Each agent is an expert in its domain:
- **Housing**: Real estate knowledge, locality scoring
- **Commute**: Route optimization, transport analysis
- **Budget**: Financial validation, cost estimation
- **Services**: Facility mapping, accessibility scoring
- **Moving**: Logistics planning, timeline management

---

## 📚 Project Structure

```
movemind-ai/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AgentProgress.jsx      # Real-time agent visualization
│   │   │   ├── ApproachComparison.jsx # 3 approaches comparison
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── InputForm.jsx          # Main form with all preferences
│   │   │   ├── Dashboard.jsx          # Results dashboard
│   │   │   ├── Comparison.jsx         # REALM-Bench evaluation
│   │   │   └── CaseStudy.jsx          # Technical documentation
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── data/
│   │   │   └── indiaCities.js
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── agents/
│   │   ├── housing_agent.py
│   │   ├── commute_agent.py
│   │   ├── budget_agent.py
│   │   ├── services_agent.py
│   │   └── moving_agent.py
│   ├── graph/
│   │   ├── workflow.py               # LangGraph orchestration
│   │   └── state.py                  # Shared state management
│   ├── rag/
│   │   ├── ingest.py                 # ChromaDB data ingestion
│   │   └── retriever.py              # RAG retrieval logic
│   ├── evaluation/
│   │   ├── pipelines.py              # 3 approach implementations
│   │   └── evaluator.py              # REALM-Bench scoring
│   ├── auth.py
│   ├── main.py                       # FastAPI app
│   └── requirements.txt
└── README.md
```

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is part of a BTech Major Project.

---

## 🙏 Acknowledgments

- **LangGraph** for multi-agent orchestration
- **ChromaDB** for vector database
- **OpenAI** for LLM models
- **REALM-Bench** evaluation framework

---

## 📧 Contact

For questions or support, please reach out through the project repository.

---

**MoveMind AI** - Making relocation intelligent, one agent at a time. 🚀
