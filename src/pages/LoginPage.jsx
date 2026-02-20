import "../index.css";
import { useState, useEffect ,useRef} from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function LoginPage() {
   
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [user, setUser] = useState(null);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");
  

const navigate = useNavigate();
  const hasRedirected = useRef(false); 

  // ✅ SINGLE AUTH CHECK
  useEffect(() => {
  if (hasRedirected.current) return;

  const checkAuth = async () => {
    // 1️⃣ Safe localStorage check
    let storedUser = null;
    try {
      const raw = localStorage.getItem("user");
      storedUser = raw ? JSON.parse(raw) : null;
    } catch {
      localStorage.removeItem("user");
    }

    if (storedUser && storedUser.id) {
      hasRedirected.current = true;
      navigate("/LoginProfile", { replace: true });
      return;
    }

    // 2️⃣ Server session check
    try {
      const res = await fetch(
        "http://localhost/signup/server/check_session.php",
        { credentials: "include" }
      );

      const data = await res.json();

      if (data.loggedIn && data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("isLogin", "true");

        hasRedirected.current = true;
        navigate("/LoginProfile", { replace: true });
      }
    } catch {
      // no active session → stay on login page
    }
  };

  checkAuth();
}, [navigate]);

const handleLogin = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess("");

  try {
    const res = await fetch("http://localhost/signup/server/login.php", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.success && data.user) {
      // ✅ SAVE CLEAN JSON
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("isLogin", "true");

      navigate("/LoginProfile");
    } else {
      setError(data.message || "Login failed");
    }
  } catch (err) {
  
    setError("Server error");
  }
};
 
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setForgotMessage("");

    try {
      const res = await fetch("http://localhost/signup/server/forgot_password.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail }),
      });
      const data = await res.json();
      setForgotMessage(data.message);

      if (data.success) {
        setTimeout(() => setShowResetPassword(false), 3000);
      }
    } catch (err) {
      setForgotMessage("Error: " + err.message);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setForgotMessage("");

    if (newPassword !== confirmPassword) {
      setForgotMessage("Passwords do not match.");
      return;
    }
    try {
      const res = await fetch("http://localhost/signup/server/reset_password.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail, newPassword }),
      });
      const data = await res.json();
      setForgotMessage(data.message);

      if (data.success) {
        setTimeout(() => setShowResetPassword(false), 2000);
      }
    } catch (err) {
      setForgotMessage("Error: " + err.message);
    }
  };

  return (
    <div className="loginpage">
      <div className="loginpage-background">
        <div className="loginpage-box">
          <div className="loginpage-box-text">Login</div>
          <br />
          {!showResetPassword ? (
            <>
              <form onSubmit={handleLogin}>
                <input
                  className="login-box-text-input"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <br />
                <input
                  className="login-box-text-input"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <br />
                <button className="login-box-text-button" type="submit">
                  Login
                </button>
              </form>
              <p
                className="login-box-text-bottom1"
                style={{ cursor: "pointer", color: "maroon" }}
                onClick={() => setShowResetPassword(true)}
              >
                Forgot Password?
              </p>

              <p style={{ marginTop: "10px", fontWeight: "600", color: "maroon" }}>
                Don't have an account?{" "}
                <Link to="/Signup" style={{ color: "blue", textDecoration: "none" }}>
                  Sign Up
                </Link>
              </p>
                
      
              {success && <p style={{ color: "maroon" }}>{success}</p>}
              {error && <p style={{ color: "maroon", fontWeight: "600" }}>{error}</p>}
            </>
          ) : (
            <>
              <form className="reset-password-form" onSubmit={handleResetPassword}>
                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button type="submit">Reset Password</button>
              </form>

              <p className="reset-password-back" onClick={() => setShowResetPassword(false)}>
                Back to Login
              </p>
             {forgotMessage && <p className="reset-password-message">{forgotMessage}</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoginPage;








