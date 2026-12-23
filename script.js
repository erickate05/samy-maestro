/* =========================================================
   SAMY MAESTRO E-COMMERCE — maquette (sans base de données)

   Les données sont fictives et gardées dans le navigateur
   (localStorage). Le mot de passe est écrit dans le code :
   c'est voulu pour la maquette, jamais pour le vrai site.
   ========================================================= */
"use strict";

/* ---------- Réglages faciles à modifier ---------- */
const ACCES_DEMO = { email: "admin@samymaestro.demo", passe: "maestro2026" };
const DEVISE = "$";
const CLE = "samy-maestro-v1";

/* ---------- Données de démonstration ---------- */
const JOUR = 864e5;
function donneesDemo() {
  const produits = [
    ["livre", "Vendre sur WhatsApp", "Commerce", 10, 86, "Présenter ses produits, répondre aux clients et conclure la vente depuis son téléphone."],
    ["livre", "Lancer sa boutique en ligne", "Commerce", 15, 124, "Choisir ses produits, fixer ses prix et organiser ses livraisons, étape par étape."],
    ["livre", "Gérer son argent", "Finances", 8, 72, "Suivre ses dépenses, séparer l'argent du commerce de celui de la maison et mettre de côté."],
    ["livre", "Parler pour convaincre", "Communication", 12, 98, "Préparer son message, prendre la parole et répondre aux objections avec assurance."],
    ["video", "Créer une page Facebook qui vend", "Marketing", 20, 19, "De la photo de profil au premier message de commande, tout est montré à l'écran."],
    ["video", "Des photos produits au téléphone", "Création", 15, 18, "Lumière, cadrage et retouche simple, avec un téléphone et une feuille blanche."],
    ["video", "Fixer le bon prix", "Commerce", 12, 20, "Calculer son coût, sa marge et son prix de vente avec un exemple complet."],
    ["video", "Sa première publicité en ligne", "Marketing", 25, 20, "Choisir son public, son budget et son message, puis lire les résultats."]
  ].map((p, i) => ({ id: i + 1, type: p[0], titre: p[1], cat: p[2], prix: p[3], taille: p[4], desc: p[5], publie: true, image: "", lien: "", theme: i % 4 }));

  // Suite pseudo-aléatoire fixe : la démo montre toujours les mêmes chiffres
  let g = 7; const h = () => (g = (g * 16807) % 2147483647) / 2147483647;
  const noms = ["Client Démo A.", "Grâce M.", "Patrick K.", "Nadine L.", "Christian B.", "Rachel T.", "Junior N.", "Esther K.", "Dieudonné M.", "Sarah I.", "Olivier P.", "Bénédicte Z."];
  const moyens = ["M-Pesa", "M-Pesa", "Airtel Money", "Orange Money"];
  const maintenant = Date.now(), ventes = [];
  for (let j = 59; j >= 0; j--) {
    const n = Math.floor(h() * 2.4 + (59 - j) / 40);
    for (let k = 0; k < n; k++) {
      const p = produits[Math.floor(h() * h() * 8 + h() * 1.5) % 8], x = h(), c = Math.floor(h() * 12);
      const etat = j < 3 && x < .55 ? "attente" : x > .93 ? "annulee" : "payee";
      ventes.push({ id: ventes.length + 1, date: maintenant - j * JOUR - Math.floor(h() * 9 + 1) * 6e5, client: noms[c], tel: "+243 800 000 0" + (10 + c), pid: p.id, titre: p.titre, type: p.type, montant: p.prix, moyen: moyens[Math.floor(h() * 4)], etat });
    }
  }
  const visites = Array.from({ length: 60 }, (_, i) => Math.round(38 + i * 1.3 + h() * 34 + (i % 7 > 4 ? 22 : 0)));
  return {
    produits, ventes, visites, visitesDu: debutJour(maintenant),
    admins: [{ nom: "Samy Maestro", email: ACCES_DEMO.email, role: "Propriétaire" }],
    passe: ACCES_DEMO.passe,
    boutique: { nom: "Samy Maestro E-commerce", tel: "+243 800 000 000", email: "contact@samymaestro.demo", moyens: ["M-Pesa", "Airtel Money", "Orange Money"] }
  };
}

