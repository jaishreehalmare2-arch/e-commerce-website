import ProductCard from "../ProductCard";

   const yana = [
  { productId: 31, image: "../image/yanacotton.jpg", title: "  Stylish  yana saree ", basePrice: 1099 },
]

function YanaCottonSaree(){
    return(
    <div className="products-grid">
      {yana.map((item) => (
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
export default YanaCottonSaree;