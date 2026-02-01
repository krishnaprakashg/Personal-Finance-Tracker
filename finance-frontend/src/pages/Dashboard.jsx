import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getExpenses, getIncomes, deleteExpense, deleteIncome } from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);

  // Fetch expenses
  useEffect(() => {
    const fetchExpenses = async () => {
      const data = await getExpenses();
      setExpenses(data);
    };
    fetchExpenses();
  }, []);

  // Fetch incomes
  useEffect(() => {
    const fetchIncomes = async () => {
      const data = await getIncomes();
      setIncomes(data);
    };
    fetchIncomes();
  }, []);

  // Calculations
  const totalExpense = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
  const totalIncome = incomes.reduce((sum, inc) => sum + Number(inc.amount), 0);
  const balance = totalIncome - totalExpense;

  // Delete handlers
  const handleDeleteExpense = async (id) => {
    await deleteExpense(id);
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const handleDeleteIncome = async (id) => {
    await deleteIncome(id);
    setIncomes(incomes.filter((inc) => inc.id !== id));
  };

  return (
    <div className="dashboard">
      <h1>Finance Dashboard</h1>

      {/* Summary Cards */}
      <div className="summary">
        <div className="card income">
          <h3>Total Income</h3>
          <p>₹ {totalIncome}</p>
        </div>

        <div className="card expense">
          <h3>Total Expense</h3>
          <p>₹ {totalExpense}</p>
        </div>

        <div className="card balance">
          <h3>Balance</h3>
          <p>₹ {balance}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="actions">
        <button onClick={() => navigate("/add-income")}>Add Income</button>
        <button onClick={() => navigate("/add-expense")}>Add Expense</button>
      </div>

      {/* Expense List */}
      <h2>Recent Expenses</h2>
      <ul style={{ paddingLeft: "20px" }}>
        {expenses.map((exp) => (
          <li
            key={exp.id}
            style={{
              marginBottom: "8px",
              padding: "6px 0",
              borderBottom: "1px solid #ccc",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <span>{exp.title} - ₹{exp.amount}</span>

            <button
              onClick={() => handleDeleteExpense(exp.id)}
              style={{
                backgroundColor: "#e74c3c",
                color: "white",
                border: "none",
                padding: "4px 8px",
                borderRadius: "3px",
                cursor: "pointer"
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#c0392b")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#e74c3c")}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Income List */}
      <h2>Recent Incomes</h2>
      <ul style={{ paddingLeft: "20px" }}>
        {incomes.map((inc) => (
          <li
            key={inc.id}
            style={{
              marginBottom: "8px",
              padding: "6px 0",
              borderBottom: "1px solid #ccc",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <span>{inc.source} - ₹{inc.amount}</span>

            <button
              onClick={() => handleDeleteIncome(inc.id)}
              style={{
                backgroundColor: "#27ae60",
                color: "white",
                border: "none",
                padding: "4px 8px",
                borderRadius: "3px",
                cursor: "pointer"
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#1e8449")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#27ae60")}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;