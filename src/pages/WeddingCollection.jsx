
import ProductCard from "../ProductCard";
import "../ProductCard.css";
const collection = [
  { productId: 4001, image: "../image/weddingcollection.jpg", title: " Beautiful Heavy Organic Banarasi Saree", basePrice: 1109 },
  { productId: 5001, image: "../image/weddingcollection1.jpg", title: "Floral Print With Gota Patti Touch Up", basePrice: 1750 },
];

function WeddingCollection() {
  return (
    <div className="products-grid">
      {collection.map((item) => (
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

export default WeddingCollection;