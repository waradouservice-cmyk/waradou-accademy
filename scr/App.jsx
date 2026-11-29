
import React from "react";

export default function App() {
  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "#f5f6f4",
      minHeight: "100vh",
      color: "#161616"
    }}>
      <header style={{
        background: "#123c2d",
        color: "white",
        padding: "22px 16px"
      }}>
        <h1 style={{ color: "#e3b23c", margin: 0 }}>
          WARADOU INFO GN
        </h1>
        <p>L'information juste, au service de tous.</p>
      </header>

      <nav style={{
        background: "#20523e",
        padding: "14px",
        color: "white",
        display: "flex",
        gap: "18px",
        flexWrap: "wrap"
      }}>
        <span>Accueil</span>
        <span>Guinée</span>
        <span>Afrique</span>
        <span>Monde</span>
        <span>Politique</span>
        <span>Économie</span>
        <span>Sports</span>
      </nav>

      <main style={{ padding: "20px" }}>
        <h2>À LA UNE</h2>
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px"
        }}>
          <h2>Bienvenue sur WARADOU INFO GN</h2>
          <p>
            Retrouvez les actualités de la Guinée,
            de l'Afrique et du monde.
          </p>
        </div>

        <h2>Dernières actualités</h2>
        <p>Nos premières publications arriveront bientôt.</p>
      </main>

      <footer style={{
        background: "#123c2d",
        color: "white",
        padding: "20px",
        textAlign: "center"
      }}>
        © WARADOU INFO GN
        <p>Tous droits réservés.</p>
      </footer>
    </div>
  );
}
