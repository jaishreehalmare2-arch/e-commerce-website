import ProductCard from "../ProductCard";
import "../ProductCard.css";

   const gown = [
  { productId: 38, image: "../image/gown1.jpeg", title: " Red Mirror Work Gown  ", basePrice: 1599 },
{ productId: 39, image: "../image/gown4.jpeg", title: " Whispering Dreams Net Gown ", basePrice: 3599 },
{ productId: 40, image: "../image/gown3.jpeg", title: "  Beautiful Western Gown  ", basePrice: 2199 },
{ productId: 41, image: "../image/gown2.jpg", title: " Elegant Preety to ware  Gown", basePrice: 2199 },
{ productId: 42, image: "../image/gown5.jpg", title: " Party Ware Stylish Designer Gown ", basePrice: 3899 },
{ productId: 43, image: "../image/gown6.jpg", title: " Fancy Fashionable Women Gown ", basePrice: 1199 },
{ productId: 44, image: "../image/gown7.jpg", title: " Western Gown ", basePrice: 2199 },
]

function GownsCollection(){
  
    return(<div>
      
    <div className="products-grid">
      {gown.map((item) => (
        <ProductCard
          key={item.productId}
          productId={item.productId}
          image={item.image}
          title={item.title}
          basePrice={item.basePrice}
        />
      ))}
    </div>
    </div>
    )
}
export default GownsCollection;