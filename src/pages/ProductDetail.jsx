// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import "./ProductDetails.css";
// function ProductDetails() {
//   const { id } = useParams(); 
//   const [product, setProduct] = useState(null);
//   const [error, setError] = useState("");

//  useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost/signup/server/get_product_unified.php?id=${id}`,
//           { credentials: "include" }
//         );
//         const data = await res.json();
//         if (data.success) setProduct(data.product);
//         else setError(data.message || "No product found");
//       } catch (err) {
//         setError("Network error: " + err.message);
//       }
//     };
//     fetchProduct();
//   }, [id]);



//   if (error) return <p>{error}</p>;
//   if (!product) return <p>Loading...</p>;

//   return (
//     <div>
//       <h2>{product.title}</h2>
//       <img src={product.image} alt={product.title} width="300" />
//       <p>Price: ₹{product.price}</p>
//       {product.description && <p>{product.description}</p>}
//       {product.quantity && <p>Quantity: {product.quantity}</p>}
//       {product.category && <p>Category: {product.category}</p>}
//     </div>
//   );
// }

// export default ProductDetails;



import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
// import "./ProductDetails.css";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState();
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("M");
  const [loading, setLoading] = useState(false);
  const { cartItems, setCartItems, setCartPopup } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(
          `http://localhost/signup/server/get_product_unified.php?id=${id}`,
          { credentials: "include" }
        );
        const data = await res.json();
        if (data.success) setProduct(data.product);
        else setError(data.message || "No product found");
      } catch (err) {
        setError("Network error: " + err.message);
      }
    };
    fetchProduct();
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!product) return <p>Loading...</p>;

  const hasSize = product.category?.toLowerCase() !== "saree";

  const handleAddToCart = () => {
    let updatedCart = [...cartItems];
    const existingIndex = updatedCart.findIndex(
      (item) => item.product_id === product.id && item.size === size
    );

    if (existingIndex !== -1) {
      updatedCart[existingIndex].quantity += quantity;
      updatedCart[existingIndex].totalPrice =
        updatedCart[existingIndex].quantity * updatedCart[existingIndex].price;
    } else {
      updatedCart.push({
        product_id: product.id,
        image: product.image,
        title: product.title,
        price: product.price,
        quantity,
        size,
        totalPrice: product.price * quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    setCartPopup(`${product.title} added to cart 🛒`);
    setTimeout(() => setCartPopup(""), 2000);
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  };

  return (
    <div className="product-detail-page">
      <img src={`/image/${product.image}`}  alt={product.title} className="detail-img" />
      <div className="detail-info">
        <h2>{product.title}</h2>
        <p className="detail-price">₹ {product.price.toLocaleString()}</p>
        {product.description && <p>{product.description}</p>}
        {hasSize && (
          <select value={size} onChange={(e) => setSize(e.target.value)}>
             <option>Free Size</option>
            <option>S</option>
            <option>M</option>
            <option>L</option>
            <option>XL</option>
            <option>XXL</option>
          </select>
        )}

        <div className="quantity-control">
          <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity(q => q + 1)}>+</button>
        </div>

        <button className="add-to-cart" onClick={handleAddToCart} disabled={loading}>
          {loading ? <span className="spinner"></span> : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;
