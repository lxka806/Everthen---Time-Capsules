# EVERTHEN — Time Capsules

<p align="center">
  <strong>Preserve today. Reconnect with tomorrow.</strong>
</p>

<p align="center">
  A digital time capsule platform where memories, thoughts, and messages are saved for the future.
</p>

<p align="center">
  <a href="https://everthen-time-capsules.netlify.app/">
    <strong>Explore EVERTHEN →</strong>
  </a>
</p>

---

## Overview

**EVERTHEN** is a full-stack web application designed to give memories a place in time.

It allows users to create personal digital time capsules, save meaningful messages, and send thoughts to their future selves or others. Instead of letting important moments disappear, EVERTHEN gives users a way to preserve them and revisit them when the right moment arrives.

Whether it's a personal reflection, a message to your future self, or a memory worth keeping, EVERTHEN makes time feel a little more connected.

## Features

- **User Authentication** — Secure account creation and login.
- **Personal Profiles** — Manage your account and personal information.
- **Digital Time Capsules** — Create and manage personal time capsules.
- **Future Messages** — Write messages intended to be opened in the future.
- **Image Uploads** — Preserve memories with images.
- **Countdown System** — Keep track of the time remaining until a capsule becomes available.
- **Dashboard** — Manage your capsules and messages in one place.
- **Feedback System** — Share feedback about the platform.
- **Admin Dashboard** — Administrative tools for managing platform activity.

## Technology Stack

EVERTHEN is built using a full-stack JavaScript architecture.

| Technology | Purpose |
|---|---|
| React | Frontend development |
| JavaScript | Application logic |
| CSS | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | REST API and server |
| MongoDB | Database |
| Git & GitHub | Version control |
| Netlify | Frontend deployment |
| Render | Backend deployment |

## Project Structure

```text
Everthen---Time-Capsules/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   ├── ...
│   └── package.json
│
└── README.md
```

*The structure above illustrates the main application areas. Individual filenames may differ.*

## Getting Started

Follow these steps to run EVERTHEN locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/lxka806/Everthen---Time-Capsules.git
```

```bash
cd Everthen---Time-Capsules
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory and configure the environment variables required by the application.

Typical configuration includes:

- MongoDB connection string
- Authentication secret
- Server port
- Frontend origin
- Image storage configuration, if applicable

Use the variable names expected by your backend code.

### 4. Start the Backend

```bash
npm start
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

Configure the frontend API URL to point to your local backend.

### 6. Start the Frontend

```bash
npm run dev
```

The application should now be available at the local development URL provided by Vite.

---

## Live Demo

<p align="center">
  <a href="https://everthen-time-capsules.netlify.app/">
    <strong>https://everthen-time-capsules.netlify.app/</strong>
  </a>
</p>

## Screenshots

Add screenshots of your application here to showcase its design and functionality.

```text
docs/
└── screenshots/
    ├── homepage.png
    ├── dashboard.png
    ├── profile.png
    └── capsules.png
```

Example:

```md
![EVERTHEN Homepage](docs/screenshots/homepage.png)
```

## Project Goals

EVERTHEN was created around a simple idea:

**What if you could leave something for the person you will become tomorrow?**

The project explores how technology can help people preserve meaningful experiences, create personal connections across time, and make digital memories more meaningful.

## Future Improvements

- More customization options for time capsules.
- Additional ways to share memories.
- Improved notifications for capsule opening dates.
- Enhanced user experience and accessibility.
- More personalization features.

## Author

**Luka Ivanishvili**

Full-Stack Developer

- GitHub: [@lxka806](https://github.com/lxka806)
- Project: [EVERTHEN — Time Capsules](https://github.com/lxka806/Everthen---Time-Capsules)
- Live Website: [everthen-time-capsules.netlify.app](https://everthen-time-capsules.netlify.app/)

---

<p align="center">
  <strong>EVERTHEN</strong>
  <br />
  <em>Some moments deserve to live beyond today.</em>
</p>
