import ProductCard from "../ProductCard";
import "../ProductCard.css"
 
const flower = [
  { productId: 34, image: "../image/floralprint.jpg", title: "  Stylish saree with readymade blouse", basePrice: 1599 },
{ productId: 35, image: "../image/floralprint2.jpg", title: "  Red saree with pretty blouse", basePrice: 2199 },
  ]

function FloralPrintSaree(){
    return(
    <div className="products-grid">
      {flower.map((item) => (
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




export default FloralPrintSaree;