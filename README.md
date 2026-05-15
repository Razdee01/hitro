# Hintro Dashboard — Frontend Assignment

A pixel-perfect, responsive dashboard UI built for the Hintro Frontend Developer Internship assignment.

---

## 🖥️ Live Demo

> Coming soon / Add your deployed link here

---

## 📁 Project Structure

```
hintro/
├── mock-server/        # Local mock API server (Node.js + Express)
│   └── index.js
└── frontend/           # React frontend (Vite + Tailwind CSS + DaisyUI)
    └── src/
        ├── api/        # API call functions
        ├── hooks/      # Custom React hooks
        ├── utils/      # Helper/formatter functions
        ├── components/ # Reusable UI components
        └── pages/      # Page-level components
```

---

## 🛠️ Tech Stack

| Layer    | Technology                     |
| -------- | ------------------------------ |
| Frontend | React 18, Vite                 |
| Styling  | Tailwind CSS v4, DaisyUI       |
| Icons    | Lucide React                   |
| Backend  | Node.js, Express (mock server) |
| API      | REST, fetch API                |

---

## ⚙️ Setup Instructions

### Prerequisites

- Node.js v18 or higher
- npm v9 or higher

---

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/hintro-dashboard.git
cd hintro-dashboard
```

---

### 2. Start the Mock Server

The mock server simulates the backend API on `http://localhost:3001`.

```bash
cd mock-server
npm install
node index.js
```

You should see:
✅ Mock server running at http://localhost:3001

Test it by visiting: [http://localhost:3001/health](http://localhost:3001/health)

---

### 3. Start the Frontend

Open a **new terminal tab**, then:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 👤 User States

The app supports two user states as described in the assignment.

Use the **switcher button** in the bottom-right corner of the UI to toggle between them:

| User ID | Description                       |
| ------- | --------------------------------- |
| `u1`    | New user — empty/zero state       |
| `u2`    | Active user — populated with data |

Switching users re-fetches all data from the mock API in real time.

---

## ✅ Features Implemented

- [x] Dashboard UI matching Figma design closely
- [x] Responsive layout (desktop + mobile)
- [x] Mobile sidebar with hamburger menu
- [x] Real API integration — no hardcoded data
- [x] `u1` empty state (no sessions, no calls)
- [x] `u2` active state (stats + recent calls)
- [x] Loading state while fetching data
- [x] Error state if mock server is not running
- [x] Logout dropdown from avatar
- [x] Logout confirmation modal
- [x] Logged out screen with log back in option
- [x] User switcher for easy testing

---

## 🔌 API Endpoints Used

All endpoints are from the mock server at `http://localhost:3001`:

| Method | Endpoint                      | Description             |
| ------ | ----------------------------- | ----------------------- |
| GET    | `/health`                     | Server health check     |
| GET    | `/api/auth/profile`           | Get user profile        |
| GET    | `/api/auth/dashboard`         | Get dashboard data      |
| GET    | `/api/call-sessions/stats`    | Get call statistics     |
| GET    | `/api/call-sessions?limit=10` | Get recent call history |

All requests include the `x-user-id` header to identify the user (`u1` or `u2`).

---

## 💡 Assumptions & Notes

- The mock server must be running locally on port `3001` before starting the frontend.
- The `u1`/`u2` switcher is included for easy review of both user states. In a real app this would be replaced by actual authentication.
- Call session descriptions and client names are randomized by the mock server on each request — this is expected behavior per the API documentation.
- Figma design was referenced closely for layout, spacing, colors, and component structure.

---

## 📦 Dependencies

### Frontend

- `react` — UI library
- `vite` — build tool
- `tailwindcss` — utility-first CSS
- `daisyui` — component library on top of Tailwind
- `lucide-react` — icon library

### Mock Server

- `express` — HTTP server
- `cors` — allow cross-origin requests from frontend

---

## 👨‍💻 Author

Your Name
[GitHub](https://github.com/YOUR_USERNAME) • [LinkedIn](https://linkedin.com/in/YOUR_USERNAME)
