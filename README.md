# 💬 MyMessenger

**MyMessenger** is a real-time chat application built using a **microservice architecture**, allowing users to register, log in, manage contacts, and exchange messages with friends via WebSocket.

---

## 📸 Preview – Profile Page

The Profile page allows users to:

- Add new contacts (via email)
- Select a contact to start chatting
- View and send real-time messages

![Profile Page Screenshot](./assets/profile-screenshot.png)

> _Screenshot shows the Profile page with a list of contacts and active chat._

---

## 🧱 Architecture Overview

The system is composed of the following microservices:

### 🔐 `auth-service`

- Handles user registration and login (`/signup`, `/signin`)
- Issues authentication tokens

### 👤 `user-service`

- Manages user contacts
- Enables adding new contacts by email

### 💬 `chat-service`

- Handles messaging logic
- Stores messages in **MongoDB**
- Sends/receives messages via **WebSocket**

### 🌐 `api-gateway-service`

- Acts as a reverse proxy
- Routes client requests to appropriate microservices
- Performs basic validation and error handling

### 🎨 `frontend`

- Built with **React**, **Vite**, and **TypeScript**
- Interacts only with the `api-gateway-service`
- Allows authentication, contact management, and real-time chat

---

## ⚙️ Technologies Used

- **Frontend**: React, Vite, TypeScript, CSS
- **Backend**: Node.js, Express, TypeScript
- **Communication**: REST API, WebSocket
- **Databases**:
  - **MySQL**: Stores user and contact data
  - **MongoDB**: Stores chat messages
- **Infrastructure**: Docker, Docker Compose

---

## 🚀 Getting Started

### 🧪 Try It with Docker (No Build Required, Recommended)

To quickly try **MyMessenger** without building the services locally, simply run:

```bash
docker-compose up
```

This command will:

- Download all necessary pre-built images from Docker Hub (e.g., `ugrynbogdan/mymessenger-auth-service`, `mymessenger-user-service`, etc.)
- Launch all services defined in `docker-compose.yml`, including frontend, API gateway, auth, user, and chat services, as well as MySQL and MongoDB

Once running, open your browser and navigate to:

```
http://localhost:5173
```

> From there, you can register, log in, add contacts, and start chatting — all without any local setup beyond Docker.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Developed by **Bohdan Ugryn**
