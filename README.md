# Package Sorter Monorepo Instructions

This repository contains three main components: a Node.js Express backend, an Angular frontend, and a Python Flask API.

## 1. Node.js Express Server (`node-express`)

This server handles the primary API logic and the WebSocket server for real-time updates.

* **Directory:** `node-express/`
* **Port:**
  * HTTP Server: `3000`
  * WebSocket Server: `3001`

### Running the Node.js Server

Open a terminal and run:

```bash
cd node-express
npm install   # Run only once to install dependencies
npm run dev   # Starts the server with nodemon (auto-reload)
```

---

## 2. Angular Frontend (`package-ui`)

The user interface for the application, built with Angular and PrimeNG.

* **Directory:** `package-ui/`
* **Port:** `4200` (Default Angular CLI port)

### Running the Angular App

Open a *new* terminal and run:

```bash
cd package-ui
npm install   # Run only once to install dependencies
ng serve      # Starts the development server
```

Once running, access the application at: [http://localhost:4200](http://localhost:4200)

---

## 3. Python Flask API (`python`)

A separate backend service for specific package sorting logic, demonstrating multi-language backend integration.

* **Directory:** `python/`
* **Port:** `5000`

### Running the Python Server

Open a *new* terminal and run:

```bash
cd python
# It is recommended to create a virtual environment first, but to run directly:
pip install -r requirements.txt  # Install dependencies (Flask, flask-cors)
python app.py                    # Starts the Flask server
```

The server will be available at [http://localhost:5000](http://localhost:5000).

---

## Summary of Ports

| Service | Port | URL |
| :--- | :--- | :--- |
| **Frontend (Angular)** | `4200` | `http://localhost:4200` |
| **Backend (Express)** | `3000` | `http://localhost:3000` |
| **WebSockets** | `3001` | `ws://localhost:3001` |
| **Backend (Python)** | `5000` | `http://localhost:5000` |