/* ---------- Petits outils ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const argent = n => Number(n).toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + "\u00a0" + DEVISE;
const nombre = n => n.toLocaleString("fr-FR");
const pluriel = (n, mot) => nombre(n) + " " + mot + (n > 1 ? "s" : "");
const debutJour = t => new Date(t).setHours(0, 0, 0, 0);
const ilYa = j => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - j); return d.getTime(); };
const jourCourt = t => new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
const dateHeure = t => jourCourt(t) + ", " + new Date(t).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
const somme = (l, f) => l.reduce((a, x) => a + f(x), 0);
const ref = v => "SM-" + String(1000 + v.id);

const TRACES = {
  tableau: '<path d="M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"/>',
  ventes: '<path d="M3 4h2l2.4 11h10.2L20 7.5H6"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="16.500" cy="19.500" r="1.4"/>',
  attente: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.300l3.300 2"/>',
  visites: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
  livres: '<path d="M12 6.500C10 5 7 4.500 3.500 4.800v13.400c3.500-.3 6.500.2 8.500 1.800 2-1.600 5-2.100 8.500-1.800V4.800C17 4.500 14 5 12 6.500zM12 6.500V20"/>',
  videos: '<path d="M3 5.500h13v13H3zM16 10.500l5-3v9l-5-3"/>',
  admin: '<path d="M12 3l7.500 3v5.500c0 4.500-3 7.800-7.500 9.500-4.500-1.700-7.500-5-7.500-9.500V6z"/><path d="M9 12l2.200 2.200L15.300 10"/>',
  sortir: '<path d="M10 4H4.500v16H10M15 8l4 4-4 4M19 12H9"/>',
  boutique: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM9.500 20v-5.500h5V20"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', fermer: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', oui: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  modifier: '<path d="M4 20l1-4.500L16 4.500l3.500 3.500-11 11z"/>', poubelle: '<path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13"/>',
  cache: '<path d="M4 4l16 16M9.500 6A9 9 0 0112 5.500c6 0 9.500 6.500 9.500 6.500a17 17 0 01-2.800 3.500M6 8a16 16 0 00-3.500 4S6 18.500 12 18.500c1.200 0 2.300-.2 3.300-.6"/>',
  export: '<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M4 20h16"/>', lecture: '<path d="M7 4v16l13-8z"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${TRACES[n]}</svg>`;
const ARC = '<svg class="arc" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 560C330 640 900 590 1220 250C930 520 420 590-20 500z" fill="#f5b01a"/><path d="M560 610C850 580 1080 470 1220 320V400C1080 520 900 600 700 620z" fill="#0b32bf"/></svg>';
const LOGO = '<img src="images/logo.png" width="900" height="670" alt="Samy Maestro E-commerce">';

/* ---------- Enregistrement dans le navigateur ---------- */
let D, connecte = false;
function charger() {
  try { D = JSON.parse(localStorage.getItem(CLE)); connecte = sessionStorage.getItem(CLE) === "1"; } catch (e) { /* stockage bloqué */ }
  if (!D) D = donneesDemo();
  // Une journée ajoutée pour chaque jour passé depuis la dernière ouverture
  const ecart = Math.round((ilYa(0) - D.visitesDu) / JOUR);
  if (ecart > 0) { D.visites = D.visites.concat(Array(Math.min(ecart, 60)).fill(0)).slice(-60); D.visitesDu = ilYa(0); }
}
function garder() {
  try { localStorage.setItem(CLE, JSON.stringify(D)); return true; }
  catch (e) { return false; }
}
function session(ouverte) {
  connecte = ouverte;
  try { ouverte ? sessionStorage.setItem(CLE, "1") : sessionStorage.removeItem(CLE); } catch (e) { /* rien */ }
}
let minuteur;
function dire(t) { const m = $("#message"); m.textContent = t; m.classList.add("vu"); clearTimeout(minuteur); minuteur = setTimeout(() => m.classList.remove("vu"), 3200); }

const fen = $("#fenetre");
function ouvrir(titre, corps) {
  fen.innerHTML = `<div class="fen-tete"><h2>${esc(titre)}</h2><button class="rond" data-a="fermer" aria-label="Fermer">${ic("fermer")}</button></div><div class="fen-corps">${corps}</div>`;
  if (!fen.open) fen.showModal();
  fen.scrollTop = 0;
}
fen.addEventListener("click", e => { if (e.target === fen) fen.close(); });

/* ---------- Visuels des produits ---------- */
function visuel(p) {
  const photo = p.image ? ` photo" style="background-image:url('${esc(p.image)}')` : "";
  return p.type === "livre"
    ? `<span class="livre t${p.theme}${photo}"><b>${esc(p.titre)}</b><i>Samy Maestro</i></span>`
    : `<span class="ecran t${p.theme}${photo}"><b>${esc(p.titre)}</b><span class="lecture">${ic("lecture")}</span><span class="duree">${esc(p.taille)} min</span></span>`;
}
const infos = p => esc(p.cat) + ", " + (p.type === "livre" ? esc(p.taille) + " pages en PDF" : "vidéo de " + esc(p.taille) + " min");

/* =========================================================
   BOUTIQUE
   ========================================================= */
function boutique() {
  const pub = t => D.produits.filter(p => p.type === t && p.publie);
  const livres = pub("livre"), videos = pub("video");
  const carte = p => `<button class="article" data-a="fiche" data-id="${p.id}">${visuel(p)}<span><h3>${esc(p.titre)}</h3><span class="infos">${infos(p)}</span><span class="bas"><span class="prix">${argent(p.prix)}</span><span class="voir">Voir le détail</span></span></span></button>`;
  const rien = '<p class="aide">Aucun produit publié pour le moment.</p>';
  return `
  <header class="entete"><div class="contenu">
    <a class="logo" href="#">${LOGO}</a>
    <nav><a href="#formations">Formations vidéo</a><a href="#livres">Livres</a><a href="#achat">Comment acheter</a></nav>
    <a class="btn btn-ligne" href="#admin">${ic("admin")}Espace admin</a>
  </div></header>
  <main>
    <section class="accueil">${ARC}<div class="contenu">
      <div><h1>Apprenez l'essentiel en <em>20 minutes.</em></h1>
        <p>Des formations vidéo courtes pour passer à l'action, et des livres numériques pour aller plus loin. Payez par Mobile Money, gardez l'accès sur votre téléphone.</p>
        <div class="actions"><a class="btn btn-or" href="#formations">Voir les formations</a><a class="btn btn-clair" href="#livres">Voir les livres</a></div></div>
      <div class="vitrine" aria-hidden="true">${videos[0] ? visuel(videos[0]) : ""}${livres[1] || livres[0] ? visuel(livres[1] || livres[0]) : ""}</div>
    </div></section>
    <section class="rayon contenu" id="formations"><div class="rayon-tete"><div><h2>Formations vidéo</h2><p>Un sujet, une vidéo, environ 20 minutes.</p></div></div><div class="grille-videos">${videos.map(carte).join("") || rien}</div></section>
    <section class="rayon contenu" id="livres"><div class="rayon-tete"><div><h2>Livres numériques</h2><p>À lire sur téléphone, tablette ou ordinateur.</p></div></div><div class="grille-livres">${livres.map(carte).join("") || rien}</div></section>
    <section class="etapes" id="achat"><div class="contenu"><h2>Comment acheter</h2><ol>
      <li><h3>Choisissez</h3><p>Ouvrez un livre ou une formation et lisez ce qu'il contient.</p></li>
      <li><h3>Payez par Mobile Money</h3><p>${esc(D.boutique.moyens.join(", ") || "Moyens de paiement à venir")}.</p></li>
      <li><h3>Recevez votre accès</h3><p>Dès que le paiement est confirmé, vous recevez votre fichier ou votre vidéo.</p></li>
    </ol></div></section>
  </main>
  <footer class="pied"><div class="contenu"><a class="logo" href="#">${LOGO}</a><p>${esc(D.boutique.tel)}<br>${esc(D.boutique.email)}</p><a class="btn btn-ligne btn-petit" href="#admin">Espace admin</a></div></footer>`;
}

