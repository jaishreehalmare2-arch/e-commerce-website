import { FaCartShopping } from "react-icons/fa6";
import { useCart } from "../context/CartContext";

function CartIcon() {
  const { cartCount } = useCart();

  return (
    <div className="cart-icon-wrapper">
      <FaCartShopping className="cart-icon" />

      {cartCount > 0 && (
        <span className="cart-badge">{cartCount}</span>
      )}
    </div>
  );
}

export default CartIcon;
