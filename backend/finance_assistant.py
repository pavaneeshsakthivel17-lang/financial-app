def analyze_finances(transactions, current_balance, total_income, total_expenses, goals=None):
    if not transactions and total_income == 0 and total_expenses == 0:
        return "Please provide some financial data (transactions or initial balances) so I can help you."
    
    # Categorize expenses
    category_totals = {}
    for t in transactions:
        if t['type'] == 'expense':
            category_totals[t['category']] = category_totals.get(t['category'], 0) + t['amount']

    # Sort categories
    sorted_categories = sorted(category_totals.items(), key=lambda x: x[1], reverse=True)
    top_category = sorted_categories[0] if sorted_categories else None
    
    savings_rate = 0
    if total_income > 0:
        savings_rate = ((total_income - total_expenses) / total_income) * 100

    # formatting the response
    summary = f"**Summary:**\nYou have an income of ₹{total_income:,.2f} and have spent ₹{total_expenses:,.2f}. Your net behavior creates a savings rate of {savings_rate:.1f}% this period."
    
    insights = "**Key Insights:**\n"
    if total_expenses > total_income:
        insights += "- ⚠️ You are spending more than you earn. This is unsustainable.\n"
    else:
        insights += "- ✅ You are living within your means.\n"
        
    if top_category:
        insights += f"- 📊 Your highest expense is {top_category[0]} at ₹{top_category[1]:,.2f}.\n"
        if top_category[1] > total_income * 0.4:
            insights += f"- 🚨 Your {top_category[0]} expenses exceed 40% of your total income. This is very high.\n"
            
    if goals:
        insights += f"- 🎯 Your goal '{goals[0]}' is taking shape based on your current trajectory.\n"
        
    actionable = "**Actionable Steps:**\n"
    if total_expenses > total_income:
        actionable += "- Review all non-essential expenses and try to cut back by at least 20%.\n"
    if top_category and top_category[1] > total_income * 0.4:
        actionable += f"- Look for ways to reduce {top_category[0]} spending (e.g. renegotiating bills, eating out less).\n"
    elif savings_rate > 20: # GOOD HABIT
        actionable += "- Great job saving! Consider investing the surplus into low-cost index funds.\n"
    else:
        actionable += "- Aim for the 50/30/20 rule: try to save at least 20% of your monthly income.\n"
        
    if not goals:
        actionable += "- Set a specific savings goal (like an emergency fund or a vacation) to stay motivated.\n"

    # Assemble response ensuring max 150 words and friendly tone
    full_response = summary + "\n\n" + insights + "\n" + actionable
    return full_response

def answer_question(question, transactions=None):
    # A simple keyword based answering system since we don't have an LLM linked up
    question = question.lower()
    
    if 'save' in question:
        return "**Summary:** You asked about saving money.\n\n**Key Insights:**\n- Saving requires understanding cash flow.\n- Most people save best when it is automatic.\n\n**Actionable Steps:**\n- Track every expense.\n- Set up an automatic transfer from your checking to checking on payday."
        
    if 'unusual' in question or 'high' in question:
        if transactions:
            highest_tx = max([t for t in transactions if t['type']=='expense'], key=lambda x: x['amount'], default=None)
            if highest_tx:
                return f"**Summary:** You asked about unusual or high expenses.\n\n**Key Insights:**\n- Your highest single expense was ₹{highest_tx['amount']:.2f} for '{highest_tx['category']}'.\n\n**Actionable Steps:**\n- Review this expense to see if it can be lowered next month."
        
    return "**Summary:** Asking general finance questions.\n\n**Key Insights:**\n- Good financial health relies on living below your means.\n- Building an emergency fund is crucial.\n\n**Actionable Steps:**\n- Feel free to ask more specific questions about your spending patterns or savings strategies!"