function fiche(p) {
  ouvrir(p.type === "livre" ? "Livre numérique" : "Formation vidéo", `
    <div class="fiche ${p.type}">${visuel(p)}<div><h3 style="font-size:23px">${esc(p.titre)}</h3><p class="infos">${infos(p)}</p><p>${esc(p.desc)}</p></div></div>
    <div class="achat"><span class="prix" style="font-size:28px">${argent(p.prix)}</span><button class="btn btn-or" data-a="acheter" data-id="${p.id}">Acheter</button></div>`);
}
function commande(p) {
  const m = D.boutique.moyens;
  ouvrir("Votre commande", m.length ? `
    <form class="formulaire" data-f="commande" data-id="${p.id}">
      <div class="recap"><span>${esc(p.titre)}</span><span>${argent(p.prix)}</span></div>
      <label class="champ">Votre nom<input name="nom" required maxlength="60" autocomplete="name"></label>
      <label class="champ">Numéro Mobile Money<input name="tel" type="tel" required minlength="9" maxlength="20" pattern="[0-9+ ]+" title="Chiffres, espaces et + seulement" placeholder="+243" autocomplete="tel"></label>
      <fieldset class="moyens"><legend>Moyen de paiement</legend>${m.map((x, i) => `<label><input type="radio" name="moyen" value="${esc(x)}" ${i ? "" : "checked"}>${esc(x)}</label>`).join("")}</fieldset>
      <button class="btn btn-bleu large">Commander pour ${argent(p.prix)}</button>
      <p class="aide">Maquette : aucun paiement réel n'est effectué.</p>
    </form>` : '<p>Aucun moyen de paiement n\'est activé. Activez-en un dans l\'administration.</p>');
}

/* =========================================================
   CONNEXION
   ========================================================= */
const connexion = () => `
  <div class="connexion"><div class="cote">${ARC}<p>Votre boutique, en un coup d'œil.</p></div>
  <main><form class="formulaire" data-f="connexion">
    <a class="logo" href="#">${LOGO}</a>
    <h1>Espace administrateur</h1><p class="sous">Connectez-vous pour gérer la boutique.</p>
    <label class="champ">Adresse e-mail<input name="email" type="email" required autocomplete="username"></label>
    <label class="champ" for="passe">Mot de passe<span class="passe"><input id="passe" name="passe" type="password" required autocomplete="current-password"><button type="button" class="rond" data-a="montrer" aria-label="Afficher le mot de passe">${ic("visites")}</button></span></label>
    <p class="erreur" role="alert"></p>
    <button class="btn btn-bleu large">Se connecter</button>
    <div class="demo"><span><b>Accès de démonstration</b><br>${esc(ACCES_DEMO.email)}<br>${D.passe === ACCES_DEMO.passe ? esc(D.passe) : "Mot de passe modifié dans l'administration"}</span><button type="button" class="btn btn-ligne btn-petit" data-a="remplir">Remplir automatiquement</button></div>
    <a class="retour" href="#">Retour à la boutique</a>
  </form></main></div>`;

/* =========================================================
   ESPACE ADMIN
   ========================================================= */
const PAGES = {
  "": ["Tableau de bord", "tableau", pageTableau], ventes: ["Toutes les ventes", "ventes", pageVentes],
  attente: ["Ventes en attente", "attente", pageAttente], visites: ["Visites", "visites", pageVisites],
  livres: ["Livres", "livres", () => pageProduits("livre")], videos: ["Formations vidéo", "videos", () => pageProduits("video")],
  administration: ["Administration", "admin", pageAdministration]
};
const enAttente = () => D.ventes.filter(v => v.etat === "attente").sort((a, b) => b.date - a.date);

function admin(cle) {
  const nb = enAttente().length;
  const lien = k => `<a href="#admin${k ? "/" + k : ""}" ${k === cle ? 'aria-current="page"' : ""}>${ic(PAGES[k][1])}${PAGES[k][0]}${k === "attente" && nb ? `<span class="nb">${nb}</span>` : ""}</a>`;
  return `<div class="admin">
    <aside class="menu" id="menu"><a class="logo" href="#admin" style="display:block">${LOGO}</a>
      ${["", "ventes", "attente", "visites"].map(lien).join("")}<hr>${["livres", "videos"].map(lien).join("")}<hr>${lien("administration")}
      <div class="fin"><a href="#">${ic("boutique")}Voir la boutique</a><button data-a="sortir">${ic("sortir")}Se déconnecter</button></div></aside>
    <button class="voile" data-a="menu" aria-label="Fermer le menu"></button>
    <div><header class="barre"><button class="rond ouvre" data-a="menu" aria-label="Menu" aria-controls="menu">${ic("menu")}</button><h1>${PAGES[cle][0]}</h1>
      <span class="date">${new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}</span>
      <a class="avatar" href="#admin/administration" aria-label="Administration" style="text-decoration:none">SM</a></header>
      <main class="page">${PAGES[cle][2]()}</main></div></div>`;
}

