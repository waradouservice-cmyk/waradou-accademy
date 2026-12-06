import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, MonitorPlay, Library, School, ClipboardCheck, Presentation, Building2 } from "lucide-react";
import { supabase } from "./lib/supabase.js";

const or = "#e3b23c";
const vert = "#123c2d";

// Adresse de base des figures : le bucket public « figures » de Supabase Storage
const baseFigures = `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/figures/`;

const services = [
  { id: "elearning", num: "01", titre: "E-learning", desc: "Cours et formations", icone: MonitorPlay },
  { id: "bibliotheque", num: "02", titre: "Bibliothèque", desc: "Programmes et PDF", icone: Library },
  { id: "ecole", num: "03", titre: "École numérique", desc: "Classes et inscriptions", icone: School },
  { id: "examens", num: "04", titre: "Examens", desc: "Tests et évaluations", icone: ClipboardCheck },
  { id: "enseignants", num: "05", titre: "Enseignants", desc: "Gestion pédagogique", icone: Presentation },
  { id: "administration", num: "06", titre: "Administration", desc: "Direction et statistiques", icone: Building2 },
];

const pageBlanche = { fontFamily: "Arial, sans-serif", background: "#fff", minHeight: "100vh", color: "#161616", display: "flex", flexDirection: "column" };
const entete = { background: vert, color: "white", padding: "20px 16px", textAlign: "center" };
const pied = { background: vert, color: "white", padding: "16px", textAlign: "center", fontSize: "14px", marginTop: "auto" };

// Texte simple, avec les figures : @@FIGURE:nom.png@@ affiche l'image nom.png
function rendreTexte(texte, cle) {
  return (texte || "").split(/@@FIGURE:([^@]+)@@/).map((m, j) =>
    j % 2 === 1 ? (
      <img
        key={cle + "-" + j}
        src={baseFigures + m.trim()}
        alt="Figure"
        style={{ display: "block", maxWidth: "100%", margin: "12px auto", borderRadius: "8px" }}
      />
    ) : (
      <div key={cle + "-" + j} style={{ whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{m}</div>
    )
  );
}

// Les parties entre @@CORRECTION@@ et @@FIN@@ deviennent un bouton « Voir la correction » repliable.
function rendreContenu(texte) {
  const morceaux = (texte || "").split(/@@CORRECTION@@([\s\S]*?)@@FIN@@/);
  return morceaux.map((m, i) =>
    i % 2 === 1 ? (
      <details key={i} style={{ background: "#eef5f1", borderRadius: "8px", padding: "10px 12px", margin: "8px 0 16px" }}>
        <summary style={{ cursor: "pointer", color: vert, fontWeight: "bold" }}>Voir la correction</summary>
        <div style={{ marginTop: "8px" }}>{rendreTexte(m.trim(), "c" + i)}</div>
      </details>
    ) : (
      <div key={i}>{rendreTexte(m, "t" + i)}</div>
    )
  );
}

export default function App() {
  const [service, setService] = useState(null);

  if (service === "elearning") {
    return <Cours onAccueil={() => setService(null)} />;
  }

  const actuel = services.find((s) => s.id === service);

  return (
    <div style={pageBlanche}>
      <header style={entete}>
        <div style={{ color: or, fontSize: "28px", fontWeight: "bold" }}>WARADOU ACADEMY</div>
        <div style={{ fontSize: "16px", marginTop: "6px" }}>Plateforme éducative nationale</div>
      </header>

      <main style={{ padding: "16px", flex: 1 }}>
        {!actuel && (
          <>
            <div style={{ textAlign: "center", margin: "4px 0 12px", color: "#999" }}>
              <ArrowDown size={22} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {services.map((s) => {
                const Icone = s.icone;
                return (
                  <button
                    key={s.id}
                    onClick={() => setService(s.id)}
                    style={{
                      background: "#fff",
                      border: "1px solid #d9dcd8",
                      borderRadius: "12px",
                      padding: "14px",
                      textAlign: "left",
                      color: "#161616",
                      cursor: "pointer",
                      minHeight: "130px",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", color: vert }}>
                      <Icone size={24} strokeWidth={1.8} />
                      <span style={{ color: "#777", fontSize: "15px" }}>{s.num}</span>
                    </div>
                    <div style={{ fontSize: "18px", fontWeight: "bold", marginTop: "10px" }}>{s.titre}</div>
                    <div style={{ color: "#666", fontSize: "14px", marginTop: "6px" }}>{s.desc}</div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {actuel && (
          <div style={{ background: "#f5f6f4", borderRadius: "12px", padding: "20px" }}>
            <button
              onClick={() => setService(null)}
              style={{ background: "none", border: "none", color: vert, padding: 0, marginBottom: "10px", cursor: "pointer", fontSize: "15px", display: "flex", alignItems: "center", gap: "6px" }}
            >
              <ArrowLeft size={16} /> Retour à l'accueil
            </button>
            <h2 style={{ marginTop: 0 }}>{actuel.titre}</h2>
            <p>Ce service sera disponible prochainement.</p>
          </div>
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

  const page = { fontFamily: "Arial, sans-serif", background: "#f5f6f4", minHeight: "100vh", color: "#161616", display: "flex", flexDirection: "column" };
  const carte = { display: "block", width: "100%", textAlign: "left", background: "white", border: "none", borderRadius: "10px", padding: "16px", marginBottom: "10px", cursor: "pointer", fontSize: "17px", color: "#161616" };
  const lien = { background: "none", border: "none", color: or, padding: 0, marginBottom: "8px", cursor: "pointer", fontSize: "15px" };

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
    charger(supabase.from("chapitres").select("*").eq("programme_id", p.id).order("numero"), setChapitres);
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
  ].filter(Boolean).join(" › ");

  return (
    <div style={page}>
      <header style={{ background: vert, color: "white", padding: "20px 16px" }}>
        {(matiere || lecon)
          ? <button onClick={retour} style={lien}>← Retour</button>
          : <button onClick={onAccueil} style={lien}>← Accueil</button>}
        <h1 style={{ margin: 0, color: or, fontSize: "26px" }}>E-learning</h1>
        <p style={{ margin: "6px 0 0" }}>{fil || "Choisissez une matière pour commencer."}</p>
      </header>

      <main style={{ padding: "20px", flex: 1 }}>
        {chargement && <p>Chargement...</p>}
        {erreur && <p style={{ color: "#a33" }}>{erreur}</p>}

        {!matiere && !chargement && matieres.map((m) => (
          <button key={m.id} style={carte} onClick={() => choisirMatiere(m)}><strong>{m.nom}</strong></button>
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
            <div>{rendreContenu(lecon.contenu)}</div>
          </article>
        )}
      </main>

      <footer style={{ background: vert, color: "white", padding: "16px", textAlign: "center", fontSize: "14px" }}>
        © WARADOU ACADEMY
      </footer>
    </div>
  );
}
