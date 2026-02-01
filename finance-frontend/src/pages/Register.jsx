import { useState } from "react";
import { registerUser } from "../services/api";
import { Link } from "react-router-dom";
import "./Login.css";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const result = await registerUser(email, password);
      alert(result.message);
    } catch (error) {
        console.error("Registration error:", error);
      alert("Server error");
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleRegister}>
        <h2>Register</h2>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Register</button>
        <p style={{ textAlign: "center", marginTop: "10px" }}>
  Already have an account? <Link to="/">Login</Link>
</p>
      </form>
    </div>
  );
}

export default Register;