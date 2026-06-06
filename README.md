# Personal Task Manager

**Exercise 1: Personal Task Manager**
A clean, modern full-stack web application designed to help users manage their daily tasks. Users can create, view, update, delete, and filter personal tasks. Built as a monorepo containing a React frontend and an Express Node.js backend.

## Live Demo Links
*(Not deployed yet. If deployed via Render/Vercel, insert link here)*

## Tech Stack
* **Frontend:** React (scaffolded with Vite). I chose Vite over Create React App because of its incredibly fast Hot Module Replacement (HMR) and lightweight footprint. State is managed using functional components and React hooks (`useState`, `useEffect`).
* **Backend:** Node.js with Express. Express was chosen for its simplicity and unopinionated structure, making it perfect for a lightweight REST API.
* **Storage:** JSON File (`tasks.json`). As permitted in the brief, a local JSON file is used to persist data across server restarts without the overhead of setting up a database like MongoDB or PostgreSQL for a simple single-user app.
* **Styling:** Vanilla CSS. I built a custom, premium Dark Mode design system from scratch using CSS variables, flexbox/grid, and smooth CSS animations to ensure high UI/UX quality without relying on external UI libraries.

## How to Run Locally

### Prerequisites
* Node.js installed on your machine.

### 1. Start the Backend Server
Open a terminal in the root directory and run:
```bash
cd server
npm install
npm run dev
```
*The backend will run on `http://localhost:5000`*

### 2. Start the Frontend Development Server
Open a **new** terminal in the root directory and run:
```bash
cd client
npm install
npm run dev
```
*The frontend will run on `http://localhost:5173`. Open this link in your browser.*

## API Documentation

| Method | Endpoint | Description | Request Body | Response Shape |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks` | Fetches all tasks | None | `Array<{id, title, description, dueDate, completed, createdAt}>` |
| `POST` | `/api/tasks` | Creates a new task | `{title, description, dueDate}` | `{id, title, description, dueDate, completed, createdAt}` |
| `PUT` | `/api/tasks/:id`| Updates a specific task | `{title, description, dueDate, completed}`| `{id, title, description, dueDate, completed, createdAt}` |
| `DELETE` | `/api/tasks/:id`| Deletes a specific task | None | `204 No Content` |

## Project Structure
```text
/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable React components (TaskForm, TaskItem)
│   │   ├── App.jsx         # Main application logic and state
│   │   └── index.css       # Global design system and styles
│   └── package.json
└── server/                 # Node.js Backend
    ├── server.js           # Express API endpoints and file-system logic
    ├── tasks.json          # Local database file
    └── package.json
```

## Next Steps
Given more time, here is what I would improve or add next:
1. **Database Migration:** Upgrade the storage system from a JSON file to a proper database like PostgreSQL or MongoDB to support complex queries and multiple users.
2. **Authentication:** Implement JWT-based authentication so multiple users can have their own isolated task lists.
3. **Robust Backend Validation:** Integrate a library like Zod or Yup on the backend for stricter payload validation before saving to the database.
4. **Drag and Drop:** Implement a library like `@hello-pangea/dnd` to allow users to manually reorder their tasks on the board.
