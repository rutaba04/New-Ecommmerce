import React from "react";

function Home() {
  const products = [
    {
      id: 1,
      name: "Luxury Oud Royale",
      category: "Earthy & Woody",
      price: 12500,
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500&q=80",
    },
    {
      id: 2,
      name: "Velvet Rose & Musk",
      category: "Floral & Sweet",
      price: 8500,
      image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=500&q=80",
    },
    {
      id: 3,
      name: "Midnight Ocean Breeze",
      category: "Fresh & Citrus",
      price: 6800,
      image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500&q=80",
    },
    {
      id: 4,
      name: "Golden Amber Intense",
      category: "Warm & Spicy",
      price: 9900,
      image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=500&q=80",
    },
    {
      id: 5,
      name: "Vanilla Silk Elixir",
      category: "Gourmand & Sweet",
      price: 7400,
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&q=80",
    },
    {
      id: 6,
      name: "Black Cedar & Leather",
      category: "Smoky & Bold",
      price: 11200,
      image: "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?w=500&q=80",
    },
    {
      id: 7,
      name: "Citrus Zest EDP",
      category: "Light & Refreshing",
      price: 5500,
      image: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=500&q=80",
    },
    {
      id: 8,
      name: "Imperial Saffron Noir",
      category: "Exotic & Oriental",
      price: 14000,
      image: "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?w=500&q=80",
    },
    {
      id: 9,
      name: "Jasmine Blossom Dreams",
      category: "Soft Floral",
      price: 6200,
      image: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=500&q=80",
    },
    {
      id: 10,
      name: "Vetiver & Dark Vanilla",
      category: "Aromatic & Woody",
      price: 8900,
      image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=500&q=80",
    },
  ];

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${product.name} Added To Cart!`);
  };

  return (
    <div
      style={{
        padding: "40px 20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#f7f7f8",
        minHeight: "100vh",
      }}
    >
      
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            color: "#111",
            letterSpacing: "2px",
            marginBottom: "8px",
            textTransform: "uppercase",
          }}
        >
          Signature Perfumes
        </h1>
        <p style={{ color: "#666", fontSize: "1rem" }}>
          Explore our collection of 10 handcrafted luxury fragrances.
        </p>
      </div>

     
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "25px",
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: "#fff",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              border: "1px solid #eee",
            }}
          >
            <div>
             
              <div style={{ position: "relative" }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "cover",
                  }}
                />
              </div>

              
              <div style={{ padding: "16px" }}>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "#888",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    fontWeight: "600",
                  }}
                >
                  {item.category}
                </span>
                <h3
                  style={{
                    margin: "6px 0",
                    fontSize: "1.1rem",
                    color: "#222",
                    fontWeight: "600",
                  }}
                >
                  {item.name}
                </h3>
                <p
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: "bold",
                    color: "#b8860b",
                    margin: "8px 0 0 0",
                  }}
                >
                  Rs {item.price.toLocaleString()}
                </p>
              </div>
            </div>

           
            <div style={{ padding: "0 16px 16px 16px" }}>
              <button
                onClick={() => addToCart(item)}
                style={{
                  width: "100%",
                  padding: "10px",
                  backgroundColor: "#111",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  fontWeight: "600",
                  transition: "background-color 0.2s",
                }}
              >
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;