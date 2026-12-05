import React, { useEffect, useState } from "react";
import { supabase } from "./lib/supabase.js";

const page = { fontFamily: "Arial, sans-serif", background: "#f5f6f4", minHeight: "100vh", color: "#161616" };
const entete = { background: "#123c2d", color: "white", padding: "20px 16px" };
const carte = { display: "block", width: "100%", textAlign: "left", background: "white", border: "none", borderRadius: "10px", padding: "16px", marginBottom: "10px", cursor: "pointer", fontSize: "17px", color: "#161616" };
const lien = { background: "none", border: "none", color: "#e3b23c", padding: 0, marginBottom: "8px", cursor: "pointer", fontSize: "15px" };

export default function App() {
  const [matieres, setMatieres] = useState([]);
  const [classes, setClasses] = useState([]);
  const [chapitres, setChapitres] = useState([]);
  const [lecons, setLecons] = useState([]);
  const [matiere, setMatiere] = useState(null);
  const [classe, setClasse] = useState(null);
  const [chapitre, setChapitre] = useState(null);
  const [lecon, setLecon] = useState(null);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");

  async function charger(requete, setter) {
    setChargement(true);
    setErreur("");
    const { data, error } = await requete;
    if (error) setErreur("Erreur de chargement : " + error.message);
    else setter(data || []);
    setChargement(false);
  }

  useEffect(() => {
    if (!supabase) {
      setErreur("Connexion à la base non configurée (variables Supabase manquantes).");
      return;
    }
    charger(supabase.from("matieres").select("*").order("ordre"), setMatieres);
    charger(supabase.from("classes").select("*").order("nom"), setClasses);
  }, []);

  function choisirMatiere(m) {
    setMatiere(m);
    setClasse(null);
    setChapitre(null);
    setLecon(null);
  }

  function choisirClasse(c) {
    setClasse(c);
    setChapitre(null);
    setLecon(null);
    charger(
      supabase.from("chapitres").select("*").eq("matiere_id", matiere.id).eq("classe_id", c.id).order("numero"),
      setChapitres
    );
  }

  function choisirChapitre(ch) {
    setChapitre(ch);
    setLecon(null);
    charger(
      supabase.from("lecons").select("*").eq("chapitre_id", ch.id).eq("verifiee", true).order("numero"),
      setLecons
    );
  }

  function retour() {
    if (lecon) setLecon(null);
    else if (chapitre) setChapitre(null);
    else if (classe) setClasse(null);
    else if (matiere) setMatiere(null);
  }

  const fil = [matiere?.nom, classe ? `${classe.nom} ${classe.serie}` : null, chapitre ? `Ch. ${chapitre.numero}` : null]
    .filter(Boolean)
    .join(" › ");

  return (
    <div style={page}>
      <header style={entete}>
        {(matiere || lecon) && (
          <button onClick={retour} style={lien}>← Retour</button>
        )}
        <h1 style={{ margin: 0, color: "#e3b23c", fontSize: "26px" }}>Formation Waradou</h1>
        {fil && <p style={{ margin: "6px 0 0" }}>{fil}</p>}
        {!fil && <p style={{ margin: "6px 0 0" }}>Choisissez une matière pour commencer.</p>}
      </header>

      <main style={{ padding: "20px" }}>
        {chargement && <p>Chargement...</p>}
        {erreur && <p style={{ color: "#a33" }}>{erreur}</p>}

        {/* 1. Liste des matières */}
        {!matiere && !chargement && matieres.map((m) => (
          <button key={m.id} style={carte} onClick={() => choisirMatiere(m)}>
            <strong>{m.nom}</strong>
          </button>
        ))}

        {/* 2. Liste des classes et séries */}
        {matiere && !classe && !chargement && classes.map((c) => (
          <button key={c.id} style={carte} onClick={() => choisirClasse(c)}>
            <strong>{c.nom} {c.serie}</strong>
          </button>
        ))}

        {/* 3. Liste des chapitres */}
        {matiere && classe && !chapitre && !chargement && (
          chapitres.length === 0
            ? <p>Aucun chapitre pour le moment.</p>
            : chapitres.map((ch) => (
              <button key={ch.id} style={carte} onClick={() => choisirChapitre(ch)}>
                <span style={{ color: "#666", fontSize: "14px" }}>Chapitre {ch.numero}</span><br />
                <strong>{ch.titre}</strong>
              </button>
            ))
        )}

        {/* 4. Liste des leçons publiées */}
        {chapitre && !lecon && !chargement && (
          lecons.length === 0
            ? <p>Aucune leçon publiée pour ce chapitre pour le moment.</p>
            : lecons.map((l) => (
              <button key={l.id} style={carte} onClick={() => setLecon(l)}>
                <span style={{ color: "#666", fontSize: "14px" }}>Leçon {l.numero}</span><br />
                <strong>{l.titre}</strong>
              </button>
            ))
        )}

        {/* 5. Lecture d'une leçon */}
        {lecon && (
          <article style={{ background: "white", borderRadius: "10px", padding: "20px" }}>
            <h2 style={{ marginTop: 0 }}>{lecon.titre}</h2>
            <div style={{ lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{lecon.contenu}</div>
          </article>
        )}
      </main>

      <footer style={{ background: "#123c2d", color: "white", padding: "16px", textAlign: "center", fontSize: "14px" }}>
        © WARADOU INFO GN — Formation
      </footer>
    </div>
  );
}
