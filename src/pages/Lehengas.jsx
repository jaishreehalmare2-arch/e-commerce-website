
   

import ProductCard from "../ProductCard";
import "../ProductCard.css";
const lehenga = [
  { productId: 1001, image: "./image/lehanga1.jpg", title: "Kalamkari Print With Zari Weaving Border", basePrice: 2499 },
  { productId: 2001, image: "./image/lehanga2.jpg", title: "Paithani-style lehenga-Paithani Zari Weaving Work", basePrice: 2999 },
  { productId: 3001, image: "./image/lehanga3.jpg", title: " Beautiful  Design Kalamkari With Foil Lehenga", basePrice: 1999 },
  
];

function Lehengas() {
  return (
    <div className="products-grid">
      {lehenga.map((item) => (
        <ProductCard
          key={item.productId}
          productId={item.productId}
          image={item.image}
          title={item.title}
          basePrice={item.basePrice}
        />
      ))}
    </div>
  );
}













export default Lehengas;