import React, { useState, useEffect, useRef } from "react";

function Particles({ show }) {
  if(!show) return null;
  const particles = Array.from({length: 20}).map((_, i) => (
    <div key={i} style={{
      position: "absolute",
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      backgroundColor: "#FFD700",
      top: `${Math.random()*100}%`,
      left: `${Math.random()*100}%`,
      animation: "particleMove 0.8s linear"
    }} />
  ));
  return <>{particles}</>;
}

export default function Counter() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("#000");
  const [scale, setScale] = useState(1);
  const [showFireworks, setShowFireworks] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  const clickSound = useRef(new Audio("/sounds/click.mp3"));
  const explosionSound = useRef(new Audio("/sounds/explosion.mp3"));

  useEffect(() => {
    // Couleur dynamique
    if(count > 0) setColor("#4CAF50");
    else if(count < 0) setColor("#f44336");
    else setColor("#2196F3");

    // Rebonds
    setScale(1.3);
    const timeout = setTimeout(() => setScale(1), 150);

    // Feux d'artifice et explosion sonore si count === 5
    if(count === 5) {
      setShowFireworks(true);
      explosionSound.current.play();
      setTimeout(() => setShowFireworks(false), 1000);
    }

    // Particules à chaque clic
    setShowParticles(true);
    clickSound.current.play();
    const particleTimeout = setTimeout(() => setShowParticles(false), 800);

    return () => {
      clearTimeout(timeout);
      clearTimeout(particleTimeout);
    };
  }, [count]);

  const baseButton = {
    margin: "5px",
    padding: "14px 32px",
    fontSize: "18px",
    fontWeight: "bold",
    borderRadius: "18px",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s ease",
    color: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  };

  const incStyle = { ...baseButton, backgroundColor: "#4CAF50" };
  const decStyle = { ...baseButton, backgroundColor: "#f44336" };
  const resetStyle = { ...baseButton, backgroundColor: "#2196F3" };

  const containerStyle = {
    position: "relative",
    display: "inline-block",
    padding: "50px 80px",
    borderRadius: "30px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    boxShadow: "0px 25px 35px rgba(0,0,0,0.3)",
    textAlign: "center",
    transition: "transform 0.3s ease",
    overflow: "hidden",
  };

  const buttonHover = e => {
    e.target.style.transform = "scale(1.2)";
    e.target.style.boxShadow = "0 8px 20px rgba(0,0,0,0.5)";
  };

  const buttonLeave = e => {
    e.target.style.transform = "scale(1)";
    e.target.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
  };

  return (
    <div style={containerStyle}>
      <Particles show={showParticles} />
      {showFireworks && <div style={{
        position: "absolute",
        top:0, left:0, width:"100%", height:"100%",
        background: "radial-gradient(circle, rgba(255,255,0,0.3) 10%, transparent 50%)",
        animation: "explode 1s ease-out"
      }} />}
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "25px",
          color: color,
          transform: `scale(${scale})`,
          transition: "transform 0.15s ease, color 0.3s ease",
        }}
      >
        Compteur : {count}
      </h2>
      <div>
        <button style={incStyle} onMouseEnter={buttonHover} onMouseLeave={buttonLeave} onClick={() => setCount(count + 1)}>+1</button>
        <button style={decStyle} onMouseEnter={buttonHover} onMouseLeave={buttonLeave} onClick={() => setCount(count - 1)}>-1</button>
        <button style={resetStyle} onMouseEnter={buttonHover} onMouseLeave={buttonLeave} onClick={() => setCount(0)}>Reset</button>
      </div>
      <p style={{
        marginTop: "25px",
        fontSize: "26px",
        fontWeight: "bold",
        color: "#ff5722",
        textShadow: "2px 2px 8px rgba(0,0,0,0.5)"
      }}>
        ⚓ YFZ 2025 Bulba
      </p>
    </div>
  );
}
