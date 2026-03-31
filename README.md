# SmartFinance.io ✨

A fully functional, premium-styled personal finance and expense manager application. SmartFinance helps you track transactions, manage financial totals, and receive actionable financial advice—all with a beautiful glassmorphism design.

## Features

- **Dashboard**: Track your income, expenses, and overall balance. Add and manage transactions effortlessly.
- **AI Financial Assistant ✨**: An intelligent assistant that analyzes your financial data using key insights and actionable steps to help you stay on budget.
- **Transactions Management**: Complete tracking by category with Indian currency (INR) formatting. 
- **Premium Aesthetics**: Built with a sleek, vibrant dark mode featuring glassmorphism elements, dynamic micro-animations, and responsive layout.

## Tech Stack

- **Frontend**: React 19, Vite, Vanilla CSS 
- **Backend**: Python, FastAPI, Uvicorn, Pydantic

## Getting Started

### Prerequisites
- Node.js (for frontend)
- Python 3.8+ (for backend)

### 1. Backend Setup

Navigate to the backend directory and install the dependencies:
```bash
cd backend
pip install -r requirements.txt
```

Start the FastAPI server:
```bash
uvicorn main:app --reload --port 8000
```
*(Ensure that the entry point matches your fastapi filename, for instance `finance_assistant.py` or `main.py`)*

### 2. Frontend Setup

Navigate to the frontend directory:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```

### 3. Usage

Once both servers are running, access the web app through the local URL provided by Vite (typically `http://localhost:5173`). Have fun managing your finances and chatting with the AI assistant!

## Contributing

Contributions are welcome! If you want to add new features or fix bugs, feel free to open a pull request or an issue.
