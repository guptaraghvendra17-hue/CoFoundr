# CoFoundr 🚀

CoFoundr is an AI-powered co-founder and startup team matching platform built with React, Three.js, Node.js, Express, SQLite, and Google Gemini AI.

---

## 🛠️ Project Structure

```
CoFoundr/
├── backend/
│   ├── routes/         # Express API routes
│   ├── services/       # AI & matching engines (Gemini integration)
│   ├── database.js     # SQLite & MongoDB setup
│   ├── server.js       # Backend server entry point
│   ├── .env.example    # Environment variables template
│   └── package.json
├── frontend/
│   ├── src/            # React components & 3D canvas scenes
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Backend Setup

```bash
cd backend
npm install
```

Create or update `.env` in the `backend/` directory:

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Google Gemini API Key
GEMINI_API_KEY=00000000000000000000000000000000

# MongoDB Credentials (Optional - Dual DB fallback to SQLite)
MONGODB_USER=00000000000000000000000000000000
MONGODB_PASSWORD=00000000000000000000000000000000
MONGODB_URI=00000000000000000000000000000000
```

Start the backend server:
```bash
npm start
# or for development with auto-reload:
npx nodemon server.js
```

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## 🔐 Environment Variables Security

All secret keys, passwords, and database URIs in `.env` and `.env.example` have been sanitized with dummy placeholder values (`00000000000000000000000000000000`) for GitHub security compliance. Replace them with your valid credentials when running locally.
