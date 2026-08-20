import { useState, useEffect } from "react";

function Admin() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(savedProducts);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      alert("Please fill name, price, and provide an image!");
      return;
    }

    let updatedProducts;
    if (editId) {
      updatedProducts = products.map((item) =>
        item.id === editId
          ? { ...newProduct, id: editId, price: Number(newProduct.price) }
          : item
      );
      alert("Perfume Updated Successfully!");
      setEditId(null);
    } else {
      updatedProducts = [
        ...products,
        { ...newProduct, id: Date.now(), price: Number(newProduct.price) },
      ];
      alert("Perfume Added Successfully!");
    }

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    window.dispatchEvent(new Event("productsUpdated"));

    setNewProduct({ name: "", price: "", image: "" });
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setNewProduct({
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this perfume?")) {
      const updatedProducts = products.filter((item) => item.id !== id);
      setProducts(updatedProducts);
      localStorage.setItem("products", JSON.stringify(updatedProducts));
      window.dispatchEvent(new Event("productsUpdated"));
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#F7F4EF", // Warm Linen
        minHeight: "100vh",
        padding: "40px 20px 80px 20px",
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        color: "#2C221E",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {/* Page Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "35px",
            borderBottom: "1px solid #EAE3D9",
            paddingBottom: "15px",
          }}
        >
          <span
            style={{
              textTransform: "uppercase",
              letterSpacing: "3px",
              fontSize: "10px",
              color: "#B89778",
              fontWeight: "600",
              display: "block",
              marginBottom: "4px",
            }}
          >
            Management Dashboard
          </span>
          <h2
            style={{
              margin: 0,
              fontSize: "1.7rem",
              letterSpacing: "2px",
              fontWeight: "400",
              textTransform: "uppercase",
            }}
          >
            Admin Panel
          </h2>
        </div>

        {/* Form Container */}
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "#FFFFFF",
            padding: "30px 25px",
            borderRadius: "8px",
            border: "1px solid #EAE3D9",
            boxShadow: "0 8px 24px rgba(44, 34, 30, 0.04)",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            marginBottom: "40px",
          }}
        >
          <h3
            style={{
              margin: "0 0 10px 0",
              fontSize: "1.1rem",
              letterSpacing: "1px",
              textTransform: "uppercase",
              color: "#2C221E",
              fontWeight: "500",
            }}
          >
            {editId ? "Edit Perfume Details" : "Add New Perfume"}
          </h3>

          <div>
            <label style={labelStyle}>Perfume Name</label>
            <input
              type="text"
              placeholder="e.g. Royal Amber"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Price (Rs)</label>
            <input
              type="number"
              placeholder="e.g. 4500"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Upload Image File</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{
                ...inputStyle,
                padding: "8px",
                backgroundColor: "#FAF8F5",
              }}
            />
          </div>

          <p style={{ margin: "0", textAlign: "center", color: "#8C7A6B", fontSize: "11px", letterSpacing: "1px" }}>
            -- OR --
          </p>

          <div>
            <label style={labelStyle}>Direct Image URL</label>
            <input
              type="text"
              placeholder="https://..."
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
              style={inputStyle}
            />
          </div>

          {newProduct.image && (
            <div style={{ textAlign: "center", marginTop: "5px" }}>
              <span style={{ ...labelStyle, marginBottom: "6px" }}>Preview:</span>
              <img
                src={newProduct.image}
                alt="Preview"
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "cover",
                  borderRadius: "4px",
                  border: "1px solid #EAE3D9",
                }}
              />
            </div>
          )}

          <button
            type="submit"
            style={{
              padding: "13px",
              backgroundColor: editId ? "#B89778" : "#2C221E",
              color: "#F7F4EF",
              border: "none",
              borderRadius: "3px",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "0.85rem",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginTop: "10px",
              transition: "background-color 0.2s ease",
            }}
          >
            {editId ? "Update Perfume" : "Add Product to Shop"}
          </button>
        </form>

        {/* Product List Section */}
        <h3
          style={{
            margin: "0 0 20px 0",
            fontSize: "1.2rem",
            letterSpacing: "1px",
            textTransform: "uppercase",
            fontWeight: "500",
          }}
        >
          All Products ({products.length})
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {products.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 20px",
                border: "1px solid #EAE3D9",
                borderRadius: "6px",
                backgroundColor: "#FFFFFF",
                boxShadow: "0 4px 12px rgba(44, 34, 30, 0.02)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "55px",
                    height: "55px",
                    objectFit: "cover",
                    borderRadius: "4px",
                    border: "1px solid #EAE3D9",
                  }}
                />
                <div>
                  <h4 style={{ margin: "0 0 4px 0", fontSize: "1rem", fontWeight: "500" }}>
                    {item.name}
                  </h4>
                  <span style={{ color: "#B89778", fontWeight: "600", fontSize: "0.95rem" }}>
                    Rs {Number(item.price).toLocaleString()}
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => handleEdit(item)}
                  style={{
                    backgroundColor: "transparent",
                    color: "#2C221E",
                    border: "1px solid #2C221E",
                    padding: "6px 14px",
                    borderRadius: "3px",
                    cursor: "pointer",
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    fontWeight: "600",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  style={{
                    backgroundColor: "transparent",
                    color: "#A84A4A",
                    border: "1px solid #E8D0D0",
                    padding: "6px 14px",
                    borderRadius: "3px",
                    cursor: "pointer",
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    fontWeight: "600",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block",
  fontSize: "0.72rem",
  color: "#8C7A6B",
  textTransform: "uppercase",
  letterSpacing: "1px",
  fontWeight: "600",
  marginBottom: "6px",
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "4px",
  border: "1px solid #EAE3D9",
  outline: "none",
  boxSizing: "border-box",
  fontSize: "0.9rem",
  color: "#2C221E",
};

export default Admin;