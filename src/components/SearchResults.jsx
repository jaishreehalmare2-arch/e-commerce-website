import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function SearchResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const query = new URLSearchParams(location.search).get("q");

  useEffect(() => {
    if (!query) return;

    setLoading(true);

    fetch(
      `http://localhost/signup/server/search_products.php?q=${encodeURIComponent(query)}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("API RESPONSE 👉", data);
        setProducts(data.products || []);
      })
      .catch((err) => console.error("Search error:", err))
      .finally(() => setLoading(false));
  }, [query]);

  if (loading) return <p>Searching...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search results for: "{query}"</h2>

      {products.length === 0 && <p>No products found</p>}

      <div className="product-grid">
        {products.map((product) => {
          console.log("PRODUCT 👉", product);
          console.log("IMAGE 👉", product.image);

          return (
            <div
              key={product.id}
              className="product-card"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <img
                src={`http://localhost/signup/uploads/${product.image}`}
                alt={product.title}
                onError={(e) =>
                  (e.target.src =
                    "http://localhost/signup/uploads/no-image.png")
                }
              />
              <h4>{product.title}</h4>
              <p>₹{product.price}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SearchResults;
