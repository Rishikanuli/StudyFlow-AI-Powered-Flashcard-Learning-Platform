<div align="center">

  <img src="assets/logo.png" alt="StudyFlow Logo" width="120" height="120" />

  # 🌟 StudyFlow – AI-Powered Flashcard Learning Platform

  **Master Any Subject 10x Faster with Level-Calibrated AI Flashcards & Active Recall**

  [![Python](https://img.shields.io/badge/Python-3.9%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
  [![FastAPI](https://img.shields.io/badge/FastAPI-0.110%2B-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
  [![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
  [![Vite](https://img.shields.io/badge/Vite-6.0%2B-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![SQLite](https://img.shields.io/badge/SQLite-3.0-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
  [![Status](https://img.shields.io/badge/Status-Active%20%2F%20Maintained-brightgreen?style=for-the-badge)](#)
  [![Stars](https://img.shields.io/github/stars/Rishikanuli/StudyFlow-AI-Powered-Flashcard-Learning-Platform?style=for-the-badge&logo=github)](https://github.com/Rishikanuli/StudyFlow-AI-Powered-Flashcard-Learning-Platform/stargazers)
  [![Forks](https://img.shields.io/github/forks/Rishikanuli/StudyFlow-AI-Powered-Flashcard-Learning-Platform?style=for-the-badge&logo=github)](https://github.com/Rishikanuli/StudyFlow-AI-Powered-Flashcard-Learning-Platform/network/members)

</div>

---

## 🖼️ Hero Banner

<div align="center">
  <img src="assets/banner.png" alt="StudyFlow Hero Banner" width="100%" />
</div>

---

## 📑 Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Key Features](#2-key-features)
- [3. Screenshots & UI Demonstration](#3-screenshots--ui-demonstration)
- [4. Folder Structure](#4-folder-structure)
- [5. System Architecture](#5-system-architecture)
- [6. Workflow Diagram](#6-workflow-diagram)
- [7. Database Design (ER Diagram)](#7-database-design-er-diagram)
- [8. Installation & Setup Guide](#8-installation--setup-guide)
- [9. Environment Variables](#9-environment-variables)
- [10. API Endpoints Documentation](#10-api-endpoints-documentation)
- [11. Technology Stack](#11-technology-stack)
- [12. Security Architecture](#12-security-architecture)
- [13. Performance Highlights](#13-performance-highlights)
- [14. Future Improvements](#14-future-improvements)
- [15. Contributing Guidelines](#15-contributing-guidelines)
- [16. License](#16-license)
- [17. Author & Contact](#17-author--contact)
- [18. Support & Star Section](#18-support--star-section)

---

## 1. Project Overview

### 💡 Why StudyFlow Was Built
Traditional learning methods often rely on passive re-reading, which results in poor long-term memory retention. While flashcards are scientifically proven to enhance learning via **active recall**, manually writing flashcards is extremely time-consuming and tedious.

**StudyFlow** bridges this gap by merging state-of-the-art Generative AI with intuitive card management. It empowers learners to turn complex subjects into syllabus-aligned, level-calibrated flashcards in seconds.

### ❓ Problem Statement
- **Time-Consuming Card Creation:** Students spend hours typing or writing flashcards instead of actively studying.
- **One-Size-Fits-All Explanations:** Traditional tools lack the ability to adapt study materials to different educational levels (e.g., simplified explanations for beginners vs. technical depth for professionals).
- **Repetitive Content:** Duplicate questions clutter study sets, leading to inefficient review sessions.
- **Fragmented User Experience:** Existing study apps often lack clean authentication, progress tracking, and intuitive feedback loops in a unified interface.

### ✅ The StudyFlow Solution
StudyFlow provides a unified, full-stack, AI-powered ecosystem where users can:
1. **Generate Custom Decks instantly** on any academic or technical topic using Pollinations AI LLM integration and an internal rule-based fallback engine.
2. **Calibrate Complexity Levels** dynamically tailored to **School Kid**, **Undergraduate**, or **Working Professional** standards.
3. **Prevent Duplicate Questions** using an automated deduplication engine that compares newly generated prompts against all existing cards stored in the database for the active user.
4. **Practice Active Recall** using an interactive 3D card study room with real-time confidence scoring (**Easy**, **Medium**, **Hard**) and interval mastery calculations.
5. **Manage Decks Securely** with JWT-protected user sessions and SQLite database persistence via SQLAlchemy ORM.

### 🎯 Target Users
- 🎓 **Students (K-12 & University):** Prepare for exams, quizzes, and board tests faster.
- 💻 **Software Engineers & Tech Professionals:** Master technical concepts, API docs, system design, and interview prep.
- 🔬 **Researchers & Self-Learners:** Quickly digest new domain topics into bite-sized, reviewable cards.
- 🏫 **Educators & Tutors:** Generate supplementary review materials for students in seconds.

---

## 2. Key Features

| Feature | Description | Icon | Status | Location |
| :--- | :--- | :---: | :---: | :--- |
| **AI Flashcard Generation** | Generates topic-specific flashcards via Pollinations AI LLM API with fallback rules. | 🤖 | ✅ Implemented | `backend/app/routers/ai.py` |
| **Level-Calibrated Output** | Adjusts card depth for **School Kid**, **Undergraduate**, or **Working Professional**. | 🎓 | ✅ Implemented | `backend/app/schemas.py`, `ai.py` |
| **Automated Deduplication** | Screens generated card prompts against user's existing cards to prevent duplicates. | 🔄 | ✅ Implemented | `backend/app/routers/ai.py` |
| **JWT Authentication** | Secure signup, login, and session persistence via OAuth2 Bearer & Bcrypt hashing. | 🔒 | ✅ Implemented | `backend/app/auth.py`, `frontend/src/context/AuthContext.jsx` |
| **Deck CRUD Operations** | Create, view, filter, sort, and cascade-delete flashcard decks. | 📚 | ✅ Implemented | `backend/app/routers/decks.py`, `frontend/src/pages/Dashboard.jsx` |
| **Interactive 3D Study Room** | Randomized 3D flip card room with progress bars and session resets. | 🧠 | ✅ Implemented | `frontend/src/pages/StudyPage.jsx` |
| **Recall Feedback & Mastery** | Rate card difficulty (**Easy**, **Medium**, **Hard**) to trigger backend review calculations. | 📈 | ✅ Implemented | `backend/app/routers/cards.py`, `frontend/src/pages/StudyPage.jsx` |
| **Standalone AI Generator** | Public endpoint to generate in-memory flashcard sets without database writes. | ⚡ | ✅ Implemented | `backend/app/routers/ai.py` |
| **Responsive Glassmorphism UI** | Modern Slate & Emerald CSS design system built with React 19 & Lucide icons. | 📱 | ✅ Implemented | `frontend/src/index.css`, `frontend/src/App.css` |
| **Auto Database Migration** | Automatic schema column inspection and creation on server startup. | 🗄️ | ✅ Implemented | `backend/app/main.py` |

---

## 3. Screenshots & UI Demonstration

### 🏠 Home Page
![Home Page](screenshots/home.png)
*Landing view providing an overview of StudyFlow's capabilities and navigation pathways.*

---

### 🔑 Login Page
![Login](screenshots/login.png)
*Secure login portal with JWT Bearer token retrieval and stateful error feedback.*

---

### 📝 Register Page
![Register](screenshots/register.png)
*User registration form with instant client-side password length validation and auto-login.*

---

### 📈 User Dashboard
![Dashboard](screenshots/dashboard.png)
*Central dashboard displaying active study decks, total card counts, search filters, and sorting controls.*

---

### 🤖 AI Flashcard Generator
![AI Flashcard Generator](screenshots/ai-generator.png)
*Modal interface to input topic prompts, select card counts (1-15), and set audience level calibration.*

---

### 📚 Deck Details
![Deck Details](screenshots/deck-details.png)
*Comprehensive deck management page supporting manual card creation, AI generation, and card deletion.*

---

### 🧠 Interactive Study Mode
![Study Mode](screenshots/study-mode.png)
*3D flip-card study room with active recall confidence buttons (Easy, Medium, Hard) and progress tracking.*

---

### 📱 Responsive Mobile View
![Mobile View](screenshots/mobile-view.png)
*Mobile-optimized layout ensuring seamless study sessions across smartphones and tablets.*

---

### 🗄️ Database Schema Diagram
![Database Schema](screenshots/database-schema.png)
*Entity relationship diagram illustrating Users, Decks, and Flashcards tables with cascade rules.*

---

### 📑 OpenAPI Swagger Documentation
![Swagger API Docs](screenshots/swagger.png)
*Interactive FastAPI Swagger UI available at `/docs` for API endpoint testing.*

---

## 4. Folder Structure

```
StudyFlow/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── auth.py              # Password hashing (Bcrypt) & JWT creation/decoding
│   │   ├── config.py            # Pydantic Settings & environment defaults
│   │   ├── crud.py              # SQLAlchemy database queries (Users, Decks, Cards)
│   │   ├── database.py          # SQLite engine & SessionLocal initialization
│   │   ├── main.py              # FastAPI app setup, CORS, route mounting, & auto-migration
│   │   ├── models.py            # SQLAlchemy ORM models (User, Deck, Flashcard)
│   │   ├── schemas.py           # Pydantic schemas for request validation & responses
│   │   └── routers/
│   │       ├── __init__.py
│   │       ├── ai.py            # Pollinations AI integration, fallback engine, & standalone endpoint
│   │       ├── auth.py          # Auth endpoints (/register, /login, /me)
│   │       ├── cards.py         # Flashcard endpoints (get, create, delete, review)
│   │       └── decks.py         # Deck endpoints (get, create, delete)
│   ├── .env.example             # Backend environment variable template
│   ├── .gitignore
│   ├── requirements.txt         # Python backend dependencies
│   └── studyflow.db             # Local SQLite database file
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/              # Branding graphics and SVGs (hero.png, react.svg, vite.svg)
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # React Context for authentication & token persistence
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx    # User dashboard & deck overview
│   │   │   ├── DeckDetails.jsx  # Deck view & card management (Manual & AI)
│   │   │   ├── Login.jsx        # Login page component
│   │   │   ├── Register.jsx     # Registration page component
│   │   │   └── StudyPage.jsx    # Interactive 3D flip card study room
│   │   ├── services/
│   │   │   └── api.js           # Centralized Fetch wrapper with JWT injection
│   │   ├── App.css              # Custom layout & component styles
│   │   ├── App.jsx              # Main routing & protected route guards
│   │   ├── index.css            # Design tokens, CSS variables, & responsive grid rules
│   │   └── main.jsx             # React entry point
│   ├── .env.example             # Frontend environment variable template
│   ├── .gitignore
│   ├── index.html               # Entry HTML template
│   ├── package.json             # Node dependencies and scripts
│   └── vite.config.js           # Vite server configuration
│
├── assets/                      # Repository brand assets
│   ├── README.md
│   ├── logo.png
│   └── banner.png
├── screenshots/                 # Documentation screenshots
│   ├── README.md
│   ├── home.png
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   ├── ai-generator.png
│   ├── deck-details.png
│   ├── study-mode.png
│   ├── mobile-view.png
│   ├── database-schema.png
│   └── swagger.png
├── .gitignore
├── LICENSE                      # MIT License file
└── README.md                    # Verified technical documentation
```

---

## 5. System Architecture

```mermaid
flowchart TD
    subgraph Client ["Frontend Layer (React 19 + Vite)"]
        UI["React SPA & Lucide Icons"]
        AuthContext["Auth Context & LocalStorage Token"]
        APIService["api.js Service Layer"]
    end

    subgraph Server ["Backend Layer (FastAPI)"]
        Router["FastAPI APIRouter Controllers"]
        AuthMiddleware["OAuth2 & JWT Bearer Security"]
        SchemaValidation["Pydantic Schemas"]
    end

    subgraph Storage ["Persistence Layer"]
        ORM["SQLAlchemy 2.0 ORM"]
        DB[(SQLite Database - studyflow.db)]
    end

    subgraph AI ["AI Engine Layer"]
        Pollinations["Pollinations AI LLM API"]
        Fallback["Rule-Based Fallback Engine"]
        Deduplicator["Database Card Deduplicator"]
    end

    UI --> AuthContext
    AuthContext --> APIService
    APIService -->|HTTP Request + Bearer Token| Router
    Router --> AuthMiddleware
    AuthMiddleware --> SchemaValidation
    SchemaValidation --> ORM
    ORM --> DB

    Router --> Deduplicator
    Deduplicator --> Pollinations
    Pollinations -- Timeout / Error --> Fallback
    Pollinations -->|JSON Cards| ORM
    Fallback -->|Template Cards| ORM
```

---

## 6. Workflow Diagram

```mermaid
flowchart LR
    A[User Registration] --> B[User Login]
    B --> C[Receive JWT Token]
    C --> D[Access Dashboard]
    D --> E{Manage Deck}
    E -->|Manual Creation| F[Add Single Flashcard]
    E -->|AI Generation| G[Submit Topic & Level Calibration]
    G --> H[Check Database for Duplicate Questions]
    H --> I[Pollinations AI / Fallback Rule Engine]
    I --> J[Save Generated Cards to SQLite]
    F --> K[Launch 3D Study Room]
    J --> K
    K --> L[Flip Card to View Answer]
    L --> M[Rate Recall: Easy / Medium / Hard]
    M --> N[POST /api/cards/card_id/review]
    N --> O[View Session Summary & Analytics]
```

---

## 7. Database Design (ER Diagram)

```mermaid
erDiagram
    USERS ||--o{ DECKS : "creates & owns"
    DECKS ||--o{ FLASHCARDS : "contains (CASCADE DELETE)"

    USERS {
        int id PK "Primary Key"
        string email UK "Unique Email Address"
        string hashed_password "Bcrypt Password Hash"
        datetime created_at "Creation Timestamp"
    }

    DECKS {
        int id PK "Primary Key"
        string title "Deck Name (Required)"
        string description "Optional Deck Description"
        int user_id FK "Foreign Key -> USERS.id (CASCADE)"
        datetime created_at "Creation Timestamp"
    }

    FLASHCARDS {
        int id PK "Primary Key"
        string front "Question / Concept Prompt"
        string back "Answer / Definition"
        string difficulty "Difficulty Rating (easy, medium, hard)"
        int deck_id FK "Foreign Key -> DECKS.id (CASCADE)"
        datetime created_at "Creation Timestamp"
    }
```

---

## 8. Installation & Setup Guide

### 📋 Prerequisites
Ensure you have the following installed:
- **Python:** `3.9` or higher ([Download Python](https://www.python.org/downloads/))
- **Node.js:** `18.0` or higher ([Download Node.js](https://nodejs.org/))
- **Git:** ([Download Git](https://git-scm.com/))

---

### 🔧 1. Clone the Repository
```bash
git clone https://github.com/Rishikanuli/StudyFlow-AI-Powered-Flashcard-Learning-Platform.git
cd StudyFlow-AI-Powered-Flashcard-Learning-Platform
```

---

### 🐍 2. Backend Setup (FastAPI & Python)

```bash
# Navigate to backend directory
cd backend

# Create a virtual environment
python -m venv .venv

# Activate the virtual environment
# On Windows (PowerShell):
.venv\Scripts\Activate.ps1
# On macOS/Linux:
source .venv/bin/activate

# Install required Python dependencies
pip install -r requirements.txt

# Create environment configuration file
cp .env.example .env

# Run the FastAPI server
uvicorn app.main:app --reload --port 8000
```
> 💡 Backend API server runs at: `http://127.0.0.1:8000`  
> 📑 Interactive Swagger API docs are available at: `http://127.0.0.1:8000/docs`

---

### ⚛️ 3. Frontend Setup (React & Vite)

Open a new terminal tab/window:

```bash
# Navigate to frontend directory
cd frontend

# Install NPM dependencies
npm install

# Create frontend environment configuration file
cp .env.example .env

# Start the Vite development server
npm run dev
```
> 🚀 Frontend application runs at: `http://localhost:5173`

---

## 9. Environment Variables

### Backend Environment Configuration (`backend/.env`)

```ini
# Secret Key for signing JWT tokens (A secure random key is auto-generated if omitted)
SECRET_KEY=your_production_secret_key_here_min_32_chars

# Database Connection URL (SQLite)
DATABASE_URL=sqlite:///./studyflow.db

# Allowed CORS Origins (Comma-separated)
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

### Frontend Environment Configuration (`frontend/.env`)

```ini
# Base URL for the FastAPI Backend API
VITE_API_BASE_URL=http://127.0.0.1:8000
```

---

## 10. API Endpoints Documentation

### 🔒 Authentication (`/api/auth`)

| HTTP Method | Endpoint | Auth Required | Request Body | Description |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/api/auth/register` | ❌ No | `{ "email": "...", "password": "..." }` | Register a new user account (returns user object). |
| `POST` | `/api/auth/login` | ❌ No | `{ "email": "...", "password": "..." }` | Authenticate user and return JWT `access_token`. |
| `GET` | `/api/auth/me` | ✅ Yes | None (Bearer Header) | Retrieve current user profile details. |

---

### 📚 Deck Management (`/api/decks`)

| HTTP Method | Endpoint | Auth Required | Request Body | Description |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/api/decks` | ✅ Yes | None | Retrieve all decks created by active user with `cards_count`. |
| `POST` | `/api/decks` | ✅ Yes | `{ "title": "...", "description": "..." }` | Create a new deck (enforces unique titles per user). |
| `DELETE` | `/api/decks/{deck_id}` | ✅ Yes | None | Delete a deck and all contained flashcards (Cascade). |

---

### 🎴 Flashcard Operations (`/api/cards` & `/api/decks`)

| HTTP Method | Endpoint | Auth Required | Request Body / Parameters | Description |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/api/decks/{deck_id}/cards` | ✅ Yes | None | Retrieve all flashcards in a specific deck. |
| `POST` | `/api/decks/{deck_id}/cards` | ✅ Yes | `{ "front": "...", "back": "..." }` | Add a manual flashcard to a deck. |
| `DELETE` | `/api/cards/{card_id}` | ✅ Yes | None | Remove a single flashcard by ID. |
| `POST` | `/api/cards/{card_id}/review` | ✅ Yes | Query Param: `rating` (`easy`, `medium`, `hard`) | Submit active recall feedback & receive interval metrics. |

---

### 🤖 AI Generation (`/api/decks` & `/generate`)

| HTTP Method | Endpoint | Auth Required | Request Body | Description |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/api/decks/{deck_id}/generate-ai` | ✅ Yes | `{ "prompt": "...", "count": 5, "level": "undergraduate" }` | Generate AI flashcards and save directly to database deck. |
| `POST` | `/generate` | ❌ No | `{ "topic": "...", "count": 5 }` | Standalone public endpoint to generate mock AI cards in-memory. |

---

## 11. Technology Stack

| Category | Technology | Version | Purpose in Codebase |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React | `^19.2.6` | Component-based library for reactive single-page app (`frontend/package.json`). |
| **Build Tool & Dev Server** | Vite | `^6.0.1` | Fast HMR build setup and development server (`vite.config.js`). |
| **Client Routing** | React Router DOM | `^7.15.1` | Client-side route management and route guards (`App.jsx`). |
| **Styling** | Vanilla CSS | CSS3 | Custom Glassmorphism design tokens & responsive styles (`index.css`, `App.css`). |
| **Icon Suite** | Lucide React | `^1.16.0` | UI vector icons (`lucide-react`). |
| **Backend Framework** | FastAPI | `^0.110.0` | High-performance asynchronous REST API framework (`backend/app/main.py`). |
| **ASGI Web Server** | Uvicorn | `^0.28.0` | Lightning-fast Python web server (`requirements.txt`). |
| **ORM & Database** | SQLAlchemy & SQLite | `^2.0.0` / `v3` | Object-Relational Mapping and local file database (`studyflow.db`). |
| **Data Validation** | Pydantic | `^2.6.0` | Type enforcement & schema validation (`app/schemas.py`). |
| **Authentication & Hashing** | PyJWT & Passlib (Bcrypt) | `^2.7.0` | JWT token encoding/decoding and password hashing (`app/auth.py`). |
| **AI LLM API** | Pollinations AI LLM | REST API | Real-time text generation engine with local fallback engine (`app/routers/ai.py`). |

---

## 12. Security Architecture

1. **Stateless JWT Authorization:** API routes require an `Authorization: Bearer <token>` header. Tokens expire after `1440` minutes (24 hours) by default (`backend/app/config.py`).
2. **Bcrypt Password Hashing:** User passwords are never saved in plain text. Passwords are salted and hashed using `passlib[bcrypt]` before database storage (`backend/app/auth.py`).
3. **Protected Client Routes:** Frontend route wrapper (`ProtectedRoute` in `App.jsx`) validates authentication state before rendering `/dashboard`, `/decks/:deckId`, and `/decks/:deckId/study`.
4. **User-Scoped Data Access:** API routes verify that requested decks and cards belong strictly to `current_user.id`, blocking unauthorized access (`backend/app/routers/decks.py`, `cards.py`, `ai.py`).
5. **CORS Security:** Cross-Origin Resource Sharing is controlled via environment variables (`CORS_ORIGINS`) to prevent unapproved domain access (`backend/app/main.py`).

---

## 13. Performance Highlights

- ⚡ **Asynchronous Execution:** Async route handlers powered by FastAPI and Uvicorn.
- 🗄️ **Zero-Overhead Local Storage:** SQLite database file requires zero server setup and delivers low latency.
- 🔄 **Smart Deduplication:** Scans existing database fronts per user to eliminate duplicate card insertion.
- 🎨 **Pure CSS Styling:** Avoids heavy utility CSS frameworks, ensuring lightweight bundle sizes and high rendering performance.

---

## 14. Future Improvements

- [ ] 🌙 **Dark / Light Theme Switcher:** Custom theme toggle using CSS variables.
- [ ] 🧠 **Spaced Repetition (SuperMemo SM-2):** Algorithmic review interval scheduling.
- [ ] 🔊 **Text-to-Speech Audio Cards:** Audio pronunciation for vocabulary and language decks.
- [ ] 📄 **Deck Export / Import:** Export decks to JSON, CSV, or Anki `.apkg` formats.
- [ ] ☁️ **Cloud Database Provider:** Support for PostgreSQL and Supabase.
- [ ] 📊 **Advanced Learning Analytics:** Interactive study streak counters and time metrics.

---

## 15. Contributing Guidelines

Contributions are welcome! Follow these steps to contribute:

1. **Fork the Repository**
2. **Create a Feature Branch:** `git checkout -b feature/amazing-feature`
3. **Commit your Changes:** `git commit -m "feat: Add new study feature"`
4. **Push to the Branch:** `git push origin feature/amazing-feature`
5. **Open a Pull Request**

---

## 16. License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

## 17. Author & Contact

**Developer Name** - *Full-Stack Engineer*

- 🐙 **GitHub:** [@Rishikanuli](https://github.com/Rishikanuli)
- 💼 **LinkedIn:** [Connect on LinkedIn](https://linkedin.com)
- 🌐 **Portfolio:** [Visit Portfolio](https://portfolio-website.com)

---

## 18. Support & Star Section

If you find **StudyFlow** helpful, please give this repository a ⭐ **Star**!

<div align="center">

  ### ⭐ Don't forget to star this repository! ⭐

  [Back to Top ⬆️](#-studyflow--ai-powered-flashcard-learning-platform)

</div>
