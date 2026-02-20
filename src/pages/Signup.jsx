import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../index.css";

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost/signup/server/signup.php", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/", { replace: true });
        setMessage(data.message + ". You can now login.");
        setName("");
        setEmail("");
        setPassword("");
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      setMessage("Error: " + err.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom, #97065f, rgba(210, 53, 92, 0.5) 50%, #870438)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div className="signin-container" style={{ textAlign: "center" }}>
        <h2 style={{ color: "maroon" }}>Sign up</h2>
        <form onSubmit={handleSignup} noValidate className="signin-form">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <br />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <br />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <br />
          <button type="submit">Sign up</button>
        </form>

        <p style={{ fontWeight: "600", color: "maroon" }}>
          Already have an account?{" "}
          <Link
            to="/LoginPage"
            style={{ color: "blue", textDecoration: "none" }}
          >
            Login
          </Link>
        </p>

        {message && (
          <p style={{ color: "maroon", fontWeight: "600" }}>{message}</p>
        )}

      
      </div>
    </div>
  );
}
export default SignupPage;
