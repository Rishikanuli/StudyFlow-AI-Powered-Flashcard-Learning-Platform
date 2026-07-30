# 🌟 StudyFlow – AI-Powered Flashcard Learning Platform.

**StudyFlow** is a modern, full-stack, AI-driven study companion and interactive flashcard platform. Designed around the principles of active recall, confidence rating, and personalized learning, StudyFlow utilizes an intelligent AI engine to generate customized flashcards on any educational topic in seconds—eliminating manual note-taking overhead and keeping students engaged.

---

# 📸 Application Screenshots

## 🏠 Home Page

![Home Page](screenshots/home.png)

The landing page introduces the AI-Powered Medical Diagnosis System, highlighting its purpose, key features, and navigation.

---

## 🩺 Disease Prediction

![Prediction Page](screenshots/prediction-page.png)

Users enter symptoms and medical details to generate an AI-powered disease prediction.

---

## 📊 Prediction Result

![Prediction Result](screenshots/prediction-result.png)

Displays the predicted disease, confidence score, possible causes, recommendations, and next steps.

---

## 📈 Overall Dashboard

![Dashboard](screenshots/overall-dashboard.png)

Provides an overview of predictions, statistics, and system information.

---

## 📜 Prediction History

![History](screenshots/history.png)

Displays previously generated diagnoses for easy reference.

---

## ℹ️ About the Project

![About](screenshots/about.png)

Information about the project, technologies used, and objectives.

---

## ✅ Do's and ❌ Don'ts

![Do's and Don'ts](screenshots/do-and-donts.png)

Guidelines for using the application responsibly and understanding its limitations.

---

## 🔄 System Workflow

![Workflow](screenshots/workflow.png)

Illustrates the complete flow:
User Input → Data Validation → ML Model → Disease Prediction → Results & Recommendations

---


## ✨ Features

- 📂 **Deck Management:** Create, view, filter, and delete custom study decks.
- 🤖 **AI Flashcard Generator:** Instantly generate syllabus-aligned flashcards on any topic (e.g., JavaScript, History, Python, Quantum Computing) via Pollinations AI LLM integration.
- 🎓 **Level-Calibrated Card Creation:** Tailor AI output to target student levels:
  - **School Kid:** Simple, engaging definitions and fundamental concepts.
  - **Undergraduate:** Academically rigorous details, syntax, and key explanations.
  - **Working Professional:** Real-world applications, trade-offs, and advanced logic scenarios.
- 🧠 **Active Recall & Spaced Reviewing:** Rate cards using interactive confidence indicators (🟢 Easy, 🔵 Medium, 🔴 Hard).
- 🔄 **Deduplication Engine:** Automatically screens newly generated cards against the user's existing database to ensure zero duplicate questions.
- 📊 **Dynamic Progress & Session Reset:** Track studied card percentages live, with single-click session resets to start fresh anytime.
- 🛡️ **JWT Authentication:** Secure user signup, login, and session persistence powered by OAuth2 Bearer tokens and bcrypt password hashing.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React (v19) + Vite
- **Routing:** React Router DOM (v7)
- **Icons:** Lucide React
- **Styling:** Vanilla CSS (Modern Slate & Emerald Design System, Glassmorphic UI)

### Backend
- **Framework:** FastAPI (Python 3.9+)
- **ASGI Server:** Uvicorn
- **ORM:** SQLAlchemy (v2.0+)
- **Validation:** Pydantic (v2.0+)
- **Security:** PyJWT, Passlib with Bcrypt

### Machine Learning / AI
- **LLM Engine:** Pollinations AI LLM API (`https://text.pollinations.ai`)
- **Fallback Engine:** Custom Rule-Based Generator with Template Interpolation & Regex JSON Parser

### Database
- **Database:** SQLite (with automatic schema inspection & dynamic migrations)

### Tools
- **Build Tool:** Vite
- **Package Managers:** npm, pip
- **Linting:** ESLint

---

## 🏗️ Project Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Client Layer                       │
│           React 19 SPA (Vite) + Lucide React            │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼ REST API (HTTP / JSON + JWT Bearer)
┌─────────────────────────────────────────────────────────┐
│                      Server Layer                       │
│                FastAPI REST Controllers                 │
│         (/api/auth, /api/decks, /api/cards, /api/ai)   │
└──────────────┬────────────────────────────┬─────────────┘
               │                            │
               ▼ SQLAlchemy ORM             ▼ HTTP GET (JSON)
┌──────────────────────────────┐ ┌─────────────────────────┐
│       Database Layer         │ │     AI Model Layer      │
│      SQLite Database         │ │ Pollinations AI LLM     │
│ (users, decks, flashcards)   │ │  + Fallback Rule Engine │
└──────────────────────────────┘ └─────────────────────────┘
```

---

## 🔄 Workflow

```
User
  ↓
Register / Login Page
  ↓
JWT Authentication Token Issued
  ↓
