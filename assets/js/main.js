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
  function liste(items) {
    return items && items.length ? "<ul>" + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" : "";
  }
  var ICONE_TELECHARGER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>';
  var LIBELLE_STATUT = { "termine": "Terminé", "en-cours": "En cours" };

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
    if (P.photo) $("photo").src = P.photo;

    $("dispo").innerHTML = (S.disponibilite || []).map(function (d) {
      return '<li class="' + esc(d.etat) + '"><span class="point" aria-hidden="true"></span>' + esc(d.texte) + "</li>";
    }).join("");
    if (!(S.disponibilite || []).length) $("dispo").remove();

    var b = ['<a class="bouton principal" href="#projets">Voir mes projets</a>', '<a class="bouton" href="#cv">Télécharger mon CV</a>'];
    if (L.linkedin) b.push('<a class="bouton" href="' + esc(L.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>');
    if (L.github) b.push('<a class="bouton" href="' + esc(L.github) + '" target="_blank" rel="noopener">GitHub</a>');
    $("boutons-accueil").innerHTML = b.join("");

    /* A propos */
    $("apropos-texte").innerHTML = S.aPropos.paragraphes.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    $("interets").innerHTML = S.aPropos.interets.map(function (i) {
      return "<div><h3>" + esc(i.titre) + "</h3><p>" + esc(i.texte) + "</p></div>";
    }).join("");

    /* Competences */
    $("liste-competences").innerHTML = S.competences.map(function (c) {
      return "<div><h3>" + esc(c.categorie) + "</h3>" + liste(c.items) + "</div>";
    }).join("");

    /* Projets */
    var phare = S.projets.filter(function (p) { return p.phare; })[0];
    if (phare) {
      $("projet-phare").innerHTML =
        '<article class="phare">' +
          "<div>" +
            '<span class="cadre">' + esc(phare.cadre) + ", " + esc(phare.periode).toLowerCase() + "</span>" +
            "<h3>" + esc(phare.titre) + "</h3>" +
            "<p>" + esc(phare.resume) + "</p>" +
            liste(phare.missions.slice(0, 4)) +
            '<a class="bouton principal" href="projet.html?id=' + esc(phare.id) + '">Lire la fiche du projet</a>' +
          "</div>" +
          "<figure>" +
            '<img src="assets/img/topologie-sae401.svg" alt="Schéma de l\'agence : backbone, pare-feu Stormshield, switch Cisco, LAN et DMZ" width="560" height="470">' +
            '<figcaption><span class="cle">Contour bleu :</span> éléments que j\'ai configurés. En cyan, les mesures de sécurité appliquées.</figcaption>' +
          "</figure>" +
        "</article>";
    }
    $("liste-projets").innerHTML = S.projets.filter(function (p) { return !p.phare; }).map(function (p) {
      return '<li class="projet">' +
        '<div class="meta">' + esc(p.periode) + (p.statut === "en-cours" ? '<br><span class="statut">En cours</span>' : "") + "</div>" +
        "<div>" +
          '<h3><a href="projet.html?id=' + esc(p.id) + '">' + esc(p.titre) + "</a></h3>" +
          "<p>" + esc(p.resume) + "</p>" +
          '<ul class="etiquettes">' + p.technologies.slice(0, 6).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        "</div>" +
        '<a class="lire" href="projet.html?id=' + esc(p.id) + '" aria-label="Lire la fiche : ' + esc(p.titre) + '">Lire la fiche</a>' +
      "</li>";
    }).join("");

    if ((S.autresTravaux || []).length) {
      $("autres-travaux").innerHTML = "<h3>Autres travaux pratiques</h3><dl>" + S.autresTravaux.map(function (a) {
        return "<div><dt>" + esc(a.titre) + "</dt><dd>" + esc(a.texte) + "</dd></div>";
      }).join("") + "</dl>";
    }

    /* Certifications */
    $("liste-certifs").innerHTML = S.certifications.map(function (c) {
      var lien = c.lien ? ' <a href="' + esc(c.lien) + '" target="_blank" rel="noopener">Vérifier</a>' : "";
      var classe = c.type === "En cours" ? "type en-cours" : "type";
      return '<li class="certif">' +
        "<div><h3>" + esc(c.nom) + "</h3><p>" + esc(c.organisme) + ". " + esc(c.description) + lien + "</p></div>" +
        '<span class="' + classe + '">' + esc(c.type) + "</span>" +
        '<span class="date discret">' + esc(c.date) + "</span>" +
      "</li>";
    }).join("");

    /* CV */
    $("liste-cv").innerHTML = S.cv.map(function (c) {
      return '<div class="cv-bloc"><h3>' + esc(c.titre) + "</h3><p>" + esc(c.texte) + "</p>" +
        '<a class="bouton principal" href="' + esc(c.fichier) + '" download>' + ICONE_TELECHARGER + "Télécharger le PDF</a></div>";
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
          .then(function (r) {
            if (!r.ok) throw new Error();
            f.reset(); retour.textContent = "Message envoyé. Je vous réponds par e-mail.";
          })
          .catch(function () { retour.textContent = "Le message n'est pas parti. Écrivez-moi directement à " + L.email + "."; });
      });
    } else if (L.email) {
      $("formulaire").innerHTML = '<div class="cv-bloc"><h3>Écrire un e-mail</h3><p>Votre messagerie s\'ouvre avec mon adresse déjà remplie.</p>' +
        '<a class="bouton principal" href="mailto:' + esc(L.email) + '?subject=' + encodeURIComponent("Opportunité de stage ou d'alternance") + '">Écrire à Emmanuel</a></div>';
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
      $("fiche").innerHTML = '<div class="conteneur fiche-entete"><a class="retour" href="index.html#projets">Retour aux projets</a><h1>Projet introuvable</h1><p class="resume">Ce lien ne correspond à aucun projet. Revenez à la liste pour choisir une fiche.</p></div>';
      return;
    }
    document.title = p.titre + " | Emmanuel Tailly";
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", p.resume);

    function bloc(titre, html) { return html ? "<section><h2>" + esc(titre) + "</h2>" + html + "</section>" : ""; }
    var infos = [["Cadre", p.cadre], ["Période", p.periode], ["Durée", p.duree], ["Statut", LIBELLE_STATUT[p.statut]]]
      .filter(function (i) { return i[1]; })
      .map(function (i) { return "<li><strong>" + esc(i[1]) + "</strong>" + esc(i[0]) + "</li>"; }).join("");

    var archi = p.architecture ? "<p>" + esc(p.architecture.texte) + "</p>" + liste(p.architecture.points) : "";
    var galerie = (p.images || []).length ? '<div class="galerie">' + p.images.map(function (im) {
      return '<figure><a href="' + esc(im.src) + '" target="_blank" rel="noopener"><img src="' + esc(im.src) + '" alt="' + esc(im.legende) + '" loading="lazy"></a><figcaption>' + esc(im.legende) + "</figcaption></figure>";
    }).join("") + "</div>" : "";

    $("fiche").innerHTML =
      '<div class="conteneur fiche-entete">' +
        '<a class="retour" href="index.html#projets">Retour aux projets</a>' +
        "<h1>" + esc(p.titre) + "</h1>" +
        '<p class="resume">' + esc(p.resume) + "</p>" +
        '<ul class="fiche-infos">' + infos + "</ul>" +
      "</div>" +
      '<div class="conteneur fiche-corps">' +
        "<div>" +
          bloc("Contexte et objectifs", "<p>" + esc(p.contexte) + "</p>" + liste(p.objectifs)) +
          bloc("Problématique technique", p.problematique ? "<p>" + esc(p.problematique) + "</p>" : "") +
          bloc("Ce que j'ai réalisé", liste(p.missions)) +
          bloc(p.id === "root-me-pro" ? "Challenges" : "Architecture et fonctionnement", archi) +
          bloc("Résultats des tests", liste(p.resultats)) +
          bloc("Compétences acquises", liste(p.competencesAcquises)) +
          bloc("Captures d'écran", galerie) +
          (p.note ? '<p class="note">' + esc(p.note) + "</p>" : "") +
        "</div>" +
        '<aside class="fiche-cote">' +
          "<h2>Technologies et outils</h2>" +
          '<ul class="etiquettes">' + p.technologies.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
          (p.github ? '<p style="margin-top:1.5rem"><a class="bouton" href="' + esc(p.github) + '" target="_blank" rel="noopener">Voir le dépôt GitHub</a></p>' : "") +
        "</aside>" +
      "</div>";
  }
})();
