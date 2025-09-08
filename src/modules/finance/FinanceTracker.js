import React, { useState, useEffect } from "react";
import { FaMoneyBillWave, FaPlusCircle, FaMinusCircle, FaTrash } from "react-icons/fa";
import "./FinanceTracker.css";

function FinanceTracker() {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = () => {
    if (amount.trim() !== "" && !isNaN(amount)) {
      setTransactions([
        ...transactions,
        { id: Date.now(), amount: parseFloat(amount), type },
      ]);
      setAmount("");
    }
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="finance-container">
      <h3>
        <FaMoneyBillWave style={{ color: "green", marginRight: "8px" }} />
        Finance Tracker
      </h3>

      <div className="balance">
        <p><strong>Balance:</strong> ₹{balance}</p>
        <p>
          Income: <span className="income">₹{income}</span> | 
          Expense: <span className="expense">₹{expense}</span>
        </p>
      </div>

      <div className="transaction-inputs">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button onClick={addTransaction}>Add</button>
      </div>

      <ul className="transactions-list">
        {transactions.map((t) => (
          <li key={t.id} className={t.type}>
            {t.type === "income" ? (
              <FaPlusCircle style={{ color: "green", marginRight: "6px" }} />
            ) : (
              <FaMinusCircle style={{ color: "red", marginRight: "6px" }} />
            )}
            ₹{t.amount}
            <button onClick={() => deleteTransaction(t.id)}>
              <FaTrash style={{ color: "darkred", marginLeft: "10px" }} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FinanceTracker;
