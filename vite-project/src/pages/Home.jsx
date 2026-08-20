import { useState, useEffect } from "react";

function Home() {
  const [products, setProducts] = useState([]);

  const loadProducts = () => {
    const savedProducts = localStorage.getItem("products");
    if (savedProducts !== null) {
      setProducts(JSON.parse(savedProducts));
    } else {
      const defaultProducts = [
        {
          id: 1,
          name: "Oud Royale Noir",
          price: 14500,
          image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80",
          category: "Extrait de Parfum",
        },
        {
          id: 2,
          name: "Velvet Rose & Musk",
          price: 11200,
          image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80",
          category: "Eau de Parfum",
        },
      ];
      setProducts(defaultProducts);
      localStorage.setItem("products", JSON.stringify(defaultProducts));
    }
  };

  useEffect(() => {
    loadProducts();
    window.addEventListener("storage", loadProducts);
    window.addEventListener("productsUpdated", loadProducts);

    return () => {
      window.removeEventListener("storage", loadProducts);
      window.removeEventListener("productsUpdated", loadProducts);
    };
  }, []);

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} Added To Your Cart!`);
  };

  return (
    <div style={{ backgroundColor: "#F7F4EF", minHeight: "100vh", fontFamily: "'Helvetica Neue', sans-serif", color: "#2C221E" }}>
      
      {/* Warm Nude Hero Section */}
      <section
        style={{
          height: "50vh",
          backgroundColor: "#2C221E",
          color: "#F7F4EF",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 20px",
          marginBottom: "50px",
        }}
      >
        <span style={{ textTransform: "uppercase", letterSpacing: "4px", fontSize: "11px", color: "#B89778", marginBottom: "12px" }}>
          Artisanal Fragrances
        </span>
        <h1 style={{ fontSize: "2.6rem", fontWeight: "300", letterSpacing: "3px", margin: "0 0 15px 0" }}>
          ESSENCE DE LUXE
        </h1>
        <p style={{ color: "#D1C7BD", maxWidth: "480px", fontSize: "13px", lineHeight: "1.6" }}>
          Crafted with rare botanical extracts and signature woods for a lasting impression.
        </p>
      </section>

      {/* Main Product Grid */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px 80px 20px" }}>
        
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "1.6rem", textTransform: "uppercase", letterSpacing: "3px", fontWeight: "400", color: "#2C221E" }}>
            The Collection
          </h2>
          <div style={{ width: "35px", height: "2px", backgroundColor: "#B89778", margin: "10px auto" }}></div>
        </div>

        {products.length === 0 ? (
          <p style={{ textAlign: "center", color: "#777", marginTop: "30px" }}>
            No perfumes available right now.
          </p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
              gap: "30px",
            }}
          >
            {products.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "6px",
                  overflow: "hidden",
                  boxShadow: "0 4px 15px rgba(44, 34, 30, 0.05)",
                  display: "flex",
                  flexDirection: "column",
                  border: "1px solid #EAE3D9",
                }}
              >
                <div style={{ height: "300px", width: "100%", overflow: "hidden", backgroundColor: "#F0EAE1" }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80";
                    }}
                  />
                </div>

                <div style={{ padding: "20px", textAlign: "center", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <span style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", color: "#8C7A6B" }}>
                      {item.category || "EAU DE PARFUM"}
                    </span>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: "500", margin: "8px 0", letterSpacing: "0.5px", color: "#2C221E" }}>
                      {item.name}
                    </h3>
                    <p style={{ color: "#B89778", fontWeight: "600", fontSize: "1rem", margin: "8px 0 18px 0" }}>
                      Rs {Number(item.price).toLocaleString()}
                    </p>
                  </div>

                  <button
                    onClick={() => addToCart(item)}
                    style={{
                      width: "100%",
                      padding: "11px",
                      backgroundColor: "#2C221E",
                      color: "#F7F4EF",
                      border: "none",
                      borderRadius: "3px",
                      textTransform: "uppercase",
                      letterSpacing: "2px",
                      fontSize: "11px",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;