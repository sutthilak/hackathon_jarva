export default function ModeSelect({ onModeSelect }) {
  return (
    <div className="mode-select">
      <div className="mode-container">
        <h1>Välj ditt läge</h1>
        <p className="subtitle">Två sätt att spela — välj vad som passar dig.</p>

        <div className="mode-cards">
          <button className="mode-card learn" onClick={() => onModeSelect('learn')}>
            <h2>📚 Lär dig (Learn)</h2>
            <p className="mode-description">Ingen tidsgräns. Perfekt för att lära sig civiken bakom dina tre röster.</p>
            <ul className="mode-features">
              <li>✓ Alla språk och lättläst-läge</li>
              <li>✓ Lyssningsknapp (text-to-speech)</li>
              <li>✓ Egna takter — ingen brådska</li>
              <li>✓ Personlig röstguide i slutet</li>
            </ul>
          </button>

          <button className="mode-card lightning" onClick={() => onModeSelect('lightning')}>
            <h2>⚡ Blixt (Lightning)</h2>
            <p className="mode-description">Snabb och konkurrensutsatt. Slåss för topplaceringen.</p>
            <ul className="mode-features">
              <li>✓ Tidsklocka på varje fråga</li>
              <li>✓ Poäng för snabbhet + precision</li>
              <li>✓ Tävlingsleaderboard</li>
              <li>✓ Dela dina resultat</li>
            </ul>
          </button>
        </div>

        <p className="note">Du kan spela Lär dig när du vill. Blixt låses upp efter du har slutfört första gången.</p>
      </div>

      <style>{`
        .mode-select {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100%;
          padding: 2rem 1rem;
          background: linear-gradient(135deg, #f0f9f9 0%, #fef3f2 100%);
        }

        .mode-container {
          max-width: 700px;
          text-align: center;
        }

        .mode-container h1 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
          color: #333;
        }

        .subtitle {
          font-size: 1rem;
          color: #666;
          margin-bottom: 2rem;
          font-style: italic;
        }

        .mode-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .mode-card {
          background: white;
          border: 2px solid #ddd;
          border-radius: 16px;
          padding: 2rem 1.5rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .mode-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 16px rgba(0,0,0,0.1);
        }

        .mode-card.learn {
          border-color: #0ea5a5;
          background: linear-gradient(135deg, #f0f9f9 0%, white 100%);
        }

        .mode-card.learn:hover {
          border-color: #0d8a8a;
          background: linear-gradient(135deg, #e6f7f7 0%, white 100%);
        }

        .mode-card.lightning {
          border-color: #f97316;
          background: linear-gradient(135deg, #fef3f2 0%, white 100%);
        }

        .mode-card.lightning:hover {
          border-color: #ea580c;
          background: linear-gradient(135deg, #fde5db 0%, white 100%);
        }

        .mode-card h2 {
          font-size: 1.5rem;
          margin: 0;
          color: #333;
        }

        .mode-description {
          font-size: 0.95rem;
          color: #666;
          margin: 0;
          line-height: 1.4;
        }

        .mode-features {
          list-style: none;
          padding: 0;
          margin: 0;
          font-size: 0.9rem;
          color: #555;
          text-align: left;
        }

        .mode-features li {
          padding: 0.25rem 0;
        }

        .note {
          font-size: 0.875rem;
          color: #999;
        }
      `}</style>
    </div>
  )
}
