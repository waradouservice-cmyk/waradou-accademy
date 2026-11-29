import React, { useEffect, useState } from "react";
import { supabase } from "./lib/supabase.js";
import Publier from "./Publier.jsx";

const RUBRIQUES = ["Accueil", "Guinée", "Afrique", "Monde", "Politique", "Économie", "Sports"];

export default function App() {
  const [rubrique, setRubrique] = useState("Accueil");
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [espaceJournaliste, setEspaceJournaliste] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setErreur("Connexion à la base non configurée (variables Supabase manquantes).");
      setChargement(false);
      return;
    }
    supabase
      .from("articles")
      .select("*")
      .eq("publie", true)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) setErreur("Impossible de charger les articles : " + error.message);
        else setArticles(data || []);
        setChargement(false);
      });
  }, []);

  if (espaceJournaliste) {
    return <Publier onRetour={() => setEspaceJournaliste(false)} />;
  }

  const affiches = rubrique === "Accueil"
    ? articles
    : articles.filter((a) => a.rubrique === rubrique);

  const une = rubrique === "Accueil" ? affiches[0] : null;
  const suite = une ? affiches.slice(1) : affiches;

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f5f6f4", minHeight: "100vh", color: "#161616" }}>
      <header style={{ background: "#123c2d", color: "white", padding: "22px 16px" }}>
        <h1 style={{ color: "#e3b23c", margin: 0 }}>WARADOU INFO GN</h1>
        <p>L'information juste, au service de tous.</p>
      </header>

      <nav style={{ background: "#20523e", padding: "14px", display: "flex", gap: "18px", flexWrap: "wrap" }}>
        {RUBRIQUES.map((r) => (
          <button
            key={r}
            onClick={() => setRubrique(r)}
            style={{
              background: "none", border: "none", color: "white", fontSize: "16px", padding: 0,
              cursor: "pointer", fontWeight: rubrique === r ? "bold" : "normal",
              textDecoration: rubrique === r ? "underline" : "none",
            }}
          >
            {r}
          </button>
        ))}
      </nav>

      <main style={{ padding: "20px" }}>
        {chargement && <p>Chargement...</p>}
        {erreur && <p style={{ color: "#a33" }}>{erreur}</p>}

        {!chargement && !erreur && affiches.length === 0 && (
          <p>Nos premières publications arriveront bientôt.</p>
        )}

        {une && (
          <>
            <h2>À LA UNE</h2>
            <Carte article={une} grande />
          </>
        )}

        {suite.length > 0 && (
          <>
            <h2>{rubrique === "Accueil" ? "Dernières actualités" : rubrique}</h2>
            {suite.map((a) => <Carte key={a.id} article={a} />)}
          </>
        )}
      </main>

      <footer style={{ background: "#123c2d", color: "white", padding: "20px", textAlign: "center" }}>
        © WARADOU INFO GN
        <p>Tous droits réservés.</p>
        <button
          onClick={() => setEspaceJournaliste(true)}
          style={{ background: "none", border: "1px solid #e3b23c", color: "#e3b23c", padding: "8px 14px", borderRadius: "6px", cursor: "pointer" }}
        >
          Espace journalistes
        </button>
      </footer>
    </div>
  );
}

function Carte({ article, grande }) {
  return (
    <article style={{ background: "white", padding: "18px", borderRadius: "10px", marginBottom: "14px" }}>
      <span style={{ color: "#20523e", fontSize: "13px", fontWeight: "bold" }}>{article.rubrique}</span>
      <h3 style={{ fontSize: grande ? "24px" : "19px", margin: "6px 0" }}>{article.titre}</h3>
      {article.resume && <p>{article.resume}</p>}
      {grande && article.contenu && <p style={{ whiteSpace: "pre-line" }}>{article.contenu}</p>}
      <small style={{ color: "#666" }}>
        {new Date(article.created_at).toLocaleDateString("fr-FR")}
      </small>
    </article>
  );
      }
