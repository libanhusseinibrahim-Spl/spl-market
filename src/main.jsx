import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Auth from "./Auth";

function App() {
  const [showAuth, setShowAuth] = useState(false);

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      minHeight: "100vh",
      background: "#f4f6f9"
    }}>

      <header style={{
        background: "#111827",
        color: "white",
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2>SPL MARKET</h2>

        <button
          onClick={() => setShowAuth(true)}
          style={{
            background: "#2563eb",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Login / Register
        </button>
      </header>

      <main style={{
        textAlign: "center",
        padding: "50px 20px"
      }}>
        <h1>Welcome to SPL MARKET</h1>

        <p>
          Buy, sell and connect with suppliers.
        </p>

        <button
          onClick={() => setShowAuth(true)}
          style={{
            background: "#16a34a",
            color: "white",
            padding: "15px 30px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          Get Started
        </button>
      </main>

      {showAuth && (
        <Auth onClose={() => setShowAuth(false)} />
      )}

    </div>
  );
}

ReactDOM.createRoot(
  document.getElementById("root")
).render(<App />);
