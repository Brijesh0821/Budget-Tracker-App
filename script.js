class Transaction {
  constructor(title, amount, type) {
    this.id = Date.now();
    this.title = title;
    this.amount = Number(amount);
    this.type = type;
    this.timestamp = new Date().toLocaleString();
  }
}

class BudgetTracker {
  constructor() {
    this.transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    this.loadTransactions();
    document.getElementById('transaction-form').onsubmit = this.addTransaction.bind(this);
    document.getElementById('clear-all').onclick = this.clearAll.bind(this);
  }

  addTransaction(e) {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const amount = document.getElementById('amount').value;
    const type = document.getElementById('type').value;
    if (!title || !amount) return;
    const transaction = new Transaction(title, amount, type);
    this.transactions.push(transaction);
    this.saveAndRender();
    e.target.reset();
  }

  deleteTransaction(id) {
    this.transactions = this.transactions.filter(t => t.id !== id);
    this.saveAndRender();
  }

  clearAll() {
    this.transactions = [];
    this.saveAndRender();
  }

  saveAndRender() {
    localStorage.setItem('transactions', JSON.stringify(this.transactions));
    this.loadTransactions();
  }

  loadTransactions() {
    const list = document.getElementById('transaction-list');
    list.innerHTML = '';
    let income = 0, expense = 0;
    this.transactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      else expense += t.amount;
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${t.timestamp} | ${t.title} | ₹${t.amount} | ${t.type}</span>
        <button onclick="tracker.deleteTransaction(${t.id})">Delete</button>
      `;
      list.appendChild(li);
    });
    document.getElementById('total-income').textContent = income;
    document.getElementById('total-expense').textContent = expense;
    document.getElementById('net-balance').textContent = income - expense;
  }
}

const tracker = new BudgetTracker();