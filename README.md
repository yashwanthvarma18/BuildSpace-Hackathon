# BuildSpace – Developer Collaboration Platform

A modern, full-stack web platform designed to **unify student developers** by bringing together profiles, project collaboration, and opportunity discovery — all in one place.

---

## 🔗 Live Resources

* 🌐 GitHub Repository:
  https://github.com/yashwanthvarma18/BuildSpace-Hackathon

* 🎥 Demo Video:
  https://drive.google.com/file/d/1AaG3BdQHX36SBs-CHTSFkuk3-4MuDD3i/view?usp=sharing

---

## Problem Statement

In today’s developer ecosystem, collaboration is fragmented:

* Profiles → LinkedIn
* Code → GitHub
* Team formation → Discord / WhatsApp

This makes it difficult to:

* Find the right teammates
* Collaborate effectively
* Discover relevant opportunities

---

## Solution – BuildSpace

BuildSpace is a **centralized collaboration platform** where developers can:

* Create professional profiles
* Build and join projects
* Discover opportunities
* Interact through a dynamic feed

---

##  Features

###  Developer Profiles

* Create and edit profile
* Add skills, bio, links (GitHub, portfolio)
* Public profile sharing

###  Projects & Teams

* Create projects with tech stack
* Join teams
* Track collaborators

###  Opportunity Board

* Post opportunities:

  * Looking for teammates
  * Hiring roles
  * Hackathons
  * Open-source work

###  Smart Dashboard

* Interactive feed
* Real-time updates
* Search & filtering

###  UI/UX

* Premium modern design
* Smooth animations
* Dark mode / Light mode
* Fully responsive

###  Notifications

* Join updates
* Activity tracking

---

##  Tech Stack

### Frontend

* React.js (Vite)
* Tailwind CSS
* Lucide Icons

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Mongoose)

### Auth

* JWT Authentication
* Password hashing (bcrypt)

---

##  Project Structure

```
BuildSpace/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── .env.example
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.jsx
│   ├── .env.example
│   └── index.html
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 🔽 1. Clone the Repository

```bash
git clone https://github.com/yashwanthvarma18/BuildSpace-Hackathon.git
cd BuildSpace-Hackathon
```

---

## 🖥 Backend Setup

```bash
cd backend
npm install
```

### Create `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Run Backend

```bash
npm run dev
```

---

## 🌐 Frontend Setup

```bash
cd ../frontend
npm install
```

### Create `.env` file

```env
VITE_API_URL=http://localhost:5000/api
```

### Run Frontend

```bash
npm run dev
```

---

##  Usage

1. Open browser → `http://localhost:5173`
2. Register a new account
3. Create your profile
4. Explore dashboard:

   * Create projects
   * Join teams
   * Browse opportunities
5. View public profiles
6. Use search & filters

---

## Authentication Flow

* User registers → password hashed using bcrypt
* JWT token issued on login
* Protected routes verified using middleware
* Stored securely in local storage

---

##  Core Functional Flow

* Users → Create profiles
* Projects → Created & joined
* Opportunities → Posted & browsed
* Dashboard → Displays real-time content

---

##  Responsive Design

* Mobile-friendly
* Tablet optimized
* Desktop premium UI



##  Author

**Yashwanth Varma**

**Ganesh P**


