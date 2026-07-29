import { useState, useEffect } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

 
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  
  const removeItem = (indexToRemove) => {
    const updatedCart = cartItems.filter((_, index) => index !== indexToRemove);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  
  const clearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      setCartItems([]);
      localStorage.removeItem("cart");
    }
  };

 
  const totalPrice = cartItems.reduce((acc, item) => acc + (Number(item.price) || 0), 0);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f7f7f8",
        padding: "40px 20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
          padding: "32px",
          border: "1px solid #eaeaea",
        }}
      >
      
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #eee",
            paddingBottom: "16px",
            marginBottom: "24px",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "1.8rem",
              color: "#111",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            Shopping Bag ({cartItems.length})
          </h2>

          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              style={{
                backgroundColor: "transparent",
                color: "#e53e3e",
                border: "none",
                cursor: "pointer",
                fontSize: "0.85rem",
                fontWeight: "600",
                textTransform: "uppercase",
              }}
            >
              Clear All
            </button>
          )}
        </div>

      
        {cartItems.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <p style={{ color: "#777", fontSize: "1.1rem", marginBottom: "20px" }}>
              Your shopping bag is currently empty.
            </p>
          </div>
        ) : (
          <div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {cartItems.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px",
                    borderRadius: "8px",
                    backgroundColor: "#fafafa",
                    border: "1px solid #f0f0f0",
                  }}
                >
                 
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "6px",
                          objectFit: "cover",
                        }}
                      />
                    )}
                    <div>
                      <h4 style={{ margin: "0 0 4px 0", fontSize: "1.05rem", color: "#222" }}>
                        {item.name}
                      </h4>
                      {item.category && (
                        <span style={{ fontSize: "0.75rem", color: "#888", textTransform: "uppercase" }}>
                          {item.category}
                        </span>
                      )}
                    </div>
                  </div>

                 
                  <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                    <span style={{ fontSize: "1.05rem", fontWeight: "bold", color: "#b8860b" }}>
                      Rs {item.price.toLocaleString()}
                    </span>

                    <button
                      onClick={() => removeItem(index)}
                      title="Remove Item"
                      style={{
                        backgroundColor: "#fff0f0",
                        color: "#e53e3e",
                        border: "1px solid #ffd8d8",
                        borderRadius: "6px",
                        padding: "6px 12px",
                        fontSize: "0.8rem",
                        fontWeight: "600",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: "30px",
                paddingTop: "20px",
                borderTop: "2px dashed #eee",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: "16px",
              }}
            >
              <div style={{ fontSize: "1.3rem", fontWeight: "bold", color: "#111" }}>
                <span>Grand Total: </span>
                <span style={{ color: "#b8860b", marginLeft: "10px" }}>
                  Rs {totalPrice.toLocaleString()}
                </span>
              </div>

              <button
                onClick={() => alert("Proceeding to Checkout!")}
                style={{
                  width: "100%",
                  maxWidth: "280px",
                  padding: "12px",
                  backgroundColor: "#111",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "0.95rem",
                  fontWeight: "600",
                  letterSpacing: "1px",
                  cursor: "pointer",
                  textTransform: "uppercase",
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;