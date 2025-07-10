import React, { useState, useEffect } from "react";
import "./RobotModern.css";

export default function RobotModern() {
  const [yeuxOuverts, setYeuxOuverts] = useState(true);
  const [regard, setRegard] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);

    const clignement = setInterval(() => {
      setYeuxOuverts(false);
      setTimeout(() => setYeuxOuverts(true), 250);
    }, 6000);

    const regardInterval = setInterval(() => {
      setRegard({
        x: (Math.random() - 0.5) * 8,
        y: (Math.random() - 0.5) * 6,
      });
    }, 3000);

    return () => {
      clearInterval(clignement);
      clearInterval(regardInterval);
    };
  }, []);

  return (
    <div
      className="visage-container"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      <div className="titre-robot">
        <h2>Bienvenue sur Smart Robot Control</h2>
        <p>Votre robot, à portée de main — en temps réel</p>
      </div>

      <div className="robot-face" role="img" aria-label="Visage du robot">
        <div className={`eye left-eye ${!yeuxOuverts ? "eye-closed" : ""}`}>
          {yeuxOuverts && (
            <div
              className="pupil"
              style={{ transform: `translate(${regard.x}px, ${regard.y}px)` }}
            ></div>
          )}
        </div>

        <div className={`eye right-eye ${!yeuxOuverts ? "eye-closed" : ""}`}>
          {yeuxOuverts && (
            <div
              className="pupil"
              style={{ transform: `translate(${regard.x}px, ${regard.y}px)` }}
            ></div>
          )}
        </div>

        <div className="mouth"></div>
        <div className="led-light"></div>
      </div>
    </div>
  );
}
