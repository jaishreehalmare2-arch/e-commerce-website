import { useEffect, useState } from "react";
import { useCart } from "./context/CartContext";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import ProductCard from "./ProductCard";

const AVAILABLE_SIZES = ["S", "M", "L", "XL", "XXL"];

function Products() {
  const [products, setProducts] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [quantities, setQuantities] = useState({});
  const { cartItems, setCartItems } = useCart();
  const [messages, setMessages] = useState({});

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetch("http://localhost/signup/server/get_product.php")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => alert("Failed to load products"));
  }, []);

  const handleSizeChange = (productId, size) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [productId]: size,
    }));
  };

  const increaseQty = (productId) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 1) + 1,
    }));
  };

  const decreaseQty = (productId) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max((prev[productId] || 1) - 1, 1),
    }));
  };

  const addToCart = (product) => {
    const userRaw = localStorage.getItem("user");
    const user = userRaw && userRaw !== "null" ? JSON.parse(userRaw) : null;

    if (!user) {
      alert("Please login to add products to cart");
      localStorage.setItem("redirectAfterLogin", "/ShoppingCart");
      navigate("/LoginPage");
      return;
    }

    const qty = quantities[product.id] || 1;
    const size = selectedSizes[product.id];

    if (!size) {
      return;
    }

    let updatedCart = [...cartItems];

    const existingIndex = updatedCart.findIndex(
      (item) => item.product_id === product.id && item.size === size,
    );

    if (existingIndex !== -1) {
      updatedCart[existingIndex].quantity += qty;
      updatedCart[existingIndex].totalPrice =
        updatedCart[existingIndex].quantity * updatedCart[existingIndex].price;
    } else {
      updatedCart.push({
        product_id: product.id,
        image: `http://localhost/signup/uploads/${product.image}`,
        title: product.title,
        price: product.price,
        quantity: qty,
        size,
        totalPrice: product.price * qty,
      });
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartItems(updatedCart); //  THIS IS THE KEY

    setMessages((prev) => ({
      ...prev,
      [product.id]: `${product.title} added to cart 🛒`,
    }));

    setTimeout(() => {
      setMessages((prev) => ({
        ...prev,
        [product.id]: "",
      }));
    }, 3000);
  };

  return (
    <div className="products-grid">
      {products.map((p) => {
        // ✅ DEFINE qty HERE (THIS FIXES YOUR ERROR)
        const qty = quantities[p.id] || 1;
        const totalPrice = p.price * qty;

        return (
          <div className="product-card" key={p.id}>
            <img
              src={`/image/${products.image}`}
              alt={p.name}
              onClick={() => navigate(`/product/${p.id}`)}
              style={{ cursor: "pointer" }}
            />

            {/*  PRICE BASED ON QTY */}
            <p className="price">₹{totalPrice}</p>

            <p className="product-title">{p.title}</p>

            {/* QUANTITY */}
            <div className="qty-box">
              <button onClick={() => decreaseQty(p.id)}>-</button>
              <span>{qty}</span>
              <button onClick={() => increaseQty(p.id)}>+</button>
            </div>

            {/* SIZE */}
            <select
              className="size-select"
              value={selectedSizes[p.id] || ""}
              onChange={(e) => handleSizeChange(p.id, e.target.value)}
            >
              {AVAILABLE_SIZES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {/* <p>{p.category}</p> */}
            <button className="add-to-cart-btn" onClick={() => addToCart(p)}>
              Add to Cart
            </button>
            {messages[p.id] && (
              <div className="cart-message">{messages[p.id]}</div>
            )}

            <div style={{ padding: "40px" }}>
              <h2>Product Details Page</h2>
              <h3>Product ID: {id}</h3>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Products;
