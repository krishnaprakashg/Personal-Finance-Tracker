import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addIncome } from "../services/api";

function AddIncome() {
  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await addIncome(source, Number(amount));
    alert(result.message);
    navigate("/dashboard");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Add Income</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Income source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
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
        <button type="submit">Save Income</button>
      </form>
    </div>
  );
}

export default AddIncome;