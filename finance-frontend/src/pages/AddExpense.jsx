import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addExpense } from "../services/api";   // IMPORTANT

function AddExpense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await addExpense(title, Number(amount)); //  API CALL
      alert(result.message);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Error adding expense");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Add Expense</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Save Expense</button>
      </form>
    </div>
  );
}

export default AddExpense;