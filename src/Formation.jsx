import React, { useState } from "react";

const MODULES = [
  {
    id: "ecommerce",
    titre: "E-commerce",
    lecons: [
      { titre: "Principes de la vente en ligne", texte: "Vendre en ligne consiste à présenter des produits sur un site ou sur les réseaux sociaux, à accepter un paiement et à livrer le client. Il faut définir clairement qui vend quoi, à quel prix et dans quelle zone." },
      { titre: "Mettre en place une boutique", texte: "Pour chaque produit, indiquez le nom, le prix, une photo réelle, une description précise et la disponibilité. Tenez un stock à jour pour ne pas vendre ce que vous n'avez pas." },
      { titre: "Paiement et livraison", texte: "Proposez des modes de paiement adaptés à vos clients (mobile money, paiement à la livraison). Suivez chaque commande de la confirmation jusqu'à la livraison, et prévoyez une procédure claire pour les retours." },
    ],
    quiz: [
      { question: "Que faut-il toujours indiquer pour un produit en ligne ?", options: ["Seulement le prix", "Prix, description, disponibilité et photo", "Rien, les clients devinent"], reponse: 1 },
      { question: "Pourquoi suivre les stocks ?", options: ["Pour éviter de vendre ce qu'on n'a pas", "Pour augmenter les taxes", "Ce n'est pas utile"], reponse: 0 },
    ],
  },
  {
    id: "froid",
    titre: "Chaîne du froid",
    lecons: [
      { titre: "Pourquoi le froid est important", texte: "Les produits sensibles (viande, poisson, lait, certains médicaments) se détériorent vite si la température n'est pas maîtrisée. La chaîne du froid doit rester continue, de la réception jusqu'à la vente." },
      { titre: "Les températures de référence", texte: "Repères courants : réfrigération entre 0 et 4 °C, congélation à -18 °C ou moins. Vérifiez ces valeurs selon le produit et les consignes du fabricant, avec un thermomètre contrôlé régulièrement." },
      { titre: "Entretien et bonnes pratiques", texte: "Gardez les portes fermées, ne surchargez pas l'appareil, nettoyez les grilles et le condenseur, et dégivrez quand c'est nécessaire. Notez les températures pour garder une trace." },
    ],
    quiz: [
      { question: "Quelle est la température courante d'un congélateur pour les aliments ?", options: ["0 °C", "-18 °C ou moins", "+10 °C"], reponse: 1 },
      { question: "Que faire si la porte du réfrigérateur est restée ouverte ?", options: ["Rien", "La refermer vite et vérifier la température", "L'ouvrir davantage"], reponse: 1 },
    ],
  },
  {
    id: "electricite",
    titre: "Électricité de base",
    lecons: [
      { titre: "Les risques", texte: "Les principaux dangers sont l'électrocution, le court-circuit et l'incendie. Avant toute intervention sur un circuit, coupez le courant au disjoncteur et vérifiez l'absence de tension." },
      { titre: "Protections et outils", texte: "Utilisez des outils isolés, ne touchez jamais une installation avec les mains mouillées, et vérifiez la présence d'une prise de terre et d'un disjoncteur adapté." },
      { titre: "Entretien et urgences", texte: "Remplacez les fils abîmés, évitez de surcharger les multiprises, et faites appel à un électricien qualifié pour tout travail sur l'installation électrique." },
    ],
    quiz: [
      { question: "Avant de réparer une prise, que faut-il faire ?", options: ["Couper le courant au disjoncteur", "La toucher directement", "Mouiller le fil pour mieux voir"], reponse: 0 },
      { question: "Un fil est dénudé. Que faire ?", options: ["Le recouvrir avec du scotch et continuer", "Le remplacer ou faire intervenir un électricien", "Le laisser tel quel"], reponse: 1 },
    ],
  },
];

