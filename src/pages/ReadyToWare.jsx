import ProductCard from "../ProductCard";
import "../ProductCard.css";

const Ready = [
  { productId: 21, image: "../image/readytoware.jpeg", title: "Ready To Ware Saree", basePrice: 2499 },]

function ReadyToWare(){
    return(
    <div className="products-grid">
      {Ready.map((item) => (
        <ProductCard
          key={item.productId}
          productId={item.productId}
          image={item.image}
          title={item.title}
          basePrice={item.basePrice}
        />
      ))}
    </div>
    )
}
export default ReadyToWare;