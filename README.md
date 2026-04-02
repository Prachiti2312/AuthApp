# 🔐 User Authentication UI

## ✨ Features

| Feature | Details |
|---|---|
| 🔑 Login Page | Email + password validation, hardcoded credentials, error messages |
| 📝 Register Page | 4-field form with validation, success message, redirect |
| 🔒 Forgot Password | Mock email flow with success feedback |
| 🏠 Home Page | Welcome message, user info display, logout |
| 🛡️ Protected Routes | Can't access Home without login |
| 💾 Persistent Login | `localStorage` keeps you logged in on refresh |
| ⏳ Loading Spinner | Simulated async with spinner + disabled button |
| 📱 Responsive | Works on mobile and desktop |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone or download this project
cd user-auth-ui

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser at **http://localhost:5173**

---

## 🔑 Test Credentials

Use these to log in on the Login page:

| Field    | Value             |
|----------|-------------------|
| Email    | test@example.com  |
| Password | 123456            |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── InputField.jsx     # Reusable labeled input with error display
│   ├── Button.jsx         # Reusable button (primary/secondary/danger)
│   ├── Loader.jsx         # Spinning loading indicator
│   ├── Navbar.jsx         # Top nav bar (shown on Home)
│   └── FormContainer.jsx  # Centered card wrapper for forms
│
├── pages/
│   ├── Login.jsx          # Login form with auth logic
│   ├── Register.jsx       # Registration form
│   ├── ForgotPassword.jsx # Forgot password (mocked)
│   └── Home.jsx           # Protected home page
│
├── routes/
│   └── AppRoutes.jsx      # All routes + ProtectedRoute guard
│
├── utils/
│   └── validation.js      # Pure validation helper functions
│
├── App.jsx                # Root component (adds BrowserRouter)
├── main.jsx               # React DOM entry point
└── styles.css             # All CSS (no frameworks)
```

---

## 🗺️ Pages & Routes

| URL | Page | Access |
|-----|------|--------|
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/forgot-password` | Forgot Password | Public |
| `/home` | Home | 🔒 Protected |

---

## 🛠️ Tech Stack

- **React 18** — UI library
- **React Router v6** — Client-side routing
- **Vite** — Lightning-fast build tool
- **CSS (vanilla)** — No frameworks, just clean CSS variables

---

## 📦 Build for Production

```bash
npm run build
```

Output goes into the `dist/` folder. Deploy it to any static host (Netlify, Vercel, GitHub Pages, etc.).

---

## 💡 Beginner Tips

- All form state is managed with `useState` — no Redux needed
- `localStorage` acts as the "database" for persisting login
- `ProtectedRoute` in `AppRoutes.jsx` is the key to route guarding
- The `validation.js` file keeps all form rules in one clean place
- Each component has comments explaining what it does and why

---

## 📄 License

MIT — free to use for learning and projects.