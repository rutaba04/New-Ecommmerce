import { useState, useEffect } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // Page load hote hi LocalStorage se cart items read karna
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
    setCartItems([]);
    localStorage.removeItem("cart");
  };

  // Dynamic Total Sum Calculation
  const totalPrice = cartItems.reduce((acc, item) => acc + Number(item.price || 0), 0);

  return (
    <div
      style={{
        backgroundColor: "#F7F4EF", // Warm Linen Background
        minHeight: "100vh",
        padding: "40px 20px 80px 20px",
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        color: "#2C221E",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto",
        }}
      >
        {/* Header Section */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
            borderBottom: "1px solid #EAE3D9",
            paddingBottom: "15px",
          }}
        >
          <div>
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
              Your Selection
            </span>
            <h2
              style={{
                margin: 0,
                fontSize: "1.6rem",
                letterSpacing: "2px",
                fontWeight: "400",
                textTransform: "uppercase",
              }}
            >
              Shopping Bag ({cartItems.length})
            </h2>
          </div>

          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              style={{
                color: "#A84A4A",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "0.8rem",
                textTransform: "uppercase",
                letterSpacing: "1px",
                fontWeight: "600",
              }}
            >
              Clear All
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div
            style={{
              backgroundColor: "#FFFFFF",
              padding: "50px 20px",
              textAlign: "center",
              borderRadius: "8px",
              border: "1px solid #EAE3D9",
              boxShadow: "0 8px 24px rgba(44, 34, 30, 0.04)",
            }}
          >
            <p style={{ color: "#8C7A6B", margin: 0, fontSize: "0.95rem" }}>
              Your shopping bag is currently empty.
            </p>
          </div>
        ) : (
          <div>
            {/* Cart Items List */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "8px",
                border: "1px solid #EAE3D9",
                boxShadow: "0 8px 24px rgba(44, 34, 30, 0.04)",
                overflow: "hidden",
                marginBottom: "30px",
              }}
            >
              {cartItems.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "18px 24px",
                    borderBottom:
                      index === cartItems.length - 1 ? "none" : "1px solid #F3EDE5",
                  }}
                >
                  {/* Image & Title */}
                  <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                    <div
                      style={{
                        width: "65px",
                        height: "65px",
                        backgroundColor: "#FAF8F5",
                        borderRadius: "4px",
                        overflow: "hidden",
                        border: "1px solid #EAE3D9",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div>
                      <span
                        style={{
                          fontSize: "10px",
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                          color: "#8C7A6B",
                          display: "block",
                        }}
                      >
                        {item.category || "Fragrance"}
                      </span>
                      <h4
                        style={{
                          margin: "3px 0 0 0",
                          fontSize: "1.05rem",
                          fontWeight: "500",
                          letterSpacing: "0.5px",
                        }}
                      >
                        {item.name}
                      </h4>
                    </div>
                  </div>

                  {/* Price & Delete Action */}
                  <div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
                    <span
                      style={{
                        fontWeight: "600",
                        color: "#B89778",
                        fontSize: "1rem",
                      }}
                    >
                      Rs {Number(item.price).toLocaleString()}
                    </span>
                    <button
                      onClick={() => removeItem(index)}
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
                        transition: "all 0.2s ease",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Summary Card */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "25px 30px",
                borderRadius: "8px",
                border: "1px solid #EAE3D9",
                boxShadow: "0 8px 24px rgba(44, 34, 30, 0.04)",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "100%",
                  maxWidth: "320px",
                  marginBottom: "15px",
                  fontSize: "1.1rem",
                }}
              >
                <span
                  style={{
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    fontSize: "0.9rem",
                    fontWeight: "600",
                    color: "#8C7A6B",
                  }}
                >
                  Grand Total:
                </span>
                <span style={{ fontWeight: "600", color: "#B89778" }}>
                  Rs {totalPrice.toLocaleString()}
                </span>
              </div>

              <button
                style={{
                  width: "100%",
                  maxWidth: "320px",
                  padding: "14px",
                  backgroundColor: "#2C221E", // Deep Bronze Button
                  color: "#F7F4EF",
                  border: "none",
                  borderRadius: "3px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  letterSpacing: "2px",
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