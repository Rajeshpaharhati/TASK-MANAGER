# Setup Instructions

## Prerequisites

* Node.js (v18 or later)
* MongoDB (Local or Atlas)
* Git

---

## Clone the Repository

```bash
git clone <your-repository-url>
cd <project-folder>
```

---

## Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

Backend will run at:

```text
http://localhost:5000
```

Swagger Documentation:

```text
http://localhost:5000/api-docs
```

---

## Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend application:

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

---

## Default Workflow

1. Register a new user account.
2. Login using registered credentials.
3. Copy/store the JWT token automatically.
4. Access the dashboard.
5. Create, view, update, and delete tasks.
6. Test APIs using Swagger UI or Postman.

---

## Available Scripts

### Backend

```bash
npm run dev
```

Starts the backend server with Nodemon.

### Frontend

```bash
npm run dev
```

Starts the React development server.