/* ---------- Graphique (barres ou courbe) ---------- */
function graphique(points, genre, unite) {
  const haut = Math.max(...points.map(p => p.v), 1), pas = 10 ** Math.floor(Math.log10(haut));
  const max = [1, 2, 4, 6, 8, 10].map(m => m * pas).find(m => m >= haut) || haut;
  const pct = v => (v / max * 100).toFixed(2), n = points.length, saut = Math.ceil(n / 5);
  const axe = [4, 3, 2, 1, 0].map(i => `<span>${nombre(max * i / 4)}</span>`).join("");
  const xy = points.map((p, i) => ((i + .5) / n * 100).toFixed(2) + "," + (100 - pct(p.v)));
  const courbe = genre === "courbe" ? `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="${(50 / n).toFixed(2)},100 ${xy.join(" ")} ${(100 - 50 / n).toFixed(2)},100" fill="#0b32bf" opacity=".09"/><polyline points="${xy.join(" ")}" fill="none" stroke="#0b32bf" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>` : "";
  return `<div class="graph"><div class="axe" aria-hidden="true">${axe}</div><div class="zone">${courbe}<div class="cols">${points.map(p => `<button class="col" aria-label="${jourCourt(p.t)} : ${unite(p.v)}">${genre === "courbe" ? `<u style="bottom:${pct(p.v)}%"></u>` : `<i style="height:${pct(p.v)}%"></i>`}<span class="bulle"><b>${unite(p.v)}</b>${jourCourt(p.t)}</span></button>`).join("")}</div></div>
  <div class="jours" aria-hidden="true">${points.map((p, i) => `<span>${(n - 1 - i) % saut ? "" : jourCourt(p.t)}</span>`).join("")}</div></div>`;
}
function barres(liste, unite) {
  const m = Math.max(...liste.map(x => x[1]), 1);
  return `<ul class="barres">${liste.map(x => `<li><div><span>${esc(x[0])}</span><b>${unite(x[1])}</b></div><i style="--p:${x[1] / m * 100}%"></i></li>`).join("")}</ul>`;
}
function evolution(a, b, texte) {
  if (!b) return `<small>${texte}</small>`;
  const e = Math.round((a - b) / b * 100);
  return `<small><span class="${e < 0 ? "moins" : "plus"}">${e < 0 ? "−" : "+"}${Math.abs(e)} %</span> ${texte}</small>`;
}
const periode = (de, a) => D.ventes.filter(v => v.date >= ilYa(de) && v.date < (a === undefined ? Infinity : ilYa(a)));
const payees = l => l.filter(v => v.etat === "payee");
const NOMS_ETAT = { payee: "Payée", attente: "En attente", annulee: "Annulée" };
const etat = e => `<span class="etat ${e}">${ic({ payee: "oui", attente: "attente", annulee: "fermer" }[e])}${NOMS_ETAT[e]}</span>`;

function tableVentes(liste, court) {
  if (!liste.length) return '<div class="vide"><h3>Aucune vente trouvée</h3><p>Changez la recherche ou les filtres.</p></div>';
  return `<table class="fiches${court ? " court" : ""}"><thead><tr><th>Commande</th><th>Client</th><th>Produit</th><th>Paiement</th><th>État</th><th class="num">Montant</th></tr></thead><tbody>${liste.map(v => `<tr>
    <td data-l="Commande"><span><strong>${ref(v)}</strong><small>${dateHeure(v.date)}</small></span></td>
    <td data-l="Client"><span>${esc(v.client)}<small>${esc(v.tel)}</small></span></td>
    <td data-l="Produit"><span>${esc(v.titre)}<small>${v.type === "livre" ? "Livre" : "Formation vidéo"}</small></span></td>
    <td data-l="Paiement">${esc(v.moyen)}</td><td data-l="État">${etat(v.etat)}</td><td data-l="Montant" class="num">${argent(v.montant)}</td></tr>`).join("")}</tbody></table>`;
}

