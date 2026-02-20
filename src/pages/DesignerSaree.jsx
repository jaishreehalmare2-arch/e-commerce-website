import ProductCard from "../ProductCard";
import "../index.css";

   const designer = [
  { productId: 24, image: "../image/designersaree.jpg", title: "  Stylish  dark purple saree with readymade blouse", basePrice: 1599 },
{ productId: 25, image: "../image/designersaree2.jpg", title: "  Red saree with pretty blouse", basePrice: 2199 },
  { productId: 26, image: "../image/designersaree3.jpg", title: "  Stylish saree with readymade blouse", basePrice: 1599 },]

function DesignerSaree(){
    return(
    <div className="products-grid">
      {designer.map((item) => (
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
export default DesignerSaree;