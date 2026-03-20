# 💬 Fun Chat

### 👨‍💻 User 1 View
<img src="https://github.com/user-attachments/assets/cfae1346-c0ab-4239-a091-2ccc6dce4507" width="100%" alt="User 1 View" />

---

### 👩‍💻 User 2 View
<img src="https://github.com/user-attachments/assets/e0c553d6-6b6a-41a8-aa68-39a0de9440e1" width="100%" alt="User 2 View" />

🎮 [Live Application](https://fiercesloth.github.io/fun-chat)

**Fun Chat** is a real-time messaging Single Page Application (SPA) built entirely from scratch. Developed as the final solo task for the **[RS School](https://rs.school/)** Frontend course, it demonstrates advanced skills in asynchronous programming, WebSocket protocol integration, and complex DOM manipulation without the use of any heavy frameworks.

This project goes beyond a simple UI; it features a custom event-driven architecture, robust session management, real-time message delivery/read statuses, and strict code quality enforcement.

-----

## ⚠️ IMPORTANT: Local WebSocket Server Required

This client application connects to a WebSocket server via `ws://127.0.0.1:4000`. **To test the application locally or via the deployed link, you MUST run the server on your machine.**

**Steps to start the server:**

1.  Clone the server repository:
    ```bash
    git clone https://github.com/FierceSloth/fun-chat-server.git
    ```
2.  Navigate to the project directory and install dependencies:
    ```bash
    cd fun-chat-server
    npm install
    ```
3.  Create a `.env` file in the root directory (you can copy from `.env.example`) and set `SERVER_PORT=4000`.
4.  Start the server:
    ```bash
    npm start
    ```
5.  Open the **[Live Application](https://fiercesloth.github.io/fun-chat)**. It will automatically connect to your local server.

6. **Testing Tip**: To fully test the real-time chat functionality (messaging, read statuses, online/offline indicators), open the application in multiple browser tabs or windows, log in with different accounts, and chat between them!

-----

## 🏗️ Technical Architecture & Advanced Patterns

The application is built with a highly decoupled, modular architecture:

  * **Custom WebSocket Service:** A singleton `webSocketService` handles the persistent connection. It features an automated **reconnection protocol** and a **task queue** that stores messages dispatched while the socket is temporarily disconnected, sending them automatically upon reconnection.
  * **Event-Driven UI (Emitters):** Components communicate strictly via custom `appEmitter` and `chatEmitter`. This ensures the UI (`Chat`, `UserList`) and logic (`ChatController`, `UserListController`) remain completely decoupled.
  * **Component Base Class:** All UI elements extend a reusable `Component` class for programmatic DOM creation and lifecycle management.
  * **SPA Routing:** A custom Router intercepts URL changes, handling seamless navigation between Login, Main (Chat), and About pages without browser reloads.
  * **Strict Code Quality:** The project is strictly typed and linted using **ESLint** with the highly restrictive **Unicorn** plugin, alongside **Prettier** and **Husky** pre-commit hooks to maintain pristine code architecture.

-----

## ✨ Key Features

### 🔐 Authentication & Security

  * Client-side validation for login and password fields.
  * Automatic redirection for authenticated/unauthenticated users using `AuthService` and `sessionStorage`.
  * Seamless session restoration upon WebSocket reconnection.

### 👥 Real-Time User List

  * Live tracking of users' online/offline status.
  * Live global search to filter users by login.
  * Dynamic **Unread Messages Counter** for each contact, updated in real-time.

### 💬 Interactive Chat Mechanics

  * **Chronological History:** Complete message history loaded dynamically.
  * **Message Statuses:** Visual indicators for *Sent* (wait mark), *Delivered* (single check), and *Read* (double check).
  * **Context Menu (Edit/Delete):** Users can right-click their own messages to edit the text or delete them globally. Edited messages receive an `(edited)` tag.
  * **Smart Scrolling:** Auto-scrolls to the newest message when sending/receiving, and displays a visual divider for unread messages.
  * **Audio Notifications:** Custom sound effects for incoming and sent messages.

-----

## 💻 Tech Stack

  * **Core:** Vanilla TypeScript, HTML5
  * **Styling:** SCSS (CSS Modules), Glassmorphism UI design.
  * **Network:** WebSockets (Native API)
  * **Build Tool:** Vite
  * **Linting:** ESLint (Airbnb/Unicorn rules), Prettier
  * **Git flow:** Husky, lint-staged
