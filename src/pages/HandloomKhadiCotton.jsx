import ProductCard from "../ProductCard";
import "../ProductCard.css";




const Handloom = [
  { productId: 22, image: "../image/handloom.jpg", title: "Handloom maroon pretty saree", basePrice: 2499 },
{ productId: 23, image: "../image/handloom2.jpg", title: "Handloom  blue saree", basePrice: 2499 },]

function HandloomKhadiCotton(){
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
export default HandloomKhadiCotton;