import ProductCard from "../ProductCard";
import "../ProductCard.css";
const kurti = [
  { productId: 36, image: "./image/kurties.jpg", title: " Green Chiken Curry Kurti", basePrice: 399 },
  { productId: 37, image: "./image/kurties2.jpg", title: "Printed Kurti", basePrice: 349 },
  
];

function Kurties() {
  return (
    <div className="products-grid">
      {kurti.map((item) => (
        <ProductCard
          key={item.productId}
          productId={item.productId}
          image={item.image}
          title={item.title}
          basePrice={item.basePrice}
        />
      ))}
    </div>
  );}
export default Kurties;