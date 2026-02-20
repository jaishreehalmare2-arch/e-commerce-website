import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    title: "",
    price: "",
    category: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [loading, setLoading] = useState(!!id);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(
          `http://localhost/signup/server/get_product.php?id=${id}`,
          { credentials: "include" }
        );

        const data = await res.json();

        if (data.success && data.product) {
          setForm({
            name: data.product.name,
            title: data.product.title,
            price: data.product.price,
            category: data.product.category,
            description: data.product.description,
          });

          setExistingImage(
            `http://localhost/signup/server/uploads/${data.product.image}`
          );
        } else {
          alert("Product not found");
          navigate("/dashboard");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) =>
      formData.append(key, value)
    );

    if (image) formData.append("image", image);
    if (id) formData.append("id", id);

    try {
      const res = await fetch(
        id
          ? "http://localhost/signup/server/update_product.php"
          : "http://localhost/signup/server/add_product.php",
        {
          method: "POST",
          credentials: "include",
          body: formData,
        }
      );

      const data = await res.json();

      if (data.success) {
        alert(id ? "Product updated successfully!" : "Product added successfully!");
        navigate("/dashboard");
      } else {
        alert(data.message || "Failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  if (loading) return <p>Loading product...</p>;

  return (
    <div className="add-product-container">
      <h2>{id ? "Edit Product" : "Add Product"}</h2>

      <form onSubmit={handleSubmit} className="add-product-form">
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="title"
          placeholder="Product Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        {existingImage && (
          <div>
            <p>Current Image:</p>
            <img
              src={existingImage}
              alt="Current product"
              style={{ width: "150px", marginBottom: "10px" }}
            />
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit">
          {id ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
}

export default AddProductPage;