/* ---------- 1. Tableau de bord ---------- */
function pageTableau() {
  const mois = payees(periode(29)), avant = payees(periode(59, 29)), att = enAttente();
  const vis = somme(D.visites.slice(-30), x => x), visAvant = somme(D.visites.slice(-60, -30), x => x);
  const points = Array.from({ length: 14 }, (_, i) => ({ t: ilYa(13 - i), v: somme(payees(D.ventes).filter(v => debutJour(v.date) === ilYa(13 - i)), v => v.montant) }));
  const top = {}; mois.forEach(v => top[v.titre] = (top[v.titre] || 0) + 1);
  const ca = l => somme(l, v => v.montant);
  return `<div class="chiffres">
      <div class="chiffre fort"><span>Revenus sur 30 jours</span><strong>${argent(ca(mois))}</strong>${evolution(ca(mois), ca(avant), "par rapport aux 30 jours d'avant")}</div>
      <div class="chiffre"><span>Ventes payées</span><strong>${nombre(mois.length)}</strong>${evolution(mois.length, avant.length, "sur 30 jours")}</div>
      <div class="chiffre"><span>En attente</span><strong>${att.length}</strong><small>${argent(ca(att))} à confirmer</small></div>
      <div class="chiffre"><span>Visites</span><strong>${nombre(vis)}</strong>${evolution(vis, visAvant, "sur 30 jours")}</div></div>
    <div class="rang">
      <section class="bloc"><header><h2>Revenus des 14 derniers jours</h2><span class="aide">En ${DEVISE}, ventes payées</span></header><div class="dedans">${graphique(points, "barres", argent)}</div></section>
      <section class="bloc"><header><h2>À confirmer</h2>${att.length ? '<a href="#admin/attente">Tout voir</a>' : ""}</header>${att.length ? `<ul class="attentes" style="margin-top:8px">${att.slice(0, 4).map(v => `<li><div><strong>${esc(v.client)}</strong><small>${esc(v.titre)}, ${argent(v.montant)}</small></div><button class="btn btn-ligne btn-petit" data-a="valider" data-id="${v.id}">Confirmer</button></li>`).join("")}</ul>` : '<div class="vide"><h3>Tout est à jour</h3><p>Aucun paiement à confirmer.</p></div>'}</section></div>
    <div class="rang">
      <section class="bloc"><header><h2>Dernières ventes</h2><a href="#admin/ventes">Toutes les ventes</a></header>${tableVentes([...D.ventes].sort((a, b) => b.date - a.date).slice(0, 5), true)}</section>
      <section class="bloc"><header><h2>Produits les plus vendus</h2><span class="aide">30 jours</span></header><div class="dedans">${barres(Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 5), n => pluriel(n, "vente")) }</div></section></div>`;
}

/* ---------- 2. Toutes les ventes ---------- */
const filtre = { q: "", etat: "", type: "", jours: "30" };
function ventesFiltrees() {
  const q = filtre.q.trim().toLowerCase();
  return D.ventes.filter(v => (!filtre.etat || v.etat === filtre.etat) && (!filtre.type || v.type === filtre.type) && (!filtre.jours || v.date >= ilYa(filtre.jours - 1)) &&
    (!q || (ref(v) + " " + v.client + " " + v.titre + " " + v.tel).toLowerCase().includes(q))).sort((a, b) => b.date - a.date);
}
function resultatVentes() {
  const l = ventesFiltrees();
  return `<p class="aide" style="padding:16px 22px 4px">${pluriel(l.length, "commande")}, dont ${argent(somme(payees(l), v => v.montant))} encaissés</p>${tableVentes(l)}`;
}
function pageVentes() {
  const choix = (nom, label, o) => `<select data-filtre="${nom}" aria-label="${label}">${o.map(x => `<option value="${x[0]}" ${filtre[nom] === x[0] ? "selected" : ""}>${x[1]}</option>`).join("")}</select>`;
  return `<section class="bloc"><div class="outils"><input type="search" data-filtre="q" value="${esc(filtre.q)}" placeholder="Client, produit ou numéro" aria-label="Rechercher une vente">
    ${choix("etat", "État", [["", "Tous les états"], ["payee", "Payées"], ["attente", "En attente"], ["annulee", "Annulées"]])}${choix("type", "Type", [["", "Tous les produits"], ["livre", "Livres"], ["video", "Formations"]])}${choix("jours", "Période", [["7", "7 jours"], ["30", "30 jours"], ["", "Tout"]])}
    <button class="btn btn-ligne" data-a="exporter">${ic("export")}Exporter</button></div><div id="resultat">${resultatVentes()}</div></section>`;
}

/* ---------- 3. Ventes en attente ---------- */
function pageAttente() {
  const l = enAttente();
  if (!l.length) return '<section class="bloc vide"><h3>Aucune vente en attente</h3><p>Les nouvelles commandes de la boutique apparaîtront ici.</p></section>';
  return `<p class="aide">Vérifiez que le paiement est bien arrivé, puis confirmez pour donner l'accès au client.</p><section class="bloc"><table class="fiches"><thead><tr><th>Commande</th><th>Client</th><th>Produit</th><th>Paiement</th><th class="num">Montant</th><th></th></tr></thead><tbody>${l.map(v => `<tr>
    <td data-l="Commande"><span><strong>${ref(v)}</strong><small>${dateHeure(v.date)}</small></span></td><td data-l="Client"><span>${esc(v.client)}<small>${esc(v.tel)}</small></span></td><td data-l="Produit">${esc(v.titre)}</td><td data-l="Paiement">${esc(v.moyen)}</td><td data-l="Montant" class="num">${argent(v.montant)}</td>
    <td><div class="gestes" style="flex:1"><button class="btn btn-bleu btn-petit" data-a="valider" data-id="${v.id}">Confirmer</button><button class="btn btn-ligne btn-petit" data-a="annuler" data-id="${v.id}">Annuler</button></div></td></tr>`).join("")}</tbody></table></section>`;
}

