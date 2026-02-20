
import ProductCard from "../ProductCard";
import "../ProductCard.css";
const kurta = [
  { productId: 6, image: "./image/kurtaset1.jpg", title: "Heavy Two Tone Fendy Satin Silk", basePrice: 2109 },
  { productId: 7, image: "./image/kurtaset2.jpg", title: "Royal Red color Kediya Style Ensemble Sharara", basePrice: 1650 },
  { productId: 8, image: "./image/kuratset3.jpg", title: "Embroidery Siqunce And Less Work Sharara", basePrice: 2099 },
  { productId: 9, image: "./image/kurtaset4.jpg", title: "PREMIUM DESIGNER READYMADE TOP-SHARARA-DUPATTA COLLECTIONS 2025💃🏼", basePrice: 2500 },
  { productId: 10, image: "./image/kurtaset5.jpeg", title: "BEAUTIFUL EMBROIDERY SEQUENCE AND CODING WORK", basePrice: 1700 },
  { productId: 11, image: "./image/kurtaset6.jpeg", title: "Anarkali Set", basePrice: 2099 },
  { productId: 12, image: "./image/kurtaset7.jpg", title: "Designer Anarkali Set – Elegant Ethnic Wear", basePrice: 1950 },
  { productId: 13, image: "./image/kurtaset8.jpg", title: "Straight Kurta Set", basePrice: 1799 },
  { productId: 14, image: "./image/kurtaset9.jpg", title: "Multi-Thread Embroidery + Sequence Designer Top and Plazo Set", basePrice: 1730 },
];

function KurtasSets() {
  return (
    <div className="products-grid">
      {kurta.map((item) => (
        <ProductCard
          key={item.productId}
          productId={item.productId}
          image={item.image}
          title={item.title}
          basePrice={item.basePrice}
        />
      ))}
    </div>
  );
}



 export default KurtasSets;








