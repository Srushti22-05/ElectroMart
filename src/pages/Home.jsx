import "./Home.css";
import ProductCard from "../components/ProductCard";
import initialProducts from "../data/Products";
import { useState , useEffect } from "react";

function Home() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [showRemoveForm, setShowRemoveForm] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: null,
  });

  // save to local storage whenever product changes
  useEffect(() => {
    localStorage.setItem("products",JSON.stringify(products));
  },[products]);

  const existingCategories = [...new Set(products.map((p) => p.category))];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
      setNewProduct({ ...newProduct, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };
 
  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setNewProduct({ ...newProduct, category: value === "__new__" ? "" : value });
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const productToAdd = {
      id: Date.now(),
      name: newProduct.name,
      price: Number(newProduct.price),
      category: newProduct.category,
      description: newProduct.description,
      image: newProduct.image,
    };
    setProducts([...products, productToAdd]);
    setNewProduct({ name: "", price: "", category: "", description: "", image: null });
    setShowForm(false);
  };

  const handleRemoveProduct = (e) => {
    e.preventDefault();
    setProducts(products.filter((product) => product.id !== Number(selectedProductId)));
    setSelectedProductId("");
    setShowRemoveForm(false);
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const isNewCategory =
    newProduct.category === "" ||
    !existingCategories.includes(newProduct.category);

  return (
    <div className="home">
      <h1>ElectroMart</h1>

      <p>
        Discover the latest laptops, smartphones, headphones,
        smartwatches, and accessories at the best prices.
      </p>

      <div className="admin-actions">
        <button onClick={() => { setShowForm(!showForm); setShowRemoveForm(false); }}>
          {showForm ? "Cancel" : "+ Add Product"}
        </button>

        <button onClick={() => { setShowRemoveForm(!showRemoveForm); setShowForm(false); }}>
          {showRemoveForm ? "Cancel" : "- Remove Product"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAddProduct} className="add-product-form">
          <input
            type="text"
            placeholder="Product name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="Price"
            step={100}
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            required
          />

          <select
            value={
              existingCategories.includes(newProduct.category)
                ? newProduct.category
                : "__new__"
            }
            onChange={handleCategoryChange}
          >
            <option value="" disabled>
              Select category
            </option>
            {existingCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
            <option value="__new__">+ Add new category</option>
          </select>

          {isNewCategory && (
            <input
              type="text"
              placeholder="Enter new category name"
              value={newProduct.category}
              onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
              required
            />
          )}

          <input
            type="text"
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
          />

          <input type="file" accept="image/*" onChange={handleImageChange} required />

          <button type="submit">Add</button>
        </form>
      )}

      {showRemoveForm && (
        <form onSubmit={handleRemoveProduct} className="remove-product-form">
          <select
            value={selectedProductId}
            onChange={(e) => setSelectedProductId(e.target.value)}
            required
          >
            <option value="" disabled>
              Select product to remove
            </option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} — ₹{product.price.toLocaleString()}
              </option>
            ))}
          </select>

          <button type="submit">Remove</button>
        </form>
      )}

      <h2>Featured Products</h2>

      {/* Category Filter */}
      <div className="category-buttons">
        <button
          className={category === "All" ? "active" : ""}
          onClick={() => setCategory("All")}
        >
          All
        </button>

        <button
          className={category === "Laptop" ? "active" : ""}
          onClick={() => setCategory("Laptop")}
        >
          Laptops
        </button>

        <button
          className={category === "Phone" ? "active" : ""}
          onClick={() => setCategory("Phone")}
        >
          Phones
        </button>

        <button
          className={category === "Headphone" ? "active" : ""}
          onClick={() => setCategory("Headphone")}
        >
          Headphones
        </button>

        <button
          className={category === "Watch" ? "active" : ""}
          onClick={() => setCategory("Watch")}
        >
          Watches
        </button>
      </div>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}

export default Home;