/* ---------- 4. Visites ---------- */
function pageVisites() {
  const v30 = D.visites.slice(-30), t = somme(v30, x => x), auj = v30[29], sem = somme(v30.slice(-7), x => x), semAvant = somme(v30.slice(-14, -7), x => x);
  const part = l => l.map(([n, p]) => [n, Math.round(t * p)]);
  return `<div class="chiffres" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
      <div class="chiffre"><span>Aujourd'hui</span><strong>${nombre(auj)}</strong><small>visites</small></div>
      <div class="chiffre"><span>7 derniers jours</span><strong>${nombre(sem)}</strong>${evolution(sem, semAvant, "par rapport à la semaine d'avant")}</div>
      <div class="chiffre"><span>Visites pour une vente</span><strong>${Math.round(t / Math.max(payees(periode(29)).length, 1))}</strong><small>en moyenne sur 30 jours</small></div></div>
    <section class="bloc"><header><h2>Visites des 30 derniers jours</h2><span class="aide">${nombre(t)} au total</span></header><div class="dedans">${graphique(v30.map((v, i) => ({ t: ilYa(29 - i), v })), "courbe", n => pluriel(n, "visite"))}</div></section>
    <div class="rang" style="grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr))">
      <section class="bloc"><header><h2>D'où viennent les visiteurs</h2></header><div class="dedans">${barres(part([["Facebook", .41], ["WhatsApp", .32], ["Accès direct", .17], ["Google", .1]]), nombre)}</div></section>
      <section class="bloc"><header><h2>Pages les plus vues</h2></header><div class="dedans">${barres(part([["Accueil", .46], ["Formations vidéo", .29], ["Livres", .19], ["Comment acheter", .06]]), nombre)}</div></section></div>`;
}

/* ---------- 5. Livres et formations vidéo ---------- */
function pageProduits(type) {
  const l = D.produits.filter(p => p.type === type).sort((a, b) => b.id - a.id), livre = type === "livre";
  const vendus = p => payees(D.ventes).filter(v => v.pid === p.id).length;
  return `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><p class="aide">${livre ? pluriel(l.length, "livre") : pluriel(l.length, "formation")}, ${l.filter(p => p.publie).length} en ligne</p><button class="btn btn-bleu" data-a="ajouter" data-type="${type}">${ic("plus")}${livre ? "Ajouter un livre" : "Ajouter une vidéo"}</button></div>
  ${l.length ? `<div class="produits">${l.map(p => `<article class="produit"><div class="visuel">${visuel(p)}</div><div class="texte"><div class="ligne"><span class="etat ${p.publie ? "publie" : "masque"}">${ic(p.publie ? "oui" : "cache")}${p.publie ? "En ligne" : "Masqué"}</span><span class="prix">${argent(p.prix)}</span></div><h3>${esc(p.titre)}</h3><span class="aide">${infos(p)}</span><span class="aide">${pluriel(vendus(p), "vente")}</span></div>
    <div class="gestes"><button class="btn btn-ligne btn-petit" data-a="modifier" data-id="${p.id}">${ic("modifier")}Modifier</button><button class="btn btn-ligne btn-petit" data-a="publier" data-id="${p.id}">${p.publie ? "Masquer" : "Publier"}</button><button class="rond" data-a="supprimer" data-id="${p.id}" aria-label="Supprimer ${esc(p.titre)}">${ic("poubelle")}</button></div></article>`).join("")}</div>`
    : `<section class="bloc vide"><h3>${livre ? "Aucun livre" : "Aucune formation"}</h3><p>Ajoutez-en ${livre ? "un" : "une"} pour l'afficher dans la boutique.</p></section>`}`;
}
let imageChoisie = "";
function formProduit(type, p) {
  const livre = type === "livre"; imageChoisie = p ? p.image : "";
  ouvrir(p ? "Modifier" : livre ? "Ajouter un livre" : "Ajouter une vidéo", `<form class="formulaire" data-f="produit" data-type="${type}" data-id="${p ? p.id : ""}">
    <label class="champ">Titre<input name="titre" required maxlength="70" value="${esc(p?.titre)}"></label>
    <div class="deux"><label class="champ">Catégorie<input name="cat" required maxlength="30" list="cats" value="${esc(p?.cat)}"><datalist id="cats">${[...new Set(D.produits.map(x => x.cat))].map(c => `<option value="${esc(c)}">`).join("")}</datalist></label>
      <label class="champ">Prix en ${DEVISE}<input name="prix" type="number" required min="0" max="100000" step="0.01" inputmode="decimal" value="${esc(p?.prix)}"></label></div>
    <label class="champ">${livre ? "Nombre de pages" : "Durée en minutes"}<input name="taille" type="number" required min="1" max="5000" inputmode="numeric" value="${esc(p ? p.taille : livre ? "" : 20)}"></label>
    <label class="champ">Description<textarea name="desc" required maxlength="400">${esc(p?.desc)}</textarea></label>
    <label class="depot"><input type="file" name="image" accept="image/*"><span id="apercu">${imageChoisie ? `<img src="${esc(imageChoisie)}" alt="">` : ""}</span><b>${livre ? "Choisir la couverture" : "Choisir la miniature"}</b><small>Facultatif, une couverture est créée si vous n'en mettez pas</small></label>
    <label class="depot"><input type="file" name="fichier" accept="${livre ? ".pdf,.epub" : "video/*"}"><b id="nomfichier">${esc(p?.lien) || (livre ? "Choisir le fichier PDF" : "Choisir la vidéo")}</b><small>Maquette : seul le nom du fichier est gardé</small></label>
    <label class="option"><input type="checkbox" name="publie" ${!p || p.publie ? "checked" : ""}>Afficher dans la boutique</label>
    <div class="fen-actions"><button type="button" class="btn btn-ligne" data-a="fermer">Annuler</button><button class="btn btn-bleu">Enregistrer</button></div></form>`);
}
// L'image est réduite avant d'être gardée, pour ne pas remplir le navigateur
function lireImage(f) {
  return new Promise((ok, non) => {
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => { const r = Math.min(1, 640 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = im.width * r; c.height = im.height * r; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL("image/jpeg", .8)); };
    im.onerror = non; im.src = url;
  });
}

