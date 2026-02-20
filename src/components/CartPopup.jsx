import React from "react";
import { useCart } from "../context/CartContext";
import "./CartPopup.css";

export default function CartPopup() {
  const { cartPopup } = useCart();

  if (!cartPopup) return null;

  return <div className="cart-popup">{cartPopup}</div>;
}
