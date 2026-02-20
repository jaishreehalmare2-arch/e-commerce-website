// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { TiArrowBack } from "react-icons/ti";

// function LoginProfile() {
//   const [user, setUser] = useState(null);
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showOrders, setShowOrders] = useState(false);

//   const navigate = useNavigate();

 
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");

//     if (!storedUser) {
//       navigate("/LoginPage");
//       return;
//     }

//     const parsedUser = JSON.parse(storedUser);
//     setUser(parsedUser);
//     setLoading(false);
//   }, [navigate]);


//   const fetchOrders = async () => {
//     try {
//       const res = await fetch(
//         "http://localhost/signup/server/login_order.php",
//         {
//           method: "GET",
//           credentials: "include",
//         }
//       );

//       const data = await res.json();

//       if (data.success) {
//         setOrders(data.orders || []);
//       } else {
//         setOrders([]);
//         alert("No orders found");
//       }

//       setShowOrders(true); 
//     } catch (err) {
//       console.error("Order fetch error:", err);
//       alert("Failed to fetch orders");
//     }
//   };

  
//   const handleLogout = async () => {
//     try {
//       const res = await fetch(
//         "http://localhost/signup/server/logout.php",
//         {
//           method: "POST",
//           credentials: "include",
//           headers: { "Content-Type": "application/json" },
//         }
//       );

//       const text = await res.text();
//       if (!text) throw new Error("Empty response");

//       const data = JSON.parse(text);

//       if (data.success) {
//         localStorage.clear();
//         setUser(null);
//         navigate("/", { replace: true });
//       } else {
//         alert(data.message || "Logout failed");
//       }
//     } catch (err) {
//       alert("Something went wrong: " + err.message);
//     }
//   };

//   if (loading) return <p>Loading...</p>;
//   if (!user) return null;

//   return (
//     <div className="main-background">
//       <div className="loginprofile-container">

      
//         <div className="back-arrow" onClick={() => navigate("/")}>
//           <TiArrowBack />
//         </div>

   
//         <div className="loginprofile-avatar">
//           <img
//             src={user.avatar || "./image/profile.jpg"}
//             alt="Profile"
//           />
//           <h2 className="loginprofile-title">ACCOUNT</h2>
//         </div>

   
//         <div className="loginprofile-info-card">
//           <h3 className="loginprofile-section-title">
//             Login Information
//           </h3>
//           <p><b>Name:</b> {user.name}</p>
//           <p><b>Email:</b> {user.email}</p>
//         </div>

//         <hr className="loginprofile-separator" />

     
//         <button
//           onClick={fetchOrders}
//           className="layout-button"
//           style={{ marginBottom: "15px" }}
//         >
//           📦 View Order History
//         </button>

        
//         {showOrders && (
//           <div className="loginprofile-orders-section">
//             <h3 className="loginprofile-section-title">
//               Order History
//             </h3>

//             {orders.length === 0 && (
//               <p className="loginprofile-no-orders">
//                 No orders yet
//               </p>
//             )}

//             {orders.map((order) => (
//               <div
//                 key={order.id}
//                 className="loginprofile-order-card"
//               >
//                 <p>
//                   <b>Order ID:</b> {order.id} <br />
//                   <b>Amount:</b> ₹{order.amount} <br />
//                   <b>Status:</b> {order.status}
//                 </p>

//                 <ul>
//                   {order.cart_items?.map((item, i) => (
//                     <li key={i} className="order-item">
//                       <img
//                         src={
//                           item.image ||
//                           "https://i.ibb.co/0QJ5F0M/default-product.png"
//                         }
//                         alt={item.title}
//                         className="order-item-img"
//                       />

//                       <div className="order-item-info">
//                         <b className="order-item-title">
//                           {item.title}
//                         </b>
//                         <div className="order-item-meta">
//                           Size: {item.size || "N/A"} × {item.quantity}
//                         </div>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         )}

       
//         <button
//           onClick={handleLogout}
//           className="layout-button"
//           style={{ marginTop: "20px" }}
//         >
//           ➡️ Logout
//         </button>

//       </div>
//     </div>
//   );
// }

