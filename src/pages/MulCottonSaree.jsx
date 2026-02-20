

import ProductCard from "../ProductCard";
import "../ProductCard.css";


   const Handloom = [
  { productId: 29, image: "../image/mulcotton.jpg", title: "  Stylish saree with readymade blouse", basePrice: 1299 },]


function MulCottonSaree(){
    return(
    <div className="products-grid">
      {Handloom.map((item) => (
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
export default MulCottonSaree;