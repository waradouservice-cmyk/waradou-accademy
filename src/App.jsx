import React, { useEffect, useState } from "react";
import { supabase } from "./lib/supabase.js";

const page = { fontFamily: "Arial, sans-serif", background: "#f5f6f4", minHeight: "100vh", color: "#161616", display: "flex", flexDirection: "column" };
const entete = { background: "#123c2d", color: "white", padding: "20px 16px" };
const carte = { display: "block", width: "100%", textAlign: "left", background: "white", border: "none", borderRadius: "10px", padding: "16px", marginBottom: "10px", cursor: "pointer", fontSize: "17px", color: "#161616" };
const lien = { background: "none", border: "none", color: "#e3b23c", padding: 0, marginBottom: "8px", cursor: "pointer", fontSize: "15px" };
const pied = { background: "#123c2d", color: "white", padding: "16px", textAlign: "center", fontSize: "14px", marginTop: "auto" };

const services = [
  { id: "elearning", num: "01", titre: "E-learning", desc: "Cours et formations", actif: true },
  { id: "bibliotheque", num: "02", titre: "Bibliothèque", desc: "Programmes et PDF" },
  { id: "ecole", num: "03", titre: "École numérique", desc: "Classes et inscriptions" },
  { id: "examens", num: "04", titre: "Examens", desc: "Tests et évaluations" },
  { id: "enseignants", num: "05", titre: "Enseignants", desc: "Gestion pédagogique" },
  { id: "administration", num: "06", titre: "Administration", desc: "Direction et statistiques" },
];

export default function App() {
  const [service, setService] = useState(null);

  const titreEntete = (
    <header style={entete}>
      <h1 style={{ margin: 0, color: "#e3b23c", fontSize: "26px" }}>WARADOU ACADEMY</h1>
      <p style={{ margin: "6px 0 0" }}>Plateforme éducative nationale</p>
    </header>
  );

  if (service === "elearning") {
    return <Cours onAccueil={() => setService(null)} />;
  }

  const actuel = services.find((s) => s.id === service);

  return (
    <div style={page}>
      {titreEntete}
      <main style={{ padding: "20px", flex: 1 }}>
        {!service && (
          <>
            <p style={{ marginTop: 0 }}>Choisissez un service :</p>
            {services.map((s) => (
              <button key={s.id} style={carte} onClick={() => setService(s.id)}>
                <span style={{ color: "#666", fontSize: "14px" }}>{s.num}</span><br />
                <strong>{s.titre}</strong><br />
                <span style={{ color: "#666", fontSize: "14px" }}>{s.desc}</span>
              </button>
            ))}
          </>
        )}

        {actuel && (
          <>
            <button onClick={() => setService(null)} style={lien}>← Accueil</button>
            <div style={{ background: "white", borderRadius: "10px", padding: "20px" }}>
              <h2 style={{ marginTop: 0 }}>{actuel.titre}</h2>
              <p>Ce service sera disponible prochainement.</p>
            </div>
          </>
        )}
      </main>
      <footer style={pied}>© WARADOU ACADEMY</footer>
    </div>
  );
}

function Cours({ onAccueil }) {
  const [matieres, setMatieres] = useState([]);
  const [programmes, setProgrammes] = useState([]);
  const [chapitres, setChapitres] = useState([]);
  const [lecons, setLecons] = useState([]);
  const [matiere, setMatiere] = useState(null);
  const [programme, setProgramme] = useState(null);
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
  }, []);

  function choisirMatiere(m) {
    setMatiere(m);
    setProgramme(null);
    setChapitre(null);
    setLecon(null);
    charger(
      supabase
        .from("programmes")
        .select("id, niveau:niveaux_scolaires(nom, ordre), serie:series(code, nom)")
        .eq("matiere_id", m.id),
      (data) =>
        setProgrammes([...data].sort((a, b) => (a.niveau?.ordre ?? 0) - (b.niveau?.ordre ?? 0)))
    );
  }

  function choisirProgramme(p) {
    setProgramme(p);
    setChapitre(null);
    setLecon(null);
    charger(
      supabase.from("chapitres").select("*").eq("programme_id", p.id).order("numero"),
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
    else if (programme) setProgramme(null);
    else if (matiere) setMatiere(null);
  }

  const fil = [
    matiere?.nom,
    programme ? `${programme.niveau?.nom} ${programme.serie?.code}` : null,
    chapitre ? `Ch. ${chapitre.numero}` : null,
  ]
    .filter(Boolean)
    .join(" › ");

  return (
    <div style={page}>
      <header style={entete}>
        {(matiere || lecon)
          ? <button onClick={retour} style={lien}>← Retour</button>
          : <button onClick={onAccueil} style={lien}>← Accueil</button>}
        <h1 style={{ margin: 0, color: "#e3b23c", fontSize: "26px" }}>E-learning</h1>
        {fil
          ? <p style={{ margin: "6px 0 0" }}>{fil}</p>
          : <p style={{ margin: "6px 0 0" }}>Choisissez une matière pour commencer.</p>}
      </header>

      <main style={{ padding: "20px", flex: 1 }}>
        {chargement && <p>Chargement...</p>}
        {erreur && <p style={{ color: "#a33" }}>{erreur}</p>}

        {!matiere && !chargement && matieres.map((m) => (
          <button key={m.id} style={carte} onClick={() => choisirMatiere(m)}>
            <strong>{m.nom}</strong>
          </button>
        ))}

        {matiere && !programme && !chargement && (
          programmes.length === 0
            ? <p>Aucun programme pour cette matière pour le moment.</p>
            : programmes.map((p) => (
              <button key={p.id} style={carte} onClick={() => choisirProgramme(p)}>
                <strong>{p.niveau?.nom} {p.serie?.code}</strong><br />
                <span style={{ color: "#666", fontSize: "14px" }}>{p.serie?.nom}</span>
              </button>
            ))
        )}

        {programme && !chapitre && !chargement && (
          chapitres.length === 0
            ? <p>Aucun chapitre pour le moment.</p>
            : chapitres.map((ch) => (
              <button key={ch.id} style={carte} onClick={() => choisirChapitre(ch)}>
                <span style={{ color: "#666", fontSize: "14px" }}>Chapitre {ch.numero}</span><br />
                <strong>{ch.titre}</strong>
              </button>
            ))
        )}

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

        {lecon && (
          <article style={{ background: "white", borderRadius: "10px", padding: "20px" }}>
            <h2 style={{ marginTop: 0 }}>{lecon.titre}</h2>
            <div style={{ lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{lecon.contenu}</div>
          </article>
        )}
      </main>

      <footer style={pied}>© WARADOU ACADEMY</footer>
    </div>
  );
}
