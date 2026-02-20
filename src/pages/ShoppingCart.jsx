import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext"; 
import "../ProductCard.css";

function ShoppingCart() {
  const { cartItems, setCartItems } = useCart();
  const [showRatePopup, setShowRatePopup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, [setCartItems]);

  // Check if user is logged in
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  // Remove item from cart
  const handleRemove = (index) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleOk = () => {
    navigate("/LoginProfile", {
      state: { MyRating: true },
    }); // redirect to rate page
  };
  // Calculate total
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0,
  );

  // Place order
  const handlePlaceOrder = async () => {
    if (!user) {
      navigate("/LoginPage", { replace: true });
      return;
    }
    if (!cartItems || cartItems.length === 0) {
      alert("Your cart is empty");
      return;
    }

    const cleanCart = cartItems.map((item) => ({
      product_id: item.product_id,
      title: item.title,
      price: Number(item.price),
      quantity: Number(item.quantity),
      size: item.size || "XL",
      image: item.image,
    }));

    try {
      // 1️ Create Razorpay order
      const res = await fetch("http://localhost/signup/server/payment.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ amount: totalAmount }),
      });

      const order = await res.json();
      console.log("PAYMENT RESPONSE:", order);

      if (!order.id) {
        alert("Order creation failed");
        return;
      }

      const razorpayName =
        cleanCart.length === 1
          ? cleanCart[0].title
          : `${cleanCart.length} Items from My Shop`;

      const razorpayDescription = cleanCart
        .map((item) => `${item.title} x ${item.quantity}`)
        .join(", ");

      const razorpayImage =
        cleanCart[0]?.image || "https://i.ibb.co/0QJ5F0M/default-logo.png";

      const options = {
        key: order.key,
        amount: order.amount,
        currency: "INR",
        order_id: order.id,

        // ✅ Razorpay UI display
        name: "INA BOUTIQUE",
        description: "Order Payment",
        image: razorpayImage,

        handler: async function (response) {
          try {
            const verifyRes = await fetch(
              "http://localhost/signup/server/verify.php",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  cart: cleanCart,
                  user_id: user.id,
                  user_email: user.email,
                  amount: totalAmount,
                }),
              },
            );
            const verifyData = await verifyRes.json();
            console.log("VERIFY RESPONSE FULL:", verifyData);
            alert(JSON.stringify(verifyData));

            if (verifyData.success) {
              alert("Payment successful ");
              setShowRatePopup(true);
              localStorage.removeItem("cart");
              setCartItems([]);
              // navigate("/");
            } else {
              alert("Payment verification failed ");
            }
          } catch (err) {
            console.error("Verification Error:", err);
            alert("Payment verification failed ");
          }
        },

        modal: {
          ondismiss: function () {
            console.log("Payment popup closed by user");
          },
        },

        // theme: { color: "#3399cc" },
        theme: { color: "#b0155e" },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      console.error("Payment Error:", err);
      alert("Payment failed ");
    }
  };

  return (
    <div className="cart-container">
      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "18px", marginTop: "30px" }}>
          <b>Your cart is empty</b>
        </p>
      ) : (
        <>
          <div>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Title</th>
                  <th>Size</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="cart-table-img"
                      />
                    </td>
                    <td>{item.title}</td>
                    <td>{item.size}</td>
                    <td>₹{item.price}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price * item.quantity}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleRemove(index)}
                        className="remove-btn"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cart-summary">
            <h3>
              Total Amount: ₹{totalAmount} &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;
            </h3>
            <button
              type="button"
              onClick={handlePlaceOrder}
              className="place-order-btn"
            >
              Place Order
            </button>
          </div>
        </>
      )}

      {showRatePopup && (
        <div className="rate-popup">
          <div className="rate-box">
            <h3>Rate Your Experience ⭐</h3>
            <p>Thank you for your order!</p>
            <button onClick={handleOk}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShoppingCart;
