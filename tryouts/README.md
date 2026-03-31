# Lumi (PASSCO) - Mock Exam Platform

Lumi is a comprehensive educational platform designed to help students prepare for their exams (like WASSCE and BECE) through interactive past questions, AI grading, progress tracking, and scheduled mock exams.

This repository is split into two main parts:
1. **Backend Server** (Node.js + Express) at the root level.
2. **Frontend Application** (React + Vite) in the `best-passco/` directory.

---

## Prerequisites
Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (Version 18 or higher recommended)
- `npm` (comes with Node.js)

---

## ⚙️ Backend Setup (Node.js/Express)

The backend handles user authentication, connects to the Supabase database, securely processes Paystack interactions, and communicates with AI grading logic.

### 1. Install Dependencies
Open your terminal, navigate to the root directory (`PASSCO/`), and install the required packages:
```bash
cd PASSCO
npm install
```
*(Key dependencies: `express`, `@supabase/supabase-js`, `jsonwebtoken`, `bcryptjs`, `@google/generative-ai`, `cors`, `dotenv`)*

### 2. Environment Variables
Create a file named `.env` in the root `PASSCO/` directory. You will need to populate it with your actual secure keys:

```env
# Database & Authentication
SUPABASE_KEY=your_supabase_service_key_here
JWT_SECRET=your_secure_random_jwt_string_here
JWT_EXPIRES_IN=7d
NODE_ENV=development

# Third-Party Integrations
GEMINI_API_KEY=your_google_gemini_api_key_here
TEST_SECRET_KEY=your_paystack_secret_key_here
TEST_PUBLIC_KEY=your_paystack_public_key_here
RESEND_API_KEY=your_resend_api_key_here
```

### 3. Start the Server
Start the backend server using Node:
```bash
npm run dev
# OR
node server.js
```
The server will start processing requests (usually on `http://localhost:5001`).

---

## 🎨 Frontend Setup (React/Vite)

The frontend is a modern, fast React application bundled with Vite.

### 1. Navigate to the Frontend Directory
From the root folder, move into the `best-passco` folder:
```bash
cd best-passco
```

### 2. Install Dependencies
Install all required frontend UI and routing packages:
```bash
npm install
```
*(Key dependencies: `react`, `react-router-dom`, `react-paystack`, `mathlive`, `@tinymce/tinymce-react`, `lucide-react`, `react-icons`)*

### 3. Environment Variables (Optional)
By default, the frontend tries to connect to the backend via `http://localhost:5001`. If your backend runs on a different port, create a `.env` file inside `best-passco/` and add:
```env
VITE_API_BASE_URL=http://localhost:5001
```

### 4. Start the Frontend Development Server
Boot up the Vite build engine:
```bash
npm run dev
```

The terminal will provide a local URL (typically `http://localhost:5173/`). Command/Ctrl + Click that link to open the Lumi platform in your browser!

---

## 🧑‍💻 Development Workflow Summary
To work on this project locally, you will need **two terminal windows** open simultaneously:

**Terminal 1 (Backend):**
```bash
cd PASSCO
node server.js
```

**Terminal 2 (Frontend):**
```bash
cd PASSCO/best-passco
npm run dev
```

Enjoy building Lumi!