Dashboard (View Active Decks & Progress)
  ↓
Create Deck (Manual OR AI Generation)
  ↓
Input AI Prompt & Target Level (School / Undergrad / Professional)
  ↓
Backend FastAPI AI Router Called
  ↓
Deduplication Check Against Database
  ↓
Pollinations AI Engine Request / Fallback Generator Triggered
  ↓
Generated Flashcards Saved to Database
  ↓
Enter Interactive Study Room
  ↓
Flip Card to Reveal Answer
  ↓
Rate Recall Confidence (Easy / Medium / Hard)
  ↓
Submit Confirmation Modal
  ↓
Review Session Analytics & Summary
```

---

## ⚙️ How It Works

1. **Authentication:** The user logs in or registers. FastAPI verifies credentials using Bcrypt and issues a JWT token.
2. **AI Flashcard Generation:** When a user requests cards on a subject:
   - FastAPI gathers existing card prompts for that user to prevent duplicate questions.
   - A structured prompt containing constraints, target level, and JSON formatting instructions is sent to the **Pollinations AI API**.
   - If the external API times out or fails, the backend seamlessly switches to an internal **Rule-Based Fallback Generator** without interrupting the user experience.
3. **Storage:** Standardized card objects (`front`, `back`, `difficulty`) are stored in SQLite via SQLAlchemy.
4. **Study & Recall Loop:** In the frontend study room:
   - Cards are displayed as 3D flip-cards.
   - Users view the question, flip to read the answer, and mark their recall level (`easy`, `medium`, or `hard`).
   - Active recall states and studied metrics update dynamically, providing instant visual feedback.

---

## 📂 Folder Structure

```
AI-Powered Flashcard/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── auth.py              # Password hashing & JWT helpers
│   │   ├── config.py            # Environment configuration
│   │   ├── crud.py              # SQLAlchemy database query operations
│   │   ├── database.py          # Database session setup & engine creation
│   │   ├── main.py              # FastAPI application entry point & CORS
│   │   ├── models.py            # SQLAlchemy database models (User, Deck, Flashcard)
│   │   ├── schemas.py           # Pydantic data validation schemas
│   │   └── routers/
│   │       ├── ai.py            # AI card generation router & fallback engine
│   │       ├── auth.py          # Signup, login, & user info endpoints
│   │       ├── cards.py         # Flashcard CRUD & review endpoints
│   │       └── decks.py         # Deck CRUD endpoints
│   ├── .gitignore
│   ├── requirements.txt         # Python backend dependencies
│   └── studyflow.db             # Local SQLite database
│
├── frontend/
│   ├── public/                  # Static assets & favicon
│   ├── src/
│   │   ├── assets/              # App images and logos
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # React Context for authentication state
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx    # Decks overview & AI modal
│   │   │   ├── DeckDetails.jsx  # Deck view & card list
│   │   │   ├── Login.jsx        # Login page
│   │   │   ├── Register.jsx     # Registration page
│   │   │   └── StudyPage.jsx    # Interactive flashcard study room
│   │   ├── services/
│   │   │   └── api.js           # Axios API client wrapper
│   │   ├── App.css              # Custom component styles
│   │   ├── App.jsx              # Main App router & Protected Routes
│   │   ├── index.css            # Design system tokens & global styling
│   │   └── main.jsx             # React entry point
│   ├── index.html
│   ├── package.json             # Frontend dependencies & scripts
│   └── vite.config.js           # Vite development server configuration
│
├── screenshots/                 # Application preview screenshots
├── .gitignore                   # Master repository gitignore
└── README.md                    # Project documentation
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v18.0 or higher)
- **Python** (v3.9 or higher)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/AI-Powered-Flashcard.git
cd AI-Powered-Flashcard
```

### 2. Set Up the Backend
```bash
cd backend

# Create a virtual environment
python -m venv .venv

# Activate the virtual environment
# On Windows:
.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Start the FastAPI development server
uvicorn app.main:app --reload --port 8000
```
> The API server will run at `http://localhost:8000`. API documentation is available at `http://localhost:8000/docs`.

### 3. Set Up the Frontend
Open a new terminal window:
```bash
cd frontend

# Install Node dependencies
npm install

# Start the Vite development server
npm run dev
```
> The application UI will be accessible at `http://localhost:5173`.

---

## 📡 API Endpoints

### 🔐 Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|:---:|
| `POST` | `/api/auth/register` | Create a new user account | ❌ |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token | ❌ |
| `GET` | `/api/auth/me` | Fetch currently logged-in user profile | ✅ |

### 📂 Decks (`/api/decks`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|:---:|
| `GET` | `/api/decks` | Get all decks owned by current user | ✅ |
| `POST` | `/api/decks` | Create a new flashcard deck | ✅ |
| `DELETE` | `/api/decks/{deck_id}` | Delete a specific deck and all its cards | ✅ |

