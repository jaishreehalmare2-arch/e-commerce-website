import ProductCard from "../ProductCard";
import "../ProductCard.css";
   const bandhani = [
  { productId: 32, image: "../image/bandhanisaree1.jpeg", title: "  Stylish bandhani red saree ", basePrice: 1599 },
{ productId: 33, image: "../image/bandhanisaree2.jpeg", title: "  Purple pretty bandhani saree", basePrice: 2199 },]

function BandhaniSaree(){
    return(
    <div className="products-grid">
      {bandhani.map((item) => (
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
export default BandhaniSaree;