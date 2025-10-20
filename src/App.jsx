import React from "react";
import Counter from "./Counter";

export default function App() {
  const appStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: "linear-gradient(270deg, #ff5f6d, #ffc371, #24c6dc, #514a9d)",
    backgroundSize: "800% 800%",
    animation: "rainbow 15s ease infinite",
  };

  return (
    <div style={appStyle}>
      <h1 style={{
        color: "#fff",
        fontSize: "56px",
        textShadow: "4px 4px 12px rgba(0,0,0,0.5)",
        marginBottom: "50px"
      }}>
        Compteur Ultime 🚀
      </h1>
      <Counter />
      <style>
        {`
        @keyframes rainbow {
          0%{background-position:0% 50%}
          50%{background-position:100% 50%}
          100%{background-position:0% 50%}
        }
        @keyframes particleMove {
          0% {transform: translateY(0) scale(1);}
          50% {transform: translateY(-20px) scale(1.5);}
          100% {transform: translateY(0) scale(1);}
        }
        @keyframes explode {
          0% {opacity: 1; transform: scale(0.1);}
          100% {opacity: 0; transform: scale(1.5);}
        }
        `}
      </style>
    </div>
  );
}