/* ---------- 6. Administration ---------- */
function pageAdministration() {
  const b = D.boutique;
  return `<div class="rang" style="grid-template-columns:repeat(auto-fit,minmax(min(360px,100%),1fr))"><div class="pile">
    <section class="bloc"><header><h2>Informations de la boutique</h2></header><form class="formulaire dedans" data-f="boutique">
      <label class="champ">Nom<input name="nom" required maxlength="60" value="${esc(b.nom)}"></label><label class="champ">Téléphone<input name="tel" type="tel" required maxlength="20" value="${esc(b.tel)}"></label><label class="champ">E-mail<input name="email" type="email" required value="${esc(b.email)}"></label>
      <fieldset class="moyens"><legend>Paiements acceptés</legend>${["M-Pesa", "Airtel Money", "Orange Money", "Afrimoney"].map(m => `<label><input type="checkbox" name="moyens" value="${m}" ${b.moyens.includes(m) ? "checked" : ""}>${m}</label>`).join("")}</fieldset>
      <div><button class="btn btn-bleu">Enregistrer</button></div></form></section></div>
    <div class="pile"><section class="bloc"><header><h2>Administrateurs</h2><button class="btn btn-ligne btn-petit" data-a="nouvel-admin">${ic("plus")}Ajouter</button></header><ul class="attentes" style="margin-top:8px">${D.admins.map((a, i) => `<li><span class="avatar">${esc(a.nom.split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase())}</span><div><strong>${esc(a.nom)}</strong><small style="overflow-wrap:anywhere">${esc(a.role)}, ${esc(a.email)}</small></div>${i ? `<button class="rond" data-a="retirer" data-id="${i}" aria-label="Retirer ${esc(a.nom)}">${ic("poubelle")}</button>` : ""}</li>`).join("")}</ul></section>
    <section class="bloc"><header><h2>Mot de passe</h2></header><form class="formulaire dedans" data-f="passe"><label class="champ">Mot de passe actuel<input name="ancien" type="password" required autocomplete="current-password"></label><label class="champ">Nouveau mot de passe<input name="neuf" type="password" required minlength="8" autocomplete="new-password"><small>8 caractères au minimum</small></label><p class="erreur" role="alert"></p><div><button class="btn btn-bleu">Changer le mot de passe</button></div></form></section>
    <section class="bloc"><header><h2>Données de démonstration</h2></header><div class="dedans"><p class="aide" style="margin-bottom:14px">Les ventes et les visites affichées sont fictives. Vous pouvez revenir à l'état de départ à tout moment.</p><button class="btn btn-ligne" data-a="reinit">Remettre à zéro</button></div></section></div></div>`;
}

/* =========================================================
   NAVIGATION ET ACTIONS
   ========================================================= */
let derniere = null;
function afficher() {
  const h = location.hash.slice(1), app = $("#app");
  if (fen.open) fen.close();
  document.body.classList.remove("menu-ouvert");
  if (h.split("/")[0] === "admin") {
    const k = h.split("/")[1] || "";
    app.innerHTML = connecte ? admin(PAGES[k] ? k : "") : connexion();
    document.title = (connecte ? PAGES[PAGES[k] ? k : ""][0] : "Connexion") + " | Samy Maestro";
    if (derniere !== h) scrollTo({ top: 0, behavior: "instant" });
  } else {
    if (derniere === null || derniere.startsWith("admin") || !$(".entete")) app.innerHTML = boutique();
    document.title = "Samy Maestro E-commerce";
    const cible = h && document.getElementById(h);
    cible ? scrollTo({ top: cible.getBoundingClientRect().top + scrollY - 80 }) : scrollTo({ top: 0 });
  }
  derniere = h;
}
const rafraichir = t => { if (!garder()) t = "Espace du navigateur plein : ce changement sera perdu à la fermeture."; afficher(); if (t) dire(t); };
const confirmer = (titre, texte, action, id, bouton) => ouvrir(titre, `<p>${esc(texte)}</p><div class="fen-actions" style="margin-top:22px"><button class="btn btn-ligne" data-a="fermer">Retour</button><button class="btn btn-rouge" data-a="${action}" data-id="${id}">${esc(bouton)}</button></div>`);