### 🎴 Flashcards (`/api/cards` & `/api/decks/{deck_id}/cards`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|:---:|
| `GET` | `/api/decks/{deck_id}/cards` | Retrieve all cards in a deck | ✅ |
| `POST` | `/api/decks/{deck_id}/cards` | Manually add a new card to a deck | ✅ |
| `DELETE` | `/api/cards/{card_id}` | Delete a specific flashcard | ✅ |
| `POST` | `/api/cards/{card_id}/review` | Submit study recall rating for a card | ✅ |

### 🤖 AI Generation (`/api/decks/{deck_id}/generate-ai` & `/generate`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|:---:|
| `POST` | `/api/decks/{deck_id}/generate-ai` | Generate AI cards and save directly to a deck | ✅ |
| `POST` | `/generate` | Generate standalone preview cards (in-memory) | ❌ |

---

## 🤖 Machine Learning & AI Generation Engine

### Data & Generation Source
- **Primary Source:** Real-time generation powered by the Pollinations AI LLM engine.
- **Fallback Engine:** Template-based generation pool pre-configured for programming (JavaScript, Python, React, HTML) and adaptable generic topic cards.

### Preprocessing & Input Sanitization
- Prompt strings are trimmed and sanitized.
- Academic target levels (`school_kid`, `undergraduate`, `professional`) are expanded into detailed prompt instructions.
- User's database is queried for pre-existing questions to enforce strict deduplication.

### Generation & Parsing Pipeline

```
User Input (Topic, Count, Level)
              ↓
  Query User's Database for Existing Question Fronts
              ↓
  Construct Strict JSON-Enforced Prompt
              ↓
  Request Pollinations AI LLM API (6s Timeout Limit)
              ↓
  ┌───────────────────────────┴───────────────────────────┐
  ▼ Success                                               ▼ Timeout / Error
  Parse Raw JSON / Regex Extractor                        Trigger Local Fallback Generator
  ↓                                                       ↓
  Deduplicate against database                            Interpolate template parameters
  ↓                                                       ↓
  Save New Cards to Database                              Save New Cards to Database
```

### Evaluation & Reliability Metrics
- **Response Safety:** 6-second HTTP request timeout ensures application responsiveness.
- **Output Integrity:** Dynamic multi-stage JSON parser (handles markdown fences, JSON array objects, and single-quoted Python representations).
- **Deduplication Rate:** 100% deduplication guaranteed against existing user cards.

---

## 📖 Usage Guide

1. **Sign Up:** Register an account at `http://localhost:5173/register`.
2. **Create a Deck:**
   - On the Dashboard, click **Create New Deck** or **Generate with AI**.
   - Input your desired topic (e.g. *Data Structures*, *Cell Biology*, or *World War II*).
   - Select your target learning level (**Beginner**, **Intermediate**, or **Advanced**).
   - Click **Generate Flashcards**.
3. **Study Cards:**
   - Click **Start Study Session** on any deck.
   - Click on the flashcard to flip it and reveal the answer.
   - Select your confidence rating (**Easy**, **Medium**, or **Hard**).
4. **Track Progress:**
   - View your real-time completion percentage.
   - Click **Complete Session** to view your study summary or click **Reset Progress** to practice again.

---

## ✅ Do's

✔ **Do** provide specific, clear topics for AI generation for higher-quality flashcards.  
✔ **Do** use confidence ratings honestly to reinforce spaced recall.  
✔ **Do** use the application as a supplementary active-recall learning tool.  
✔ **Do** reset study sessions when preparing for a fresh revision cycle.

---

## ❌ Don'ts

✘ **Do not** use extremely long or nonsensical strings as AI generation prompts.  
✘ **Do not** share your secret JWT keys in public repositories.  
✘ **Do not** rely solely on generated flashcards without verifying specialized academic sources.  
✘ **Do not** commit your SQLite database file (`studyflow.db`) to version control.

---

## ⚠️ Limitations

- **Free LLM Rate Limits:** The public Pollinations AI endpoint may occasionally experience high traffic, in which case StudyFlow seamlessly switches to the local fallback engine.
- **SQLite Concurrency:** SQLite is ideal for development and single-user instances. For high-concurrency production workloads, PostgreSQL is recommended.

---

## 🔮 Future Enhancements

- 📈 **Interactive Learning Analytics:** Charts (using Recharts or Chart.js) tracking mastery curves over 30 days.
- 🌐 **Multi-Language Support:** Generate flashcards in multiple languages.
- 📄 **Export & Import:** Support for exporting decks to PDF and CSV formats.
- 🔁 **Anki / SM-2 Spaced Repetition Algorithm:** Schedule card reviews based on user performance.
- 📱 **Mobile Companion App:** Build a mobile interface using React Native or Capacitor.
- 🔒 **OAuth2 Social Sign-In:** Google & GitHub single sign-on integration.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📜 License

Distributed under the **MIT License**. See `LICENSE` for more information.


