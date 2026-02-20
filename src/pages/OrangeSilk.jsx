import ProductCard from "../ProductCard";
import "../ProductCard.css";

   const Orange = [
  { productId: 30, image: "../image/orangesilk.jpg", title: "  Stylish saree with readymade blouse", basePrice: 2399 },
,]

function OrangeSilk(){
    return(
    <div className="products-grid">
      {Orange.map((item) => (
        <ProductCard
          key={item.productId}
          productId={item.productId}
          image={item.image}
          title={item.title}
          basePrice={item.basePrice}
          category={item.category} 
        />
      ))}
    </div>
    )
}
export default OrangeSilk;