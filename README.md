# 💸 Smart Expense Manager & Financial Assistant

Welcome to the **Smart Expense Manager**, a fully functional, premium personal finance application. This application empowers users to take control of their finances by tracking transactions, managing financial totals (income, expenses, and balance), and interacting with an intelligent AI assistant that provides actionable financial advice.

## 🌟 Features

*   **📊 Dashboard & Transaction Tracking:** Easily log, edit, and categorize your transactions.
*   **💳 Financial Totals Management:** Automatically calculates and displays your current balance, total income, and total expenses.
*   **🤖 AI Financial Assistant:** A built-in AI assistant that analyzes your spending habits and provides tailored, actionable advice to meet your financial goals.
*   **⚡ Modern & Fast:** Built with a responsive React frontend and a lightning-fast FastAPI backend.
*   **📱 Responsive Design:** Premium aesthetic design that works across all devices and screen sizes.

---

## 🏗️ Architecture

The app is divided into two main components:
1.  **Frontend**: A modern web application built with React and Vite.
2.  **Backend**: A robust REST API built with Python, FastAPI, and Uvicorn.

### Tech Stack
*   **Frontend**: React 19, Vite, HTML/CSS/JS
*   **Backend**: Python, FastAPI, Uvicorn, Pydantic
*   **AI Integration**: Custom Financial Assistant Logic

---

## 🚀 Getting Started

Follow these instructions to get the application running on your local machine.

### Prerequisites

Ensure you have the following installed:
*   [Node.js](https://nodejs.org/) (v16.x or later)
*   [Python](https://www.python.org/) (3.8 or later)
*   Git

### 1. Clone the Repository

```bash
git clone git@github.com:pavaneeshsakthivel17-lang/financial-app.git
cd financial-app
```

### 2. Backend Setup (FastAPI)

Navigate to the backend directory and set up the Python environment:

```bash
cd backend
# Create a virtual environment (optional but recommended)
python -m venv venv
# On Windows, activate with:
venv\Scripts\activate
# On macOS/Linux, activate with:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the FastAPI server
uvicorn server:app --reload
```
The backend API will be running at `http://localhost:8000`. You can visit `http://localhost:8000/docs` to see the automated API documentation.

### 3. Frontend Setup (React/Vite)

Open a new terminal, navigate to the frontend directory, and start the development server:

```bash
cd frontend

# Install Node.js dependencies
npm install

# Start the Vite development server
npm run dev
```
The frontend will be running at `http://localhost:5173`. Open this URL in your browser to interact with the application.

---

## 📂 Project Structure

```text
financial-app/
├── backend/                  # Python FastAPI Backend
│   ├── finance_assistant.py  # Core logic for the AI financial assistant
│   ├── server.py             # FastAPI application and route definitions
│   └── requirements.txt      # Python dependencies
├── frontend/                 # React Frontend
│   ├── public/               # Static assets
│   ├── src/                  # React source code (components, styles, etc.)
│   ├── package.json          # Node.js dependencies
│   └── vite.config.js        # Vite configuration
└── README.md                 # This file
```

## 🤝 Contributing

We welcome contributions! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request
