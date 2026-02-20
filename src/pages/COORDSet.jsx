
import ProductCard from "../ProductCard";
import "../ProductCard.css";
const COORDSetData = [
  { productId: 15, image: "./image/bg4.jpg", title: "White & Blue Floral Co-ord Set", basePrice: 1499 },
  { productId: 16, image: "./image/cart3.jpg", title: "Pink printed floral co-ord with plazo", basePrice: 1100 },
  { productId: 17, image: "./image/bg5.jpg", title: "Off-White Khadi Co-ord Set with Black Embroidery", basePrice: 1999 },
  { productId: 18, image: "./image/cordset1.jpg", title: "White & Blue Floral Co-ord Set", basePrice: 1499 },
  { productId: 19, image: "./image/cordset2.jpg", title: "Sleeveless olive green co-ord set", basePrice: 1299 },
  { productId: 20, image: "./image/cordset3.jpg", title: "Aqua blue colour co-ord with beautiful work", basePrice: 1399 },
];

function COORDSet() {
  return (
    <div className="products-grid">
      {COORDSetData.map((item) => (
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
export default COORDSet;
