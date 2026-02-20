import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

function DashboardLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

// Check if admin is already logged in
  useEffect(() => {
    const isAdminLogin = localStorage.getItem("isAdminLogin");
    if (isAdminLogin) {
      // Admin already logged in, redirect to dashboard
      navigate("/Dashboard", { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost/signup/server/dashboard_login.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
          email: email.trim(),
          password: password.trim(),
         }),
        }
      );

      const data = await res.json();

      // 🔐 ADMIN CHECK (CORRECT)
      if (data.success && data.admin) {
        localStorage.setItem("admin", JSON.stringify(data.admin));
        localStorage.setItem("isAdminLogin", "true");
        navigate("/Dashboard");
      } else {
        setError(data.message || "Access denied. Admin only.");
      }
    } catch (err) {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  
  return (
    <div className="dashboard-login-container">
      <form className="dashboard-login-box" onSubmit={handleLogin}>
        <h2>Admin Dashboard Login</h2>

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {error && <p className="login-error">{error}</p>}
      </form>
      <br></br>
    </div>
  );
}

export default DashboardLogin;
