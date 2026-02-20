import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";
import { useCart } from "./context/CartContext";
import { FaPlus } from "react-icons/fa";

function ProductCard({ productId, image, title, basePrice,category }) {
  const hasSize = category?.toLowerCase()  !== "saree";
  const [quantity, setQuantity] = useState(1);
  const { cartItems, setCartItems , setCartPopup} = useCart(); 
  const [size, setSize] = useState("M");
  const [loading, setLoading] = useState(false);
 
 

  const navigate = useNavigate();
const handleViewDetails = (product) => {

  navigate(`/product/${product.id}`);
};

   


  const increaseQty = () => setQuantity((q) => q + 1);

 
  const decreaseQty = () => {
    if (quantity > 1) setQuantity((q) => q - 1);
  };

  const handleAddToCart = () => {
  const userRaw = localStorage.getItem("user");
  const user = userRaw && userRaw !== "null" ? JSON.parse(userRaw) : null;

  

 
  let updatedCart = [...cartItems];

  const existingIndex = updatedCart.findIndex(
    (item) => item.product_id === productId && item.size === size
  );

  if (existingIndex !== -1) {
    updatedCart[existingIndex].quantity += quantity;
    updatedCart[existingIndex].totalPrice =
      updatedCart[existingIndex].quantity * updatedCart[existingIndex].price;
  } else {
    updatedCart.push({
      product_id: productId,
      image,
      title,
      price: basePrice,
      quantity,
      size,
      totalPrice: basePrice * quantity,
    });
  }
    localStorage.setItem("cart", JSON.stringify(updatedCart));

   
  setCartItems(updatedCart);

setCartPopup(`  item added to cart 🛒`);
setTimeout(() => setCartPopup(""), 2000);
    setLoading(true);
     setTimeout(() => setLoading(false), 500);



  };

  return (
    <div className="product-card">
      <div className="image-wrapper">
       <img src={image} alt={title} className="product-img" /> 
      

 <div className="view-icon" onClick={() => navigate(`/product/${productId}`)}>
      <FaPlus />
    </div>

      <h3 className="product-price">
        ₹ {(basePrice * quantity).toLocaleString()}
      </h3>

      <p className="product-title">{title}</p>

      <div className="quantity-control">
        <button onClick={decreaseQty}>−</button>
        <span>{quantity}</span>
        <button onClick={increaseQty}>+</button>
      </div>
      
      
</div>
{hasSize && (
       <select
        className="size-select"
        value={size}
        onChange={(e) => setSize(e.target.value)}
      > 
        <option>Free Size</option>
        <option>S</option>
        <option>M</option>
        <option>L</option>
        <option>XL</option>
        <option>XXL</option>
      </select>
)}

      <button
        className="add-to-cart"
        onClick={handleAddToCart}
        disabled={loading}
      >
        {loading ? <span className="spinner"></span> : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;


