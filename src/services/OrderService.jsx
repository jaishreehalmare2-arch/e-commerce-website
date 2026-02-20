// src/services/orderService.js
export async function placeOrderFromCart(cart) {
  const res = await fetch(
    "http://localhost/signup/server/place_order_from_cart.php",
    {
      method: "POST",
      credentials: "include", // ⭐ VERY IMPORTANT
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ cart }),
    }
  );

  return await res.json();
} 