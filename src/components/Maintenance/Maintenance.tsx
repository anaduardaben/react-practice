/*
1. Uma barra fixa no fundo do ecrã — full width, fundo amarelo,
   texto centrado: "⚠️ System maintenance at midnight"

2. No centro da página (vertical e horizontal), um card com:
   - Um badge "NEW" no canto superior direito do card
   - Título "Featured Article"
   - Um parágrafo curto
   - Um botão
Critérios:

Barra: position: fixed + bottom: 0
Badge: position: absolute dentro do card com position: relative
Card centrado com flexbox num wrapper — não usar margin: auto
padding-bottom na página para não ficar tapado pela barra*/

import { useState } from "react";
import "./Maintenance.css";
const cbn = "maintenance";
const backgroundActive = true;
const Maintenance = () => {
  return (
    <div className={cbn}>
      <div className={`${cbn}-bar`}>
        <div
          className={`background ${backgroundActive ? "background--active" : ""}`}
        >
          <p>⚠️ System maintenance at midnight</p>
        </div>
      </div>
      <div className={`${cbn}-card`}>
        <div className={`${cbn}-badge`}>
          <p>NEW</p>
        </div>
        <h2>Featured Article</h2>
        <p>Este é um artigo featured.</p>
        <button>Learn more</button>
      </div>
    </div>
  );
};
export function Picture() {
  const [isActive, setIsActive] = useState("background");
  return (
    <div
      className={`background ${isActive === "background" ? "background--active" : ""}`}
    >
      <img
        onClick={(e) => {
          e.preventDefault();
          setIsActive("picture");
        }}
        className={`picture ${isActive === "picture" ? "picture--active" : ""}`}
        alt="Rainbow houses in Kampung Pelangi, Indonesia"
        src="https://react.dev/images/docs/scientists/5qwVYb1.jpeg"
      />
    </div>
  );
}

export default Maintenance;
