import json
from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime, timedelta

# Import local module
import finance_assistant

app = Flask(__name__)
CORS(app)

# In-memory storage with some dummy data for initial load
dummy_transactions = []

db_transactions = dummy_transactions.copy()
next_id = 1

manual_overrides = {
    "balance": None,
    "income": None,
    "expense": None
}

@app.route("/api/transactions", methods=["GET"])
def get_transactions():
    return jsonify(db_transactions)

@app.route("/api/transactions", methods=["POST"])
def add_transaction():
    global next_id
    data = request.json
    new_t = {
        "id": next_id,
        "date": data.get("date", ""),
        "amount": float(data.get("amount", 0.0)),
        "type": data.get("type", "expense"),
        "category": data.get("category", ""),
        "description": data.get("description", "")
    }
    next_id += 1
    db_transactions.append(new_t)
    return jsonify(new_t)

@app.route("/api/transactions/<int:transaction_id>", methods=["DELETE"])
def delete_transaction(transaction_id):
    global db_transactions
    db_transactions = [t for t in db_transactions if t['id'] != transaction_id]
    return jsonify({"status": "success"})

@app.route("/api/dashboard_stats", methods=["GET"])
def get_dashboard_stats():
    base_income = manual_overrides['income'] if manual_overrides['income'] is not None else 0.0
    base_expense = manual_overrides['expense'] if manual_overrides['expense'] is not None else 0.0
    
    tx_income = sum(t['amount'] for t in db_transactions if t['type'] == 'income')
    tx_expense = sum(t['amount'] for t in db_transactions if t['type'] == 'expense')
    
    income = base_income + tx_income
    expense = base_expense + tx_expense
    
    base_balance = manual_overrides['balance'] if manual_overrides['balance'] is not None else (base_income - base_expense)
    balance = base_balance + tx_income - tx_expense

    return jsonify({
        "balance": balance,
        "income": income,
        "expense": expense
    })

@app.route("/api/dashboard_stats", methods=["POST"])
def update_dashboard_stats():
    data = request.json
    if "balance" in data: manual_overrides["balance"] = float(data["balance"]) if data["balance"] != "" else None
    if "income" in data: manual_overrides["income"] = float(data["income"]) if data["income"] != "" else None
    if "expense" in data: manual_overrides["expense"] = float(data["expense"]) if data["expense"] != "" else None
    return get_dashboard_stats()

@app.route("/api/assistant/analyze", methods=["GET"])
def assistant_analyze():
    # Calling the smart assistant logic
    base_income = manual_overrides['income'] if manual_overrides['income'] is not None else 0.0
    base_expense = manual_overrides['expense'] if manual_overrides['expense'] is not None else 0.0
    
    tx_income = sum(t['amount'] for t in db_transactions if t['type'] == 'income')
    tx_expense = sum(t['amount'] for t in db_transactions if t['type'] == 'expense')
    
    income = base_income + tx_income
    expense = base_expense + tx_expense
    
    base_balance = manual_overrides['balance'] if manual_overrides['balance'] is not None else (base_income - base_expense)
    balance = base_balance + tx_income - tx_expense

    response = finance_assistant.analyze_finances(db_transactions, balance, income, expense)
    return jsonify({"reply": response})

@app.route("/api/assistant/chat", methods=["POST"])
def assistant_chat():
    data = request.json
    message = data.get("message", "")
    # Calling the smart assistant logic with a user question
    response = finance_assistant.answer_question(message, db_transactions)
    return jsonify({"reply": response})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000, debug=True)
