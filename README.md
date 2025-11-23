# Tic-Tac-Toe Bot (React + Node.js)

A simple tic-tac-toe game with an AI opponent.  
The bot is implemented in JavaScript using the **minimax algorithm with alpha–beta pruning** and exposed through a small **Node.js + Express** backend.  
A **React** frontend lets you play against the bot in the browser.

---

## Features

- Play tic-tac-toe in the browser
- Bot uses minimax + alpha–beta pruning for optimal moves
- Simple REST API: send current board, get back bot move + winner info
- React UI talking to a Node.js/Express backend

---

## Tech Stack

- **Frontend:** React
- **Backend:** Node.js, Express
- **AI:** Minimax with alpha–beta pruning (pure JavaScript)

---

## Project Structure (high level)

- `backend/` – Node.js + Express server and bot logic  
  - `src/bot/` – minimax, helpers, and move evaluation  
  - `src/controllers/`, `src/routes/` – HTTP endpoint wiring
- `tic-tac-toe/` – React application (UI components, styles, assets)

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm or yarn

### 1. Backend

```bash
cd backend
npm install
npm start     
