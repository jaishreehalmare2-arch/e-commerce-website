import { useState, useEffect,useRef } from "react";
import { useCart } from "../context/CartContext";
function Dupattas() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { cartItems, setCartItems, showCartPopup } = useCart();


 useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost/signup/server/get_product.php", {
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        // now products have updated IDs
        const updatedProducts = data.products.map(p => ({
          ...p,
          quantity: 1,
          size: "M"
        }));
        console.log("Updated products:", updatedProducts);
        setProducts(updatedProducts);
      }
    } catch (err) {
      console.error(err);
    }
  };
  fetchProducts();
}, []);



  const increaseQty = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p)),
    );
  };

  const decreaseQty = (id) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id && p.quantity > 1 ? { ...p, quantity: p.quantity - 1 } : p,
      ),
    );
  };

  const changeSize = (id, size) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, size } : p)));
  };

  const addToCart = (product) => {
    let updatedCart = [...cartItems]; 
    
    const existingIndex = updatedCart.findIndex(
      (item) => item.id === product.id && item.size === product.size,
    );

    if (existingIndex >= 0) {
      updatedCart[existingIndex].quantity += product.quantity;
    } else {
      updatedCart.push({
        product_id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        size: product.size,
        quantity: product.quantity,
      });
    }

    setCartItems(updatedCart);
showCartPopup(` item added  `);

    localStorage.setItem("cart", JSON.stringify(updatedCart));

   

  };
  return (<div>

    
    <div className="products-grid">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <img
            src={product.image}
            alt={product.title}
            onClick={() => navigate(`/product/${product.id}`)}
            className="product-image"
          />
          <p className="product-price">Price: ₹{product.price}</p>
          <p className="product-title">{product.title}</p>

          <div className="quantity-control">
            <button onClick={() => decreaseQty(product.id)}>-</button>
            <span>{product.quantity}</span>
            <button onClick={() => increaseQty(product.id)}>+</button>
          </div>
          <select
            className="size-select"
            value={product.size}
            onChange={(e) => changeSize(product.id, e.target.value)}
          >
            <option>S</option>
            <option>M</option>
            <option>L</option>
            <option>XL</option>
          </select>

          

          {/* ADD TO CART */}
          <button className="add-to-cart" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
    </div>
  );
}

export default Dupattas;
