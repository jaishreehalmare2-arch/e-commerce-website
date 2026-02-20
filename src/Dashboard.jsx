import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AddProductPage from "./AddProductPage";
import { Link } from "react-router-dom";
import Reviews from "./pages/Reviews"; // adjust path if needed


function Dashboard() {
  const [active, setActive] = useState("dashboard");
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [dashboardData, setDashboardData] = useState({ users: 0, orders: 0, revenue: 0 });
  const navigate = useNavigate();

console.log("Stored user:", localStorage.getItem("user"));

  useEffect(() => {
  const isAdminLogin = localStorage.getItem("isAdminLogin");
  const rawAdmin = localStorage.getItem("admin");

  if (isAdminLogin !== "true" || !rawAdmin) {
    navigate("/DashboardLogin", { replace: true });
    return;
  }

  try {
    const parsedAdmin = JSON.parse(rawAdmin);
    setUser(parsedAdmin); // you can rename user → admin later
  } catch (err) {
    console.error("Invalid admin data");
    localStorage.removeItem("admin");
    localStorage.removeItem("isAdminLogin");
    navigate("/DashboardLogin", { replace: true });
  }
}, [navigate]);

  useEffect(() => {
  fetch("http://localhost/signup/server/dashboard_data.php", {
    credentials: "include",
  })
    .then(async (res) => {
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status}: ${text}`);
      }
      return res.json();
    })
    .then((data) => setDashboardData(data))
    .catch((err) => {
      console.error("Dashboard fetch error:", err.message);
      alert("You are not authorized or session expired");
    });
}, []);
 
useEffect(() => {
    if (active === "reviews") {
      fetch("http://localhost/signup/server/get_review.php", {
        credentials: "include",
      })
        .then((res) => res.json())
        .then((data) => setReviews(data))
        .catch((err) => console.error("Error fetching reviews:", err));
    }
  }, [active]);

//Logout function
  const handleLogout = async () => {
  try {
    const res = await fetch("http://localhost/signup/server/logout.php", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();

    if (data.success) {
      localStorage.removeItem("admin");
      localStorage.removeItem("isAdminLogin");
      setUser(null);
      navigate("/DashboardLogin", { replace: true });
    } else {
      alert(data.message || "Logout failed");
    }
  } catch (err) {
    alert("Something went wrong: " + err.message);
  }
};




  
if (!user) {
  return <p style={{ padding: "20px" }}>Checking admin access...</p>;
}
  return (
    <div className="dashboard-layout">
      <div className="sidebar">
        <h2 style={{ marginBottom: "30px" }}>Dashboard</h2>
        <p onClick={() => setActive("dashboard")} style={menuStyle(active === "dashboard")}>Dashboard</p>
        <p onClick={() => setActive("profile")} style={menuStyle(active === "profile")}>Profile</p>
        <p onClick={() => setActive("orders")} style={menuStyle(active === "orders")}>Orders</p>
         <p onClick={() => setActive("addproduct")} style={menuStyle(active === "addproduct")}>Add Product</p>
          <p onClick={() => setActive("reviews")} style={menuStyle(active === "reviews")}>Reviews</p>
        <hr style={{ margin: "20px 0", borderColor: "#cb5432ff" }} />

        <button onClick={handleLogout} className="layout-button">Logout</button>
        <br />
        <button
          className="layout-button"
          onClick={() => {
            if (window.history.length > 1) navigate(-1);
            else navigate("/");
          }}
        >
          ⬅ Back
        </button>
        <br />
        <button
          className="layout-button"
          onClick={() => {
            const userCheck = localStorage.getItem("user");
            if (!userCheck) {
              localStorage.setItem("afterLoginRedirect", "/ShoppingCart");
              alert("Please login first to open the cart");
              navigate("/DashboardLogin");
              return;
            }
            navigate("/ShoppingCart");
          }}
        >
          🛒 Go to Cart
        </button>
      </div>
      <div style={{ flex: 1 }}>    
      <div
          style={{
            background: "white",
            padding: "15px 20px",
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <h3 style={{ margin: 0 }}>
            {active.toUpperCase()}
            {user && (
              <span style={{ marginLeft: "10px", color: "#c21063ff", fontWeight: 600, fontSize: "17px" }}>
                | Welcome, {user.name}
              </span>
            )}
          </h3>
          <Link to="/">
          <img
            src="/image/logo2.png"
            alt="Logo"
            style={{ width: "210px", height: "80px", objectFit: "contain", cursor: "pointer", paddingTop: "10px" }}
          /></Link>
        </div>
        <div style={{ padding: "20px" }}>
          {active === "dashboard" && <DashboardHome dashboardData={dashboardData} />}
          {active === "profile" && <Profile user={user} setUser={setUser} />}
          {active === "orders" && <Orders />}
          {active === "addproduct" && <AddProductPage/>} 
          {active === "reviews" && <Reviews reviews={reviews} />}
        </div>
      </div>
    </div>
  );
}
export default Dashboard;

function DashboardHome({ dashboardData }) {
  return (
    <div className="cards">
      <Card title="Users" value={dashboardData.users} type="users" />
      <Card title="Orders" value={dashboardData.orders} type="orders" />
      <Card title="Revenue" value={`₹ ${dashboardData.revenue}`} type="revenue" />
       <Card title="New Users Today" value={dashboardData.newUsersToday} type=" newusers" />
      <Card title="Orders Today" value={dashboardData.ordersToday} type="neworders" />
    </div>
  );
}
function Profile({ user, setUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");

  const handleSave = () => {
    const updatedUser = { ...user, name };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEditing(false);
    alert("Name updated successfully");
  };

  return (
    <div className="profile-container">
      <h2 className="profile-title"> Profile</h2>
      <div className="profile-card">
        <p>
          <span className="profile-label">Name :</span>
          {isEditing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="profile-input"
            />
          ) : (
            <span className="profile-value">{user?.name}</span>
          )}
        </p>
        <p>
          <span className="profile-label">Email :</span>
          <span className="profile-value">{user?.email}</span>
        </p>

        {!isEditing ? (
          <button className="profile-btn" onClick={() => setIsEditing(true)}>Edit Name</button>
        ) : (
          <>
            <button className="profile-btn" onClick={handleSave}>Save</button>&nbsp;
            <button className="profile-btn" onClick={() => { setName(user?.name || ""); setIsEditing(false); }}>Cancel</button>
          </>
        )}
      </div>
    </div>
  );
}



function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
    useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost/signup/server/get_orders.php", {
          method: "GET",
          credentials: "include",
        });
        const data = await res.json();
        if (data.success) setOrders(data.orders);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <p>Loading orders...</p>;

  if (orders.length === 0) return <p>No orders yet.</p>;

  return (
    <div className="dashboard-orders">
      <h2>Orders</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Razorpay Order ID</th>
            <th>Razorpay Payment ID</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Cart Items</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.user_id}</td>
              <td>{order.razorpay_order_id}</td>
              <td>{order.razorpay_payment_id}</td>
              <td>₹{order.amount }</td> {/* converting paise to INR */}
              <td>{order.status}</td>
              <td>
                {order.cart_items.map((item, index) => (
                  <div key={index}>
                    {item.title} x {item.quantity} ({item.size})
                  </div>
                ))}
              </td>
              <td>{new Date(order.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Card({ title, value, type }) {
  return (
    <div className={`stat-card ${type}-card`}>
      <h4>{title}</h4>
      <p className="card-value">{value}</p>
    </div>
  );
}

function menuStyle(active) {
  return {
    padding: "10px",
    cursor: "pointer",
    background: active ? "#1e293b" : "transparent",
    borderRadius: "6px",
    marginBottom: "10px",
  };
}




