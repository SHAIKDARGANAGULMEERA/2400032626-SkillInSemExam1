import React, { useState } from "react";

function App() {
  const products = [
    // ... your product details with image URLs
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", padding: "20px", textAlign: "center", background: "#f5f5f5" }}>
      <h2 style={{ marginBottom: "30px", color: "#333" }}>KL University Store</h2>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "25px" }}>
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => setSelectedProduct(product)}
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "15px",
              width: "220px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              cursor: "pointer",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            <img src={product.image} alt={product.name} style={{ width: "100%", borderRadius: "12px", marginBottom: "10px" }} />
            <h3 style={{ margin: "10px 0 5px", color: "#222" }}>{product.name}</h3>
            <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>₹{product.price}</p>
            <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0,
            width: "100%", height: "100%",
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "20px",
              width: "450px",
              maxWidth: "90%",
              textAlign: "center",
              position: "relative",
              animation: "scaleUp 0.3s ease",
            }}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              style={{
                position: "absolute",
                top: "15px", right: "15px",
                background: "#ff4b5c",
                color: "white",
                border: "none",
                fontSize: "20px",
                borderRadius: "50%",
                width: "35px", height: "35px",
                cursor: "pointer"
              }}
            >×</button>
            <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: "200px", borderRadius: "15px", marginBottom: "20px" }} />
            <h3 style={{ marginBottom: "10px", color: "#222" }}>{selectedProduct.name}</h3>
            <p><b>Price:</b> ₹{selectedProduct.price}</p>
            <p>{selectedProduct.longDesc}</p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scaleUp {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default App; 

