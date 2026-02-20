import ProductCard from "../ProductCard";
import "../ProductCard.css";


   const Handloom = [
  { productId: 27, image: "../image/readymadeblouse.jpg", title: "  Stylish saree with readymade blouse", basePrice: 1599 },
{ productId: 28, image: "../image/readymadeblouse2.jpg", title: "  Red saree with pretty blouse", basePrice: 2199 },]

function ReadymadeBlouse(){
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
export default ReadymadeBlouse;