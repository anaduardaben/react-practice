// Uma página com um header fixo no topo (fundo escuro, logo à esquerda,
// nav links à direita).

// Abaixo do header, 4 cards de estatísticas lado a lado:
// - "Users: 1,204"
// - "Revenue: €42k"
// - "Active: 89%"
// - "Tickets: 17"

// Cada card tem: ícone (pode ser um quadrado colorido), o label em cima,
// o número em baixo e em destaque.

// Em mobile (abaixo de 600px), os cards ficam em 2 colunas.
// Em ecrãs muito pequenos (abaixo de 400px), ficam em coluna única.
// Critérios de sucesso:

// Header usa flexbox (space-between para logo vs nav)
// Cards usam flexbox ou grid com flex-wrap / repeat(auto-fit, ...)
// Responsivo sem position: absolute — só com flexbox/grid
// Nenhum valor hardcoded de largura nos cards (usa flex: 1 ou minmax)
// Avisa quando acabares ou se ficares presa. Sem dicas até lá!
import "./Cards.css";

const cbn = "cards";
const Cards = () => {
  return (
    <div className={cbn}>
      <header className={`${cbn}_header`}>
        <div className={`${cbn}_header_logo`}>Logo</div>
        <nav className={`${cbn}_header_nav`}>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
      </header>
      <h1>Cards</h1>
      <div className={`${cbn}_container`}>
        <div className={`${cbn}_item`}>
          <div className={`${cbn}_card_header`}>
            <div className={`${cbn}_card_icon`}></div>
            <div className={`${cbn}_card_label`}>Users</div>
          </div>
          <div className={`${cbn}_card_value`}>1,204</div>
        </div>
        <div className={`${cbn}_item`}>
          <div className={`${cbn}_card_header`}>
            <div className={`${cbn}_card_icon`}></div>
            <div className={`${cbn}_card_label`}>Revenue</div>
          </div>
          <div className={`${cbn}_card_value`}>€42k</div>
        </div>
        <div className={`${cbn}_item`}>
          <div className={`${cbn}_card_header`}>
            <div className={`${cbn}_card_icon`}></div>
            <div className={`${cbn}_card_label`}>Active</div>
          </div>
          <div className={`${cbn}_card_value`}>89%</div>
        </div>
        <div className={`${cbn}_item`}>
          <div className={`${cbn}_card_header`}>
            <div className={`${cbn}_card_icon`}></div>
            <div className={`${cbn}_card_label`}>Tickets</div>
          </div>
          <div className={`${cbn}_card_value`}>17</div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
