import "./index.css";

function App() {
  return (
    <div className="app">

      {/* HERO */}
      <section className="hero">
        <div className="overlay">
          <h1>Argentina 🇦🇷 VS Spain 🇪🇸</h1>
          <p>
            Two football giants. One unforgettable rivalry.
          </p>

          <button>Watch Highlights</button>
        </div>
      </section>

      {/* TEAMS */}
      <section className="teams">

        <div className="card argentina">
          <img src="" alt="Argentina" />

          <h2>Argentina</h2>

          <ul>
            <li>🏆 World Cups: 3</li>
            <li>⭐ Captain: Lionel Messi</li>
            <li>🌎 Confederation: CONMEBOL</li>
            <li>🔥 Nickname: La Albiceleste</li>
          </ul>
        </div>

        <div className="vs">
          <h1>VS</h1>
        </div>

        <div className="card spain">
          <img src="" alt="Spain" />

          <h2>Spain</h2>

          <ul>
            <li>🏆 World Cups: 1</li>
            <li>⭐ Star: Lamine Yamal</li>
            <li>🌍 Confederation: UEFA</li>
            <li>🔥 Nickname: La Roja</li>
          </ul>
        </div>

      </section>

      {/* LEGENDS */}

      <section className="players">

        <h2>Legend Players</h2>

        <div className="player-grid">

          <div className="player-card">
            <img src="" alt="" />

            <h3>Lionel Messi</h3>

            <p>
              8 Ballon d'Or winner and World Champion.
            </p>
          </div>

          <div className="player-card">
            <img src="" alt="" />

            <h3>Angel Di Maria</h3>

            <p>
              Argentina legend with countless trophies.
            </p>
          </div>

          <div className="player-card">
            <img src="" alt="" />

            <h3>Lamine Yamal</h3>

            <p>
              One of football's brightest young talents.
            </p>
          </div>

          <div className="player-card">
            <img src="" alt="" />

            <h3>Pedri</h3>

            <p>
              Spain's midfield magician.
            </p>
          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="stats">

        <h2>Team Statistics</h2>

        <div className="stats-grid">

          <div className="stat">
            <h3>15</h3>
            <p>Copa America</p>
          </div>

          <div className="stat">
            <h3>4</h3>
            <p>Euro Titles</p>
          </div>

          <div className="stat">
            <h3>3</h3>
            <p>World Cups (Argentina)</p>
          </div>

          <div className="stat">
            <h3>1</h3>
            <p>World Cup (Spain)</p>
          </div>

        </div>

      </section>

      {/* MATCH */}

      <section className="match">

        <h2>Dream Final</h2>

        <div className="score">

          <div>
            <h1>Argentina</h1>
          </div>

          <span>VS</span>

          <div>
            <h1>Spain</h1>
          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer>

        <h2>Argentina 🇦🇷 VS Spain 🇪🇸</h2>

        <p>Made with React + Vite</p>

      </footer>

    </div>
  );
}

export default App;