/*
 * Affichage du contenu defini dans content.js.
 * Ce fichier n'a normalement pas besoin d'etre modifie.
 */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;

  /* ---------- Outils ---------- */
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }
  function liste(items, classe) {
    return items && items.length
      ? "<ul" + (classe ? ' class="' + classe + '"' : "") + ">" + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>"
      : "";
  }
  function etiquettes(items) {
    return '<ul class="etiquettes">' + items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  }
  var STATUT = { "termine": "Terminé", "en-cours": "En cours", "a-venir": "À venir" };
  function badge(statut) { return '<span class="statut ' + esc(statut) + '">' + (STATUT[statut] || "") + "</span>"; }
  document.documentElement.classList.add("js");
  /* Indique si la transition entre pages a bien eu lieu (diagnostic : <html data-transition="oui">) */
  window.addEventListener("pagereveal", function (e) { document.documentElement.dataset.transition = e.viewTransition ? "oui" : "non"; });
  function vtNom(prefixe, id) { return prefixe + "-" + String(id).replace(/[^a-z0-9-]/gi, ""); }

  /* Fondu de secours pour les navigateurs sans transitions entre pages (Firefox) */
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("CSSViewTransitionRule" in window) && !reduit) {
    document.documentElement.classList.add("fondu-secours");
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      var url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/(projet|index)\.html$|\/$/.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.search === location.search) return;   /* simple ancre sur la meme page */
      e.preventDefault();
      document.documentElement.classList.add("sortie");
      setTimeout(function () { location.href = a.href; }, 200);
    });
    window.addEventListener("pageshow", function () { document.documentElement.classList.remove("sortie"); });
  }
  /* Pictogrammes simples des categories de competences (traits fins, couleur d'accent) */
  function picto(chemin) { return '<svg class="picto" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' + chemin + "</svg>"; }
  var ICONES = {
    "Sécurité offensive": picto('<circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="4"/><path d="M16 2v6M16 24v6M2 16h6M24 16h6"/>'),
    "Sécurité défensive": picto('<path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z"/><path d="M11 16l4 4 6-8"/>'),
    "Réseaux": picto('<rect x="12" y="3" width="8" height="7"/><rect x="3" y="22" width="8" height="7"/><rect x="21" y="22" width="8" height="7"/><path d="M16 10v6M7 22v-6h18v6"/>'),
    "Systèmes": picto('<rect x="4" y="5" width="24" height="16"/><path d="M12 27h8M16 21v6M9 11l3 3-3 3M15 17h6"/>'),
    "Développement": picto('<path d="M11 9l-7 7 7 7M21 9l7 7-7 7M18 6l-4 20"/>')
  };
  var ICONE_TELECHARGER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>';

  /* ---------- Menu mobile ---------- */
  var bouton = document.querySelector(".bouton-menu");
  var nav = $("nav");
  if (bouton && nav) {
    bouton.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", ouvert ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("ouvert"); bouton.setAttribute("aria-expanded", "false"); }
    });
  }
  if ($("annee")) $("annee").textContent = new Date().getFullYear();

  /* =========================================================
     PAGE D'ACCUEIL
     ========================================================= */
  if ($("accueil")) {
    var P = S.profil, L = S.liens;
    document.querySelectorAll("[data-champ]").forEach(function (el) { el.textContent = P[el.dataset.champ] || ""; });

    $("dispo").innerHTML = (S.disponibilite || []).map(function (d) {
      return '<li class="' + esc(d.etat) + '"><span class="point" aria-hidden="true"></span>' + esc(d.texte) + "</li>";
    }).join("");

    var b = ['<a class="bouton principal" href="#projets">Découvrir mes projets</a>', '<a class="bouton" href="#cv">Télécharger mon CV</a>'];
    $("boutons-accueil").innerHTML = b.join("");

    $("apropos-texte").innerHTML = S.aPropos.paragraphes.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");

    $("liste-competences").innerHTML = S.competences.map(function (c) {
      return "<div>" + (ICONES[c.categorie] || "") + "<h3>" + esc(c.categorie) + "</h3>" + etiquettes(c.items) + "</div>";
    }).join("");

    /* Cartes projets */
    $("liste-projets").innerHTML = S.projets.filter(function (p) { return !p.masque; }).map(function (p) {
      var visuel = p.image ? '<div class="carte-image"><img src="' + esc(p.image.src) + '" alt="" loading="lazy" width="800" height="500" style="view-transition-name: ' + vtNom("photo", p.id) + '"></div>' : "";
      return '<li class="carte' + (p.image ? " avec-image" : "") + '">' + visuel +
        '<div class="carte-corps"><div class="carte-haut"><span>' + esc(p.type) + ", " + esc(p.annee) + "</span>" + badge(p.statut) + "</div>" +
        '<h3><a href="projet.html?id=' + esc(p.id) + '" style="view-transition-name: ' + vtNom("titre", p.id) + '">' + esc(p.titre) + "</a></h3>" +
        "<p>" + esc(p.resume) + "</p>" +
        liste(p.pointsCles, "points") +
        etiquettes(p.technologies.slice(0, 4)) +
        '<div class="carte-pied"><span class="fleche">Découvrir le projet</span></div>' +
      "</div></li>";
    }).join("");

    /* Apparition discrete des cartes au defilement */
    var cartes = document.querySelectorAll(".carte");
    /* Au retour depuis une fiche projet, les cartes s'affichent directement pour que la transition reste fluide */
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    var retour = location.hash || (nav && nav.type === "back_forward") || /projet\.html/.test(document.referrer);
    if (retour) {
      cartes.forEach(function (c) { c.classList.add("visible"); });
    } else if ("IntersectionObserver" in window) {
      var apparition = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visible"); apparition.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -40px 0px" });
      cartes.forEach(function (c) { apparition.observe(c); });
    } else {
      cartes.forEach(function (c) { c.classList.add("visible"); });
    }

    /* Certifications */
    $("liste-certifs").innerHTML = S.certifications.map(function (c) {
      var lien = c.lien ? ' <a href="' + esc(c.lien) + '" target="_blank" rel="noopener">' + (/\.pdf$/i.test(c.lien) ? "Voir le certificat" : "Vérifier") + "</a>" : "";
      return '<li class="certif">' +
        "<div><h3>" + esc(c.nom) + "</h3><p>" + esc(c.organisme) + ". " + esc(c.description) + lien + "</p></div>" +
        '<span class="type' + (c.type === "En cours" ? " en-cours" : "") + '">' + esc(c.type) + "</span>" +
        '<span class="date">' + esc(c.date) + "</span>" +
      "</li>";
    }).join("");

    /* CV */
    $("liste-cv").innerHTML = S.cv.map(function (c) {
      return '<div class="cv-ligne"><div><h3>' + esc(c.titre) + "</h3><p>" + esc(c.texte) + "</p></div>" +
        '<div class="boutons" style="margin:0"><a class="bouton" href="' + esc(c.fichier) + '" target="_blank" rel="noopener">Consulter</a>' +
        '<a class="bouton principal" href="' + esc(c.fichier) + '" download>' + ICONE_TELECHARGER + "Télécharger</a></div></div>";
    }).join("");

    /* Contact */
    $("contact-phrase").textContent = S.contact.phrase;
    var co = [];
    if (L.email) co.push('<li><span>E-mail</span><a href="mailto:' + esc(L.email) + '">' + esc(L.email) + "</a></li>");
    if (L.linkedin) co.push('<li><span>LinkedIn</span><a href="' + esc(L.linkedin) + '" target="_blank" rel="noopener">' + esc(L.linkedin.replace(/^https?:\/\/(www\.)?/, "")) + "</a></li>");
    if (L.github) co.push('<li><span>GitHub</span><a href="' + esc(L.github) + '" target="_blank" rel="noopener">' + esc(L.github.replace(/^https?:\/\//, "")) + "</a></li>");
    $("coordonnees").innerHTML = co.join("");

    if (S.contact.formulaire) {
      $("formulaire").innerHTML =
        '<form id="form-contact" action="' + esc(S.contact.formulaire) + '" method="POST">' +
          '<label for="f-nom">Nom et entreprise</label><input id="f-nom" name="nom" autocomplete="name" required>' +
          '<label for="f-email">E-mail</label><input id="f-email" name="email" type="email" autocomplete="email" required>' +
          '<label for="f-message">Message</label><textarea id="f-message" name="message" required></textarea>' +
          '<button class="bouton principal" type="submit">Envoyer le message</button>' +
          '<p class="message-form" id="f-retour" role="status"></p>' +
        "</form>";
      $("form-contact").addEventListener("submit", function (e) {
        e.preventDefault();
        var f = e.target, retour = $("f-retour");
        fetch(f.action, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } })
          .then(function (r) { if (!r.ok) throw new Error(); f.reset(); retour.textContent = "Message envoyé. Je vous réponds par e-mail."; })
          .catch(function () { retour.textContent = "Le message n'est pas parti. Écrivez-moi directement à " + L.email + "."; });
      });
    } else if (L.email) {
      $("formulaire").innerHTML = '<a class="bouton principal" href="mailto:' + esc(L.email) + "?subject=" + encodeURIComponent("Stage ou alternance") + '">Me contacter</a>';
    }

    /* Lien actif dans la navigation */
    if ("IntersectionObserver" in window) {
      var liens = document.querySelectorAll(".nav a");
      var obs = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (en) {
          if (en.isIntersecting) liens.forEach(function (a) { a.setAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id ? "true" : "false"); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      document.querySelectorAll("main section[id]").forEach(function (s) { obs.observe(s); });
    }
  }

  /* =========================================================
     FICHE PROJET (projet.html?id=...)
     ========================================================= */
  if ($("fiche")) {
    var id = new URLSearchParams(location.search).get("id");
    var p = S.projets.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      $("fiche").innerHTML = '<div class="conteneur"><a class="retour" href="index.html#projets">Retour aux projets</a><div><h1>Projet introuvable</h1><p>Ce lien ne correspond à aucun projet. Revenez à la liste pour choisir un projet.</p></div></div>';
      return;
    }
    document.title = p.titre + " | Emmanuel Tailly";
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", p.resume);

    function bloc(titre, html) { return html ? "<section><h2>" + esc(titre) + "</h2>" + html + "</section>" : ""; }
    var infos = [["Cadre", p.cadre], ["Période", p.periode], ["Durée", p.duree]]
      .filter(function (i) { return i[1]; })
      .map(function (i) { return "<li><strong>" + esc(i[1]) + "</strong>" + esc(i[0]) + "</li>"; }).join("");
    var archi = p.architecture ? "<p>" + esc(p.architecture.texte) + "</p>" + liste(p.architecture.points) : "";
    var liensFiche = [];
    if (p.dossier) liensFiche.push('<a class="bouton principal" href="' + esc(p.dossier) + '" target="_blank" rel="noopener">' + ICONE_TELECHARGER + "Dossier technique (PDF)</a>");
    (p.documents || []).forEach(function (d, i) {
      liensFiche.push('<a class="bouton' + (i === 0 && !p.dossier ? " principal" : "") + '" href="' + esc(d.fichier) + '" target="_blank" rel="noopener">' + ICONE_TELECHARGER + esc(d.titre) + "</a>");
    });
    if (p.github) liensFiche.push('<a class="bouton" href="' + esc(p.github) + '" target="_blank" rel="noopener">Dépôt GitHub</a>');

    $("fiche").innerHTML =
      '<div class="conteneur">' +
        '<a class="retour" href="index.html#projets">Retour aux projets</a>' +
        '<article>' +
          '<div class="carte-haut"><span>' + esc(p.type) + ", " + esc(p.annee) + "</span>" + badge(p.statut) + "</div>" +
          '<h1 style="view-transition-name: ' + vtNom("titre", p.id) + '">' + esc(p.titre) + "</h1>" +
          '<p class="resume">' + esc(p.resume) + "</p>" +
          (p.image ? '<figure class="fiche-image"><img src="' + esc(p.image.src) + '" alt="" width="800" height="400" style="view-transition-name: ' + vtNom("photo", p.id) + '"><figcaption>Photo : <a href="' + esc(p.image.lien) + '" target="_blank" rel="noopener">' + esc(p.image.auteur) + "</a> sur " + esc(p.image.site) + "</figcaption></figure>" : "") +
          '<ul class="fiche-infos">' + infos + "</ul>" +
          (liensFiche.length ? '<div class="boutons" style="margin:0">' + liensFiche.join("") + "</div>" : "") +
          bloc("Contexte et objectifs", "<p>" + esc(p.contexte) + "</p>" + liste(p.objectifs)) +
          bloc("Outils", etiquettes(p.technologies)) +
          bloc("Ce que j'ai réalisé", liste(p.missions)) +
          bloc(p.id === "root-me-pro" ? "Challenges" : "Fonctionnement", archi) +
          bloc("Difficultés rencontrées", liste(p.difficultes)) +
          bloc("Résultats obtenus", liste(p.resultats)) +
          bloc("Compétences acquises", liste(p.competencesAcquises)) +
          (p.note ? '<p class="note">' + esc(p.note) + "</p>" : "") +
        "</article>" +
      "</div>";
  }
})();