const ACTIONS = {
  fermer: () => fen.close(),
  menu: () => document.body.classList.toggle("menu-ouvert"),
  fiche: (b, p) => fiche(p), acheter: (b, p) => commande(p),
  montrer: b => { const i = $("#passe"), vu = i.type === "text"; i.type = vu ? "password" : "text"; b.innerHTML = ic(vu ? "visites" : "cache"); b.setAttribute("aria-label", vu ? "Afficher le mot de passe" : "Masquer le mot de passe"); },
  remplir: () => { $("[name=email]").value = ACCES_DEMO.email; $("#passe").value = D.passe; },
  sortir: () => { session(false); location.hash = ""; },
  valider: (b, p, v) => { v.etat = "payee"; rafraichir("Vente " + ref(v) + " confirmée"); },
  annuler: (b, p, v) => confirmer("Annuler la vente " + ref(v) + " ?", v.client + " ne recevra pas « " + v.titre + " ».", "annuler-oui", v.id, "Annuler la vente"),
  "annuler-oui": (b, p, v) => { v.etat = "annulee"; rafraichir("Vente " + ref(v) + " annulée"); },
  ajouter: b => formProduit(b.dataset.type), modifier: (b, p) => formProduit(p.type, p),
  publier: (b, p) => { p.publie = !p.publie; rafraichir(p.publie ? "Produit en ligne" : "Produit masqué"); },
  supprimer: (b, p) => confirmer("Supprimer ce produit ?", "« " + p.titre + " » disparaîtra de la boutique. Ses ventes passées restent dans l'historique.", "supprimer-oui", p.id, "Supprimer"),
  "supprimer-oui": (b, p) => { D.produits = D.produits.filter(x => x !== p); rafraichir("Produit supprimé"); },
  "nouvel-admin": () => ouvrir("Ajouter un administrateur", `<form class="formulaire" data-f="admin"><label class="champ">Nom<input name="nom" required maxlength="50"></label><label class="champ">E-mail<input name="email" type="email" required></label><label class="champ">Rôle<select name="role"><option>Gestionnaire des ventes</option><option>Gestionnaire des produits</option></select></label><div class="fen-actions"><button type="button" class="btn btn-ligne" data-a="fermer">Annuler</button><button class="btn btn-bleu">Ajouter</button></div></form>`),
  retirer: b => { D.admins.splice(+b.dataset.id, 1); rafraichir("Administrateur retiré"); },
  reinit: () => confirmer("Remettre à zéro ?", "Vos produits ajoutés et vos changements seront effacés de cette maquette.", "reinit-oui", "", "Remettre à zéro"),
  "reinit-oui": () => { D = donneesDemo(); rafraichir("Données de départ rétablies"); },
  exporter: () => {
    // Le ' protège des formules si une cellule commence par = + - @
    const c = x => '"' + String(x).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""') + '"';
    const l = [["Commande", "Date", "Client", "Téléphone", "Produit", "Paiement", "État", "Montant"], ...ventesFiltrees().map(v => [ref(v), new Date(v.date).toLocaleString("fr-FR"), v.client, v.tel, v.titre, v.moyen, NOMS_ETAT[v.etat], v.montant])];
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + l.map(r => r.map(c).join(";")).join("\r\n")], { type: "text/csv" })); a.download = "ventes-samy-maestro.csv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); dire("Fichier des ventes téléchargé");
  }
};
document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]");
  if (b) { const id = +b.dataset.id; ACTIONS[b.dataset.a](b, D.produits.find(p => p.id === id), D.ventes.find(v => v.id === id)); return; }
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute("href") === (location.hash || "#")) { e.preventDefault(); afficher(); }
});

const ENVOIS = {
  connexion: (d, f) => {
    if (d.email.trim().toLowerCase() === ACCES_DEMO.email && d.passe === D.passe) { session(true); afficher(); }
    else $(".erreur", f).textContent = "E-mail ou mot de passe incorrect.";
  },
  commande: (d, f) => {
    const p = D.produits.find(x => x.id === +f.dataset.id);
    const v = { id: Math.max(0, ...D.ventes.map(x => x.id)) + 1, date: Date.now(), client: d.nom.trim(), tel: d.tel.trim(), pid: p.id, titre: p.titre, type: p.type, montant: p.prix, moyen: d.moyen, etat: "attente" };
    D.ventes.push(v); garder();
    ouvrir("Commande enregistrée", `<div class="reussi"><div class="coche">${ic("oui")}</div><h3 style="font-size:23px">Merci ${esc(v.client)}</h3><p>Votre commande ${ref(v)} est en attente. Vous recevrez votre accès dès que le paiement ${esc(v.moyen)} sera confirmé.</p><button class="btn btn-bleu" data-a="fermer">Continuer</button></div>`);
  },
  produit: (d, f) => {
    let p = D.produits.find(x => x.id === +f.dataset.id); const nouveau = !p;
    if (nouveau) { const id = Math.max(0, ...D.produits.map(x => x.id)) + 1; p = { id, type: f.dataset.type, theme: id % 4, lien: "" }; D.produits.push(p); }
    Object.assign(p, { titre: d.titre.trim(), cat: d.cat.trim(), prix: +d.prix, taille: +d.taille, desc: d.desc.trim(), publie: !!d.publie, image: imageChoisie });
    if (f.fichier.files[0]) p.lien = f.fichier.files[0].name;
    rafraichir(nouveau ? "Produit ajouté" : "Modifications enregistrées");
  },
  admin: d => { D.admins.push({ nom: d.nom.trim(), email: d.email.trim(), role: d.role }); rafraichir("Administrateur ajouté"); },
  boutique: (d, f) => { D.boutique = { nom: d.nom, tel: d.tel, email: d.email, moyens: [...f.querySelectorAll("[name=moyens]:checked")].map(x => x.value) }; rafraichir("Informations enregistrées"); },
  passe: (d, f) => { if (d.ancien !== D.passe) return $(".erreur", f).textContent = "Le mot de passe actuel est incorrect."; D.passe = d.neuf; rafraichir("Mot de passe changé"); }
};
document.addEventListener("submit", e => { const f = e.target; if (!f.dataset.f) return; e.preventDefault(); ENVOIS[f.dataset.f](Object.fromEntries(new FormData(f)), f); });
document.addEventListener("input", e => { const k = e.target.dataset.filtre; if (k) { filtre[k] = e.target.value; $("#resultat").innerHTML = resultatVentes(); } });
document.addEventListener("change", async e => {
  const c = e.target, f = c.files && c.files[0]; if (!f) return;
  if (c.name === "fichier") $("#nomfichier").textContent = f.name;
  if (c.name === "image") try { imageChoisie = await lireImage(f); $("#apercu").innerHTML = `<img src="${imageChoisie}" alt="">`; } catch (x) { dire("Cette image ne peut pas être lue. Essayez un fichier JPG ou PNG."); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") document.body.classList.remove("menu-ouvert"); });
addEventListener("hashchange", afficher);

charger();
if (!location.hash.startsWith("#admin")) D.visites[D.visites.length - 1]++; // la visite en cours compte
garder();
afficher();
