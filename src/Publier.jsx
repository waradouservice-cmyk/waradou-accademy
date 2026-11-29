import React, { useEffect, useState } from "react";
import { supabase } from "./lib/supabase.js";

const RUBRIQUES = ["Guinée", "Afrique", "Monde", "Politique", "Économie", "Sports"];
const VIDE = { titre: "", resume: "", contenu: "", rubrique: "Guinée", publie: true };

const champ = {
  width: "100%", padding: "12px", marginBottom: "12px", fontSize: "16px",
  borderRadius: "8px", border: "1px solid #ccc", boxSizing: "border-box",
};
const bouton = {
  width: "100%", padding: "14px", fontSize: "16px", border: "none",
  borderRadius: "8px", background: "#123c2d", color: "white", cursor: "pointer",
};

export default function Publier({ onRetour }) {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [form, setForm] = useState(VIDE);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function connecter(e) {
    e.preventDefault();
    setErreur("");
    const { error } = await supabase.auth.signInWithPassword({ email, password: motDePasse });
    if (error) setErreur("Email ou mot de passe incorrect.");
  }

  async function publier(e) {
    e.preventDefault();
    setErreur("");
    setMessage("");
    const { error } = await supabase.from("articles").insert(form);
    if (error) setErreur("Publication impossible : " + error.message);
    else {
      setMessage("Article publié.");
      setForm(VIDE);
    }
  }

  const enTete = (
    <div style={{ background: "#123c2d", color: "white", padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <strong>Espace journalistes</strong>
      <button onClick={onRetour} style={{ background: "none", border: "1px solid white", color: "white", padding: "6px 10px", borderRadius: "6px" }}>
        Retour
      </button>
    </div>
  );

  if (!session) {
    return (
      <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", background: "#f5f6f4" }}>
        {enTete}
        <form onSubmit={connecter} style={{ padding: "20px" }}>
          <h2>Connexion</h2>
          <input style={champ} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input style={champ} type="password" placeholder="Mot de passe" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} required />
          {erreur && <p style={{ color: "#a33" }}>{erreur}</p>}
          <button style={bouton} type="submit">Se connecter</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", background: "#f5f6f4" }}>
      {enTete}
      <form onSubmit={publier} style={{ padding: "20px" }}>
        <h2>Nouvel article</h2>
        <input style={champ} placeholder="Titre" value={form.titre} onChange={(e) => setForm({ ...form, titre: e.target.value })} required />
        <input style={champ} placeholder="Résumé (une phrase)" value={form.resume} onChange={(e) => setForm({ ...form, resume: e.target.value })} />
        <textarea style={{ ...champ, minHeight: "200px" }} placeholder="Texte de l'article" value={form.contenu} onChange={(e) => setForm({ ...form, contenu: e.target.value })} required />
        <select style={champ} value={form.rubrique} onChange={(e) => setForm({ ...form, rubrique: e.target.value })}>
          {RUBRIQUES.map((r) => <option key={r}>{r}</option>)}
        </select>
        <label style={{ display: "block", marginBottom: "16px" }}>
          <input type="checkbox" checked={form.publie} onChange={(e) => setForm({ ...form, publie: e.target.checked })} /> Publier tout de suite
        </label>
        {erreur && <p style={{ color: "#a33" }}>{erreur}</p>}
        {message && <p style={{ color: "#1a7a3a" }}>{message}</p>}
        <button style={bouton} type="submit">Publier</button>
        <button type="button" onClick={() => supabase.auth.signOut()} style={{ ...bouton, background: "#777", marginTop: "10px" }}>
          Se déconnecter
        </button>
      </form>
    </div>
  );
      }