const page = { fontFamily: "Arial, sans-serif", background: "#f5f6f4", minHeight: "100vh", color: "#161616" };
const entete = { background: "#123c2d", color: "white", padding: "20px 16px" };
const carte = { display: "flex", flexDirection: "column", width: "100%", textAlign: "left", background: "white", border: "none", borderRadius: "10px", padding: "18px", marginBottom: "12px", cursor: "pointer", fontSize: "17px" };
const bouton = { padding: "12px 18px", fontSize: "16px", border: "none", borderRadius: "8px", background: "#123c2d", color: "white", cursor: "pointer" };
const boutonSecondaire = { ...bouton, background: "#777" };
const lien = { background: "none", border: "none", color: "#e3b23c", padding: 0, marginBottom: "8px", cursor: "pointer", fontSize: "15px" };

export default function Formation() {
  const [module, setModule] = useState(null);
  const [etape, setEtape] = useState(0);
  const [reponses, setReponses] = useState({});
  const [valide, setValide] = useState(false);

  function choisir(m) {
    setModule(m);
    setEtape(0);
    setReponses({});
    setValide(false);
  }

  if (!module) {
    return (
      <div style={page}>
        <header style={entete}>
          <h1 style={{ margin: 0, color: "#e3b23c" }}>Formation Waradou</h1>
          <p>Choisissez un module pour commencer.</p>
        </header>
        <main style={{ padding: "20px" }}>
          {MODULES.map((m) => (
            <button key={m.id} style={carte} onClick={() => choisir(m)}>
              <strong>{m.titre}</strong>
              <span style={{ color: "#666", fontSize: "14px", marginTop: "4px" }}>
                {m.lecons.length} leçons et un quiz
              </span>
            </button>
          ))}
        </main>
      </div>
    );
  }

  const fini = etape >= module.lecons.length;

  return (
    <div style={page}>
      <header style={entete}>
        <button onClick={() => setModule(null)} style={lien}>← Tous les modules</button>
        <h1 style={{ margin: 0, color: "#e3b23c" }}>{module.titre}</h1>
      </header>

      <main style={{ padding: "20px" }}>
        {!fini && (
          <div style={{ background: "white", borderRadius: "10px", padding: "20px" }}>
            <p style={{ color: "#666", fontSize: "14px" }}>Leçon {etape + 1} sur {module.lecons.length}</p>
            <h2>{module.lecons[etape].titre}</h2>
            <p style={{ lineHeight: 1.6 }}>{module.lecons[etape].texte}</p>
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button style={boutonSecondaire} onClick={() => setEtape(etape - 1)} disabled={etape === 0}>Précédent</button>
              <button style={bouton} onClick={() => setEtape(etape + 1)}>
                {etape === module.lecons.length - 1 ? "Passer au quiz" : "Suivant"}
              </button>
            </div>
          </div>
        )}

        {fini && (
          <div style={{ background: "white", borderRadius: "10px", padding: "20px" }}>
            <h2>Quiz</h2>
            {module.quiz.map((q, i) => (
              <div key={i} style={{ marginBottom: "18px" }}>
                <p><strong>{i + 1}. {q.question}</strong></p>
                {q.options.map((o, j) => {
                  const bonne = valide && j === q.reponse;
                  const fausse = valide && reponses[i] === j && j !== q.reponse;
                  return (
                    <label key={j} style={{
                      display: "block", padding: "10px", marginBottom: "6px", borderRadius: "6px",
                      border: "1px solid #ddd",
                      background: bonne ? "#d8f2de" : fausse ? "#f7d6d6" : "white",
                    }}>
                      <input
                        type="radio"
                        name={`q${i}`}
                        checked={reponses[i] === j}
                        disabled={valide}
                        onChange={() => setReponses({ ...reponses, [i]: j })}
                      />{" "}{o}
                    </label>
                  );
                })}
              </div>
            ))}

            {!valide ? (
              <button style={bouton} onClick={() => setValide(true)} disabled={Object.keys(reponses).length < module.quiz.length}>
                Valider mes réponses
              </button>
            ) : (
              <>
                <p style={{ fontSize: "18px" }}>
                  Score : {module.quiz.filter((q, i) => reponses[i] === q.reponse).length} / {module.quiz.length}
                </p>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button style={boutonSecondaire} onClick={() => { setEtape(0); setReponses({}); setValide(false); }}>Recommencer</button>
                  <button style={bouton} onClick={() => setModule(null)}>Autre module</button>
                </div>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
