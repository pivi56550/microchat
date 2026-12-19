
import React from "react";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>💬 MicroChat</h1>
        <span>Connectez-vous au monde</span>
      </header>

      <main className="welcome">
        <div className="welcome-card">
          <div className="logo">💬</div>
          <h2>Bienvenue sur MicroChat</h2>
          <p>
            Discutez simplement avec vos amis,
            votre famille et vos proches.
          </p>

          <button onClick={() => alert("Inscription bientôt disponible !")}>
            Créer un compte
          </button>

          <button
            className="secondary"
            onClick={() => alert("Connexion bientôt disponible !")}
          >
            Se connecter
          </button>
        </div>
      </main>

      <footer>
        © 2026 MicroChat - Tous droits réservés
      </footer>
    </div>
  );
}