// export default LoginProfile;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginProfile() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("profile"); // active section
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/LoginPage");
      return;
    }
    setUser(JSON.parse(storedUser));
    setLoading(false);
  }, [navigate]);

  // Fetch orders
  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost/signup/server/login_order.php", {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) setOrders(data.orders);
      else setOrders([]);
      setActiveTab("orders");
    } catch (err) {
      console.error("Order fetch error:", err);
      alert("Failed to fetch orders");
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost/signup/server/logout.php", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      const text = await res.text();
      const data = JSON.parse(text || "{}");
      if (data.success) {
        localStorage.clear();
        setUser(null);
        navigate("/", { replace: true });
      } else alert(data.message || "Logout failed");
    } catch (err) {
      alert("Something went wrong: " + err.message);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!user) return null;

  return (
    <div className="profile-page">
      {/* ===== Sidebar ===== */}
      <div className="profile-sidebar">
      <div className="sidebar-profile-box">
          <img
            src={user.avatar || "./image/loginprofile.jpg"}
            alt="Profile"
            className="sidebar-profile-img"
          />
          <p className="sidebar-profile-name"> Hello,<br></br> {user.name}</p>
         
        </div>
     
        

        <div className="sidebar-buttons">
          <button
            className={activeTab === "profile" ? "active" : ""}
            onClick={() => setActiveTab("profile")}
          >
            Profile
          </button>
          <button
            className={activeTab === "edit" ? "active" : ""}
            onClick={() => setActiveTab("edit")}
          >
            Edit Profile
          </button>

          <button
  className={activeTab === "rating" ? "active" : ""}
  onClick={() => setActiveTab("rating")}
>
   Rate Us
</button>
         
          <button onClick={fetchOrders}>Orders</button><hr></hr>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* ===== Main Content ===== */}
      <div className="profile-content">
        {activeTab === "profile" && <ProfileInfo user={user} />}
        {activeTab === "edit" && <EditProfileForm user={user} />}
        {activeTab === "orders" && <OrderHistory orders={orders} />}
        {activeTab === "rating" && <MyRating />}

      </div>
    </div>
  );
}

// ===== Profile Info Component =====
function ProfileInfo({ user }) {
  return (
    <div>
      <h2>Profile Information</h2>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
     
    </div>
  );
}

// ===== Edit Profile Form Component =====
function EditProfileForm({ user }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Updated Name: ${name}, Email: ${email}`);
    // TODO: send API request to save changes
  };

  return (
    <div>
      <h2>Edit Profile</h2>
      <form onSubmit={handleSubmit}>
        <label>Name :&nbsp; </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        /><br></br>
        <label>Email :&nbsp; </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        /><br></br>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

function MyRating() {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  // 🔹 FETCH USER RATING HERE
  useEffect(() => {
    fetch("http://localhost/signup/server/get_user_rating.php", {
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setRating(data.rating);
          setReview(data.review);
        }
      });
  }, []);

  const handleSubmit = async () => {
    await fetch("http://localhost/signup/server/update_rating.php", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, review }),
    });

    alert("Rating Saved ❤️");
  };

  return (
    <div>
      <h2>My Rating</h2>

      {[1,2,3,4,5].map(star => (
        <span
          key={star}
          onClick={() => setRating(star)}
          style={{
            fontSize: "28px",
            cursor: "pointer",
            color: star <= rating ? "gold" : "gray"
          }}
        >
          ★
        </span>
      ))}

      <br />

      <textarea
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />

      <br />

      <button onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}


// ===== Order History Component =====
function OrderHistory({ orders }) {
  return (
    <div>
      <h2>Orders</h2>
      {orders.length === 0 && <p>No orders yet.</p>}

      {orders.map((order) => (
        <div key={order.id} className="loginprofile-order-card">
          <p>
            <b>Order ID:</b> {order.id} <br />
            <b>Amount:</b> ₹{order.amount} <br />
            <b>Status:</b> {order.status}
          </p>
          <ul>
            {order.cart_items?.map((item, i) => (
              <li key={i} className="order-item">
                <img
                  src={
                    item.image ||
                    "https://i.ibb.co/0QJ5F0M/default-product.png"
                  }
                  alt={item.title}
                  className="order-item-img"
                />
                <div className="order-item-info">
                  <b className="order-item-title">{item.title}</b>
                  <div className="order-item-meta">
                    Size: {item.size || "N/A"} × {item.quantity}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default LoginProfile;
