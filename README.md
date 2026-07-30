<div align="center">

  <img src="assets/logo.png" alt="StudyFlow Logo" width="120" height="120" />

  # 🌟 StudyFlow – AI-Powered Flashcard Learning Platform

  **Master Any Subject 10x Faster with Level-Calibrated AI Flashcards & Active Recall**

  [![Python](https://img.shields.io/badge/Python-3.9%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
  [![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
  [![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
  [![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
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
1. **Generate Custom Decks instantly** on any academic or technical topic using LLM integrations (Google Gemini API / Pollinations AI).
2. **Calibrate Complexity Levels** dynamically tailored to **School Kid**, **Undergraduate**, or **Working Professional** standards.
3. **Prevent Duplicate Questions** using an automated deduplication engine that compares new prompts against stored cards.
4. **Practice Active Recall** using an interactive 3D card study room with real-time confidence scoring (**Easy**, **Medium**, **Hard**).
5. **Manage Decks Securely** with JWT-protected user sessions and SQLite database persistence.

### 🎯 Target Users
- 🎓 **Students (K-12 & University):** Prepare for exams, quizzes, and board tests faster.
- 💻 **Software Engineers & Tech Professionals:** Master technical concepts, API docs, system design, and interview prep.
- 🔬 **Researchers & Self-Learners:** Quickly digest new domain topics into bite-sized, reviewable cards.
- 🏫 **Educators & Tutors:** Generate supplementary review materials for students in seconds.

---

## 2. Key Features

| Feature | Description | Icon |
| :--- | :--- | :---: |
| **AI Flashcard Generation** | Generates syllabus-aligned flashcards automatically using LLM prompts. | 🤖 |
| **Level-Calibrated Output** | Tailors depth for **School Kid**, **Undergraduate**, or **Working Professional**. | 🎓 |
| **JWT Authentication** | Secure user registration and login powered by PyJWT & OAuth2 Bearer tokens. | 🔒 |
| **Deck Management** | Full CRUD operations to create, organize, filter, and delete study decks. | 📚 |
| **Interactive Study Mode** | Fluid 3D card flipping with active recall confidence rating indicators. | 🧠 |
| **Deduplication Engine** | Filters out previously generated cards to eliminate redundant questions. | 🔄 |
| **Progress & Session Analytics** | Real-time calculation of studied percentages and confidence distributions. | 📊 |
| **FastAPI REST Backend** | High-performance asynchronous Python API with automatic OpenAPI Swagger docs. | ⚡ |
| **Responsive Glassmorphism UI** | Modern Slate & Emerald CSS design system built with React & Lucide icons. | 📱 |
| **Lightweight Persistence** | Reliable SQLite database management using SQLAlchemy ORM. | 🗄️ |

---

## 3. Screenshots & UI Demonstration

### 🏠 Home Page
![Home Page](screenshots/home.png)
*Landing page introducing StudyFlow's capabilities, core value proposition, and quick navigation routes.*

---

### 🔑 Login Page
![Login](screenshots/login.png)
*Secure user authentication portal with JWT bearer token generation and form validation.*

---

### 📝 Register Page
![Register](screenshots/register.png)
*User signup form with instant client-side password validation and account creation.*

---

### 📈 User Dashboard
![Dashboard](screenshots/dashboard.png)
*Central hub showing active study decks, total card counts, search filters, and progress statistics.*

---

### 🤖 AI Flashcard Generator
![AI Flashcard Generator](screenshots/ai-generator.png)
*Modal interface to input topic prompts, specify target card count, and set educational level calibration.*

---

### 📚 Deck Details
![Deck Details](screenshots/deck-details.png)
*Overview of cards within a selected deck, enabling manual card additions, editing, and deletion.*

---

### 🧠 Interactive Study Mode
![Study Mode](screenshots/study-mode.png)
*3D flip-card study room featuring active recall confidence buttons (Easy, Medium, Hard) and progress bars.*

---

### 📱 Responsive Mobile View
![Mobile View](screenshots/mobile-view.png)
*Optimized mobile-friendly design ensuring seamless study sessions on phones and tablets.*

---

### 🗄️ Database Schema Diagram
![Database Schema](screenshots/database-schema.png)
*Visual relational schema showing primary keys, foreign key constraints, and cascade delete rules.*

---

### 📑 OpenAPI Swagger Documentation
![Swagger API Docs](screenshots/swagger.png)
*Interactive FastAPI Swagger UI available at `/docs` for testing REST API endpoints.*

---

## 4. Folder Structure

```
StudyFlow/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── auth.py              # JWT encoding, decoding, & password hashing (Bcrypt)
│   │   ├── config.py            # Pydantic Settings & environment variables loader
│   │   ├── crud.py              # SQLAlchemy database query operations
│   │   ├── database.py          # SQLite engine configuration & SessionLocal binder
│   │   ├── main.py              # FastAPI app initialization, middleware, & CORS setup
│   │   ├── models.py            # SQLAlchemy ORM database models (User, Deck, Flashcard)
│   │   ├── schemas.py           # Pydantic schemas for request validation & responses
│   │   └── routers/
│   │       ├── __init__.py
│   │       ├── ai.py            # LLM API integration & fallback rule engine
│   │       ├── auth.py          # /api/auth endpoints (register, login, me)
│   │       ├── cards.py         # /api/cards endpoints (CRUD for flashcards)
│   │       └── decks.py         # /api/decks endpoints (CRUD for study decks)
│   ├── .env.example             # Template for backend environment variables
│   ├── .gitignore
│   ├── requirements.txt         # Python backend dependencies
│   └── studyflow.db             # Local SQLite database instance
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/              # Logos, graphic icons, and media files
│   │   ├── context/             # React Context for global Auth state
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx    # User deck list & stats overview page
│   │   │   ├── DeckDetails.jsx  # Detailed card management page
│   │   │   ├── Login.jsx        # Login authentication view
│   │   │   ├── Register.jsx     # Registration view
│   │   │   └── StudyPage.jsx    # 3D interactive study room & recall rating
│   │   ├── services/            # Axios / Fetch API service modules
│   │   ├── App.css              # Application layout & glassmorphic component styles
│   │   ├── App.jsx              # Main routing hub (React Router DOM)
│   │   ├── index.css            # Global CSS variables, reset, & theme tokens
│   │   └── main.jsx             # React DOM entry point
│   ├── .env.example             # Template for frontend environment variables
│   ├── .gitignore
│   ├── index.html               # Entry HTML template
│   ├── package.json             # NPM dependencies and scripts
│   └── vite.config.js           # Vite development server configuration
│
├── assets/
│   ├── logo.png                 # Project logo graphic
│   └── banner.png               # Project hero banner graphic
├── screenshots/                 # Application screenshots for README presentation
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
├── .gitignore                   # Workspace Git ignore configuration
├── LICENSE                      # MIT License file
└── README.md                    # Project documentation
```

---

## 5. System Architecture

```mermaid
flowchart TD
    subgraph Client ["Client Layer (Frontend)"]
        UI["React 19 SPA (Vite)"]
        Context["Auth Context & LocalStorage"]
        Components["Study Room / Dashboard Components"]
    end

    subgraph Gateway ["API Layer (FastAPI Backend)"]
        Router["FastAPI Router / Controllers"]
        AuthMiddleware["OAuth2 Bearer & JWT Validator"]
        Pydantic["Pydantic Data Validation"]
    end

    subgraph Data ["Persistence Layer"]
        ORM["SQLAlchemy 2.0 ORM"]
        DB[(SQLite Database - studyflow.db)]
    end

    subgraph External ["AI Integration Layer"]
        GeminiAPI["Google Gemini API / LLM Service"]
        RuleEngine["Internal Fallback Rule Engine"]
    end

    UI -->|HTTP Requests + Bearer Token| Router
    Router --> AuthMiddleware
    AuthMiddleware --> Pydantic
    Pydantic --> ORM
    ORM --> DB

    Router -->|Prompt & Target Level| GeminiAPI
    GeminiAPI -- Failure / Fallback --> RuleEngine
    GeminiAPI -->|Structured JSON Cards| Router
    RuleEngine -->|Fallback Cards| Router
```

---

## 6. Workflow Diagram

```mermaid
flowchart LR
    A[User Registration] --> B[User Login]
    B --> C[Receive JWT Token]
    C --> D[Access User Dashboard]
    D --> E{Create Deck}
    E -->|Manual Entry| F[Add Single Flashcard]
    E -->|AI Generation| G[Submit Subject Prompt & Target Level]
    G --> H[FastAPI Deduplication Check]
    H --> I[LLM / Gemini Flashcard Engine]
    I --> J[Save Generated Cards to SQLite]
    F --> K[Launch Interactive Study Mode]
    J --> K
    K --> L[Flip 3D Card & Test Recall]
    L --> M[Rate Confidence: Easy / Medium / Hard]
    M --> N[Update Progress & Session Analytics]
```

---

## 7. Database Design (ER Diagram)

```mermaid
erDiagram
    USERS ||--o{ DECKS : "creates & owns"
    DECKS ||--o{ FLASHCARDS : "contains"

    USERS {
        int id PK "Primary Key"
        string email UK "Unique Email Address"
        string hashed_password "Bcrypt Password Hash"
        datetime created_at "Account Creation Timestamp"
    }

    DECKS {
        int id PK "Primary Key"
        string title "Deck Name"
        string description "Optional Deck Context"
        int user_id FK "Foreign Key to USERS.id"
        datetime created_at "Deck Creation Timestamp"
    }

    FLASHCARDS {
        int id PK "Primary Key"
        string front "Question / Prompt Side"
        string back "Answer / Definition Side"
        string difficulty "Difficulty Rating (easy, medium, hard)"
        int deck_id FK "Foreign Key to DECKS.id"
        datetime created_at "Card Creation Timestamp"
    }
```

---

## 8. Installation & Setup Guide

### 📋 Prerequisites
Ensure you have the following software installed on your development machine:
- **Python:** Version `3.9` or higher ([Download Python](https://www.python.org/downloads/))
- **Node.js:** Version `18.0` or higher ([Download Node.js](https://nodejs.org/))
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

# Install required backend dependencies
pip install -r requirements.txt

# Create environment configuration file
cp .env.example .env

# Run the FastAPI server with live reload
uvicorn app.main:app --reload --port 8000
```
> 💡 Backend server will start at: `http://localhost:8000`  
> 📑 Swagger API Documentation will be available at: `http://localhost:8000/docs`

---

### ⚛️ 3. Frontend Setup (React & Vite)

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install Node modules
npm install

# Create frontend environment configuration file
cp .env.example .env

# Start the Vite development server
npm run dev
```
> 🚀 Frontend application will start at: `http://localhost:5173`

---

## 9. Environment Variables

### Backend Environment Configuration (`backend/.env`)

```ini
# Application Configuration
PROJECT_NAME="StudyFlow AI"

# Database Connection URL (SQLite)
DATABASE_URL="sqlite:///./studyflow.db"

# Security & JWT Token Settings
SECRET_KEY="your-super-secret-jwt-key-replace-in-production"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# AI Engine Credentials (Optional: Defaults to internal fallback engine if omitted)
GEMINI_API_KEY="your_google_gemini_api_key_here"

# CORS Configuration
CORS_ORIGINS=["http://localhost:5173", "http://127.0.0.1:5173"]
```

### Frontend Environment Configuration (`frontend/.env`)

```ini
# FastAPI Backend Server Base URL
VITE_API_URL="http://localhost:8000"
```

---

## 10. API Endpoints Documentation

### 🔒 Authentication (`/api/auth`)

| HTTP Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/auth/register` | ❌ No | Register a new user with email and password. |
| `POST` | `/api/auth/login` | ❌ No | Authenticate user and return JWT Access Token. |
| `GET` | `/api/auth/me` | ✅ Yes | Fetch user details for current authenticated session. |

---

### 📚 Deck Management (`/api/decks`)

| HTTP Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/decks/` | ✅ Yes | Retrieve all study decks created by authenticated user. |
| `POST` | `/api/decks/` | ✅ Yes | Create a new study deck with title and description. |
| `GET` | `/api/decks/{deck_id}` | ✅ Yes | Retrieve details for a specific deck owned by user. |
| `DELETE` | `/api/decks/{deck_id}` | ✅ Yes | Delete a deck and all associated flashcards (Cascade). |

---

### 🎴 Flashcard Operations (`/api/cards`)

| HTTP Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/decks/{deck_id}/cards` | ✅ Yes | Fetch all flashcards in a specific deck. |
| `POST` | `/api/decks/{deck_id}/cards` | ✅ Yes | Manually create a new flashcard in a deck. |
| `PUT` | `/api/cards/{card_id}` | ✅ Yes | Update question, answer, or difficulty of a card. |
| `DELETE` | `/api/cards/{card_id}` | ✅ Yes | Remove a single flashcard from a deck. |

---

### 🤖 AI Generation (`/api/decks` & `/generate`)

| HTTP Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/decks/{deck_id}/generate-ai` | ✅ Yes | Generate & attach AI flashcards directly to a deck. |
| `POST` | `/api/decks/generate-ai-deck` | ✅ Yes | Create a new deck and populate it with AI flashcards. |
| `POST` | `/generate` | ❌ No | Public endpoint to generate standalone flashcard JSONs. |

---

## 11. Technology Stack

| Category | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React.js | `^19.0.0` | UI Component library for building reactive single-page applications. |
| **Build System** | Vite | `^6.0.0` | Next-generation frontend tooling and fast HMR server. |
| **Styling** | Vanilla CSS | CSS3 | Custom Glassmorphism design system, responsive grids, and animations. |
| **Iconography** | Lucide React | `^0.470.0` | Modern, lightweight icon suite for user interfaces. |
| **Backend Framework** | FastAPI | `^0.110.0` | Asynchronous, high-performance Python web framework for REST APIs. |
| **Web Server** | Uvicorn | `^0.28.0` | Lightning-fast ASGI server implementation for Python. |
| **ORM Layer** | SQLAlchemy | `^2.0.0` | SQL toolkit and Object-Relational Mapper for database interactions. |
| **Data Validation** | Pydantic | `^2.6.0` | Data parsing, schema definition, and type safety for FastAPI. |
| **Database** | SQLite | `v3` | Lightweight, zero-configuration relational database engine. |
| **Security** | PyJWT & Passlib | `^2.7.0` | Bearer token handling and Bcrypt password hashing algorithms. |
| **AI LLM API** | Google Gemini API | REST / v1 | AI model engine for context-aware card generation. |

---

## 12. Security Architecture

StudyFlow adheres to industry security standards to ensure user data isolation and session safety:

1. **JWT Bearer Token Authentication:** Sessions are maintained using stateless JSON Web Tokens with configurable expiration (`ACCESS_TOKEN_EXPIRE_MINUTES`). Tokens are sent via the HTTP `Authorization: Bearer <token>` header.
2. **Bcrypt Password Hashing:** User passwords are never stored in plain text. Passwords are salted and hashed using `passlib[bcrypt]` before database storage.
3. **Protected Client Routes:** Frontend views (`/dashboard`, `/deck/:id`, `/study/:id`) check token validity before rendering, redirecting unauthenticated users to `/login`.
4. **Data Isolation (User Scoping):** Backend database queries enforce strict user ID matching (`user_id == current_user.id`), preventing unauthorized access to other users' decks or flashcards.
5. **CORS Security Middleware:** Explicit origins filtering prevents cross-site request forgery from untrusted external domains.
6. **Automatic Input Validation:** Pydantic schemas enforce type safety, string constraints, and clean payload structure before execution.

---

## 13. Performance Highlights

- ⚡ **Asynchronous API Execution:** Built on FastAPI and Uvicorn, handling concurrent API requests with minimal latency.
- 🗂️ **Zero-Overhead Database Operations:** SQLite database connection pooling via SQLAlchemy ensures minimal memory usage and rapid read/write operations.
- 🎨 **Minimal Bundle Footprint:** Built with native React 19 and custom Vanilla CSS, eliminating heavy UI library overhead for rapid initial load times.
- 🔄 **Efficient Deduplication Algorithm:** Pre-filters generated card prompts against database indexes before insertion to ensure zero redundant processing.
- ⚡ **Vite Hot Module Replacement:** Lightning-fast module updates during development.

---

## 14. Future Improvements

- [ ] 🌙 **Dark / Light Mode Toggle:** Dynamic theme switcher using CSS custom properties.
- [ ] 🧠 **Spaced Repetition System (SuperMemo SM-2 Algorithm):** Schedule card reviews automatically based on confidence scores.
- [ ] 🔊 **Audio Flashcards (Text-to-Speech):** Pronunciation assistance for foreign language deck studying.
- [ ] 📄 **Export & Import Support:** Export study decks to PDF, CSV, or Anki `.apkg` packages.
- [ ] ☁️ **Cloud Database Migration:** Support for PostgreSQL / Supabase for large-scale enterprise deployments.
- [ ] 📊 **Advanced Learning Analytics:** Interactive visual charts tracking daily study streaks, mastery rates, and review speed.
- [ ] 🏆 **Gamification & Leaderboards:** Earn badges and points for daily study consistency.
- [ ] 📱 **Progressive Web App (PWA):** Offline study support using Service Workers and IndexedDB.

---

## 15. Contributing Guidelines

Contributions are welcome! If you'd like to improve StudyFlow, please follow these steps:

1. **Fork the Repository:** Click the "Fork" button at the top right of this repository.
2. **Create a Feature Branch:**
   ```bash
   git checkout -b feature/amazing-new-feature
   ```
3. **Commit your Changes:** Follow clean commit message conventions.
   ```bash
   git commit -m "feat: Add Spaced Repetition scheduling algorithm"
   ```
4. **Push to the Branch:**
   ```bash
   git push origin feature/amazing-new-feature
   ```
5. **Open a Pull Request:** Describe your changes clearly in the PR template.

---

## 16. License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more details.

---

## 17. Author & Contact

**Developer Name** - *Senior Full-Stack Engineer & AI Enthusiast*

- 🐙 **GitHub:** [@Rishikanuli](https://github.com/Rishikanuli)
- 💼 **LinkedIn:** [Connect on LinkedIn](https://linkedin.com)
- 🌐 **Portfolio:** [Visit Portfolio](https://portfolio-website.com)
- ✉️ **Email:** [contact@studyflow.dev](mailto:contact@studyflow.dev)

---

## 18. Support & Star Section

If you found **StudyFlow** useful or inspiring, please give this repository a ⭐ **Star**! Your support helps make open-source software better.

<div align="center">

  ### ⭐ Don't forget to star this repository! ⭐

  [Back to Top ⬆️](#-studyflow--ai-powered-flashcard-learning-platform)

</div>
