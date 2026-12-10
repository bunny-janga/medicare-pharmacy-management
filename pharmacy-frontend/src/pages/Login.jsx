import { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const response = await api.get("/users", {
      params: { email: email.trim().toLowerCase(), password }
    });

    if (response.data.length > 0) {
      localStorage.setItem("user", JSON.stringify(response.data[0]));
      navigate("/medicines");
      window.location.reload();
    } else {
      alert("Invalid Credentials");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Pharmacist Login</h1>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" required onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" required onChange={(e) => setPassword(e.target.value)} />
          <button className="auth-btn">Login</button>
        </form>
        <p>New here? <Link to="/signup">Create Account</Link></p>
      </div>
    </div>
  );
}

export default Login;
