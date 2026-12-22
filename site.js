(function () {
  "use strict";
  // Textes qui ne sont pas du contenu de page : état d’ouverture, étiquettes, descriptions des photos
  var T = {
    fr: { choix: "Voir les choix", masquer: "Masquer les choix", langue: "Langue", ouvert: "Ouvert jusqu’à 22h", ouvre: "Fermé, ouvre à 10h", demain: "Fermé, ouvre demain à 10h", jour: "Fermé, ouvre {j} à 10h",
      aria: { nav: "Navigation principale", accueil: "La Matelote, haut de page", langue: "Langue : français. Changer de langue", appeler: "Appeler le 09 81 28 76 11", categories: "Rubriques de la carte", rapide: "Accès rapide" },
      alt: {} },
    en: { choix: "See the choices", masquer: "Hide the choices", titre: "La Matelote, seafood restaurant facing Honfleur’s old harbour", voir: "View this page in English", langue: "Language", ouvert: "Open until 10 pm", ouvre: "Closed, opens at 10 am", demain: "Closed, opens tomorrow at 10 am", jour: "Closed, opens {j} at 10 am",
      aria: { nav: "Main navigation", accueil: "La Matelote, top of page", langue: "Language: English. Change language", appeler: "Call +33 9 81 28 76 11", categories: "Menu sections", rapide: "Quick access" },
      alt: { quai: "Illustration: the Sainte-Catherine quay in Honfleur on a snowy night, with La Matelote lit up on the left", terrasse: "View over Honfleur’s old harbour and its sailing boats from a terrace table", matelote: "Fish matelote with salmon, sea bass and scallops", profiterole: "Profiterole filled with ice cream, with chocolate sauce and whipped cream", choux: "Golden choux buns on their baking tray", facade: "Terrace in front of La Matelote’s yellow shopfront", salle: "Dining room with red and white table settings" } },
    es: { choix: "Ver los platos", masquer: "Ocultar los platos", titre: "La Matelote, restaurante de pescado frente al puerto viejo de Honfleur", voir: "Ver esta página en español", langue: "Idioma", ouvert: "Abierto hasta las 22 h", ouvre: "Cerrado, abre a las 10 h", demain: "Cerrado, abre mañana a las 10 h", jour: "Cerrado, abre el {j} a las 10 h",
      aria: { nav: "Navegación principal", accueil: "La Matelote, inicio", langue: "Idioma: español. Cambiar de idioma", appeler: "Llamar al +33 9 81 28 76 11", categories: "Secciones de la carta", rapide: "Acceso rápido" },
      alt: { quai: "Ilustración: el muelle Sainte-Catherine de Honfleur en una noche de nieve, con La Matelote iluminada a la izquierda", terrasse: "Vista del puerto viejo de Honfleur y sus veleros desde una mesa de la terraza", matelote: "Matelote de pescado con salmón, lubina y vieiras", profiterole: "Profiterol relleno de helado, con chocolate y nata", choux: "Petits choux dorados en su bandeja", facade: "Terraza ante la fachada amarilla de La Matelote", salle: "Sala del restaurante con mesas en rojo y blanco" } },
    it: { choix: "Mostrare i piatti", masquer: "Nascondere i piatti", titre: "La Matelote, ristorante di pesce di fronte al porto vecchio di Honfleur", voir: "Leggete questa pagina in italiano", langue: "Lingua", ouvert: "Aperto fino alle 22", ouvre: "Chiuso, apre alle 10", demain: "Chiuso, apre domani alle 10", jour: "Chiuso, apre {j} alle 10",
      aria: { nav: "Navigazione principale", accueil: "La Matelote, inizio pagina", langue: "Lingua: italiano. Cambiare lingua", appeler: "Chiamare il +33 9 81 28 76 11", categories: "Sezioni della carta", rapide: "Accesso rapido" },
      alt: { quai: "Illustrazione: la banchina Sainte-Catherine di Honfleur in una notte di neve, con La Matelote illuminata a sinistra", terrasse: "Vista sul porto vecchio di Honfleur e le sue barche a vela da un tavolo della terrazza", matelote: "Matelote di pesce con salmone, branzino e capesante", profiterole: "Profiterole ripieno di gelato, con cioccolato e panna", choux: "Bignè dorati sulla teglia", facade: "Terrazza davanti alla facciata gialla de La Matelote", salle: "Sala del ristorante con tavoli in rosso e bianco" } },
    nl: { choix: "Bekijk de keuzes", masquer: "Verberg de keuzes", titre: "La Matelote, visrestaurant aan de oude haven van Honfleur", voir: "Bekijk deze pagina in het Nederlands", langue: "Taal", ouvert: "Open tot 22 uur", ouvre: "Gesloten, opent om 10 uur", demain: "Gesloten, opent morgen om 10 uur", jour: "Gesloten, opent {j} om 10 uur",
      aria: { nav: "Hoofdnavigatie", accueil: "La Matelote, naar boven", langue: "Taal: Nederlands. Andere taal kiezen", appeler: "Bel +33 9 81 28 76 11", categories: "Onderdelen van de kaart", rapide: "Snel naar" },
      alt: { quai: "Illustratie: de kade Sainte-Catherine in Honfleur op een besneeuwde avond, met links La Matelote verlicht", terrasse: "Uitzicht op de oude haven van Honfleur en de zeilboten vanaf een terrastafel", matelote: "Vismatelote met zalm, zeebaars en sint-jakobsschelpen", profiterole: "Profiterole gevuld met ijs, met chocoladesaus en slagroom", choux: "Goudbruine soesjes op de bakplaat", facade: "Terras voor de gele gevel van La Matelote", salle: "Eetzaal met rood-wit gedekte tafels" } },
    de: { choix: "Auswahl anzeigen", masquer: "Auswahl ausblenden", titre: "La Matelote, Fischrestaurant direkt am alten Hafen von Honfleur", voir: "Diese Seite auf Deutsch ansehen", langue: "Sprache", ouvert: "Geöffnet bis 22 Uhr", ouvre: "Geschlossen, öffnet um 10 Uhr", demain: "Geschlossen, öffnet morgen um 10 Uhr", jour: "Geschlossen, öffnet {j} um 10 Uhr",
      aria: { nav: "Hauptnavigation", accueil: "La Matelote, Seitenanfang", langue: "Sprache: Deutsch. Sprache wechseln", appeler: "+33 9 81 28 76 11 anrufen", categories: "Bereiche der Speisekarte", rapide: "Schnellzugriff" },
      alt: { quai: "Illustration: der Kai Sainte-Catherine in Honfleur in einer verschneiten Nacht, links das erleuchtete La Matelote", terrasse: "Blick von einem Terrassentisch auf den alten Hafen von Honfleur und seine Segelboote", matelote: "Fisch-Matelote mit Lachs, Wolfsbarsch und Jakobsmuscheln", profiterole: "Mit Eis gefüllte Profiterole, Schokoladensauce und Schlagsahne", choux: "Goldbraune Windbeutel auf dem Blech", facade: "Terrasse vor der gelben Fassade von La Matelote", salle: "Speisesaal mit rot-weiß gedeckten Tischen" } },
    kr: { choix: "메뉴 구성 보기", masquer: "메뉴 구성 숨기기", titre: "라 마틀로트, 옹플뢰르 옛 항구를 마주한 생선 요리 전문점", voir: "이 페이지를 한국어로 보기", langue: "언어", ouvert: "영업 중, 22시까지", ouvre: "영업 전, 10시 오픈", demain: "영업 종료, 내일 10시 오픈", jour: "영업 종료, {j} 10시 오픈",
      aria: { nav: "주요 메뉴", accueil: "라 마틀로트, 맨 위로", langue: "언어: 한국어. 언어 변경", appeler: "+33 9 81 28 76 11 전화하기", categories: "메뉴 분류", rapide: "빠른 이동" },
      alt: { quai: "일러스트: 눈 내리는 밤의 옹플뢰르 생트카트린 부두, 왼쪽에 불을 밝힌 라 마틀로트", terrasse: "테라스 자리에서 바라본 옹플뢰르 옛 항구와 요트", matelote: "연어, 농어, 가리비를 넣은 생선 마틀로트", profiterole: "아이스크림을 채우고 초콜릿과 생크림을 곁들인 프로피테롤", choux: "오븐 팬 위의 노릇한 슈", facade: "라 마틀로트의 노란 정면 앞 테라스", salle: "빨간색과 흰색으로 차려진 식당 홀" } }
  };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var langue = "fr";

  // ---- Ouvert / fermé : toujours à l'heure de Honfleur, même si le téléphone est réglé sur un autre pays ----
  var OUVRE = 10, FERME = 22, JOUR_FERME = 2; // 2 = mardi
  var FERMETURES = []; // fermetures exceptionnelles, ex. ["2026-12-25", "2027-01-01"]
  var INCERTAINS = ["2026-12-25", "2026-12-31", "2027-01-01"]; // horaires de fête non confirmés : on n’affiche ni « ouvert » ni « fermé »
  function parmi(liste, d) { return liste.indexOf(d.toISOString().slice(0, 10)) >= 0; }
  function estOuvert(d) { return d.getUTCDay() !== JOUR_FERME && !parmi(FERMETURES, d); }
  function etat(maintenant) {
    var m = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" })
      .formatToParts(maintenant).forEach(function (p) { m[p.type] = p.value; });
    var d = new Date(Date.UTC(+m.year, m.month - 1, +m.day)), h = +m.hour, n = 0;
    if (parmi(INCERTAINS, d)) return null;
    if (estOuvert(d)) {
      if (h < OUVRE) return { cle: "ouvre" };
      if (h < FERME) return { cle: "ouvert" };
    }
    do { d.setUTCDate(d.getUTCDate() + 1); n++; } while (!estOuvert(d) && n < 60);
    if (parmi(INCERTAINS, d)) return null;
    return n === 1 ? { cle: "demain" } : { cle: "jour", date: d };
  }
  function majEtat() {
    var e = etat(new Date());
    if (!e) { $$("[data-etat]").forEach(function (n) { n.hidden = true; }); return; }
    var txt = T[langue][e.cle];
    if (e.date) txt = txt.replace("{j}", new Intl.DateTimeFormat(document.documentElement.lang, { weekday: "long", timeZone: "UTC" }).format(e.date));
    $$("[data-etat]").forEach(function (n) {
      n.hidden = false;
      n.classList.toggle("est-ouvert", e.cle === "ouvert");
      n.querySelector("span").textContent = txt;
    });
  }

  function prix(n) {
    var v = n % 1 ? n.toFixed(2) : String(n);
    if (langue === "en" || langue === "kr") return "€" + v;
    v = v.replace(".", ",");
    return langue === "nl" ? "€\u00a0" + v : v + "\u00a0€";
  }

  // ---- Sur téléphone, le détail des menus est replié : nom et prix restent visibles ----
  function etiqueter(b) { b.textContent = b.getAttribute("aria-expanded") === "true" ? T[langue].masquer : T[langue].choix; }
  $$(".deplier").forEach(function (b) {
    var choix = document.getElementById(b.getAttribute("aria-controls"));
    choix.classList.add("replie");
    b.setAttribute("aria-expanded", "false");
    b.hidden = false;
    b.addEventListener("click", function () {
      b.setAttribute("aria-expanded", String(!choix.classList.toggle("replie")));
      etiqueter(b);
    });
  });

  var titreFr = document.title, suggestion = document.querySelector(".suggestion");
  function choisir(l) {
    if (!T[l]) l = "fr";
    langue = l;
    suggestion.hidden = true;
    $$("[data-en]").forEach(function (n) {
      if (n.dataset.fr === undefined) n.dataset.fr = n.innerHTML;
      n.innerHTML = n.dataset[l];
    });
    document.documentElement.lang = l === "kr" ? "ko" : l;
    $$("[data-p]").forEach(function (n) { n.textContent = prix(+n.dataset.p); });
    $$(".tel").forEach(function (n) { n.textContent = l === "fr" ? "09 81 28 76 11" : "+33 9 81 28 76 11"; });
    $$("[data-aria]").forEach(function (n) { n.setAttribute("aria-label", T[l].aria[n.dataset.aria]); });
    $$("[data-alt]").forEach(function (n) {
      if (n.dataset.altFr === undefined) n.dataset.altFr = n.alt;
      n.alt = T[l].alt[n.dataset.alt] || n.dataset.altFr;
    });
    $$(".btn-langue .drapeau").forEach(function (n) { n.className = "drapeau d-" + l; });
    $$(".btn-langue b").forEach(function (n) { n.textContent = l === "kr" ? "KO" : l.toUpperCase(); });
    document.title = T[l].titre || titreFr;
    $$(".deplier").forEach(etiqueter);
    $$(".nom-langue").forEach(function (n) { n.textContent = T[l].langue; });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    majEtat();
  }
  function retenir(l) { try { localStorage.setItem("langue", l); } catch (e) {} }

  var panneau = document.getElementById("langues");
  panneau.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (!b) return;
    choisir(b.dataset.lang);
    retenir(b.dataset.lang);
    fermer();
  });
  // Le panneau s’ouvre juste sous l’en-tête, que le bandeau soit encore visible ou non
  $$("[popovertarget]").forEach(function (b) {
    b.addEventListener("click", function () {
      var bas = Math.round(document.querySelector(".entete").getBoundingClientRect().bottom);
      panneau.style.setProperty("--haut", Math.max(0, bas) + 4 + "px");
    });
  });
  // Safari avant la version 17 (iPhone 8 et X) ne connaît pas « popover » : on ouvre et on ferme à la main
  var natif = "popover" in HTMLElement.prototype, appelant = null;
  function fermer() {
    if (natif) { panneau.hidePopover(); return; }
    panneau.classList.remove("ouvert");
    if (appelant) appelant.focus();
    appelant = null;
  }
  if (!natif) {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[popovertarget]");
      if (b && !appelant) {
        appelant = b;
        panneau.classList.add("ouvert");
        panneau.querySelector("[aria-pressed=true]").focus();
      } else if (appelant && (b || !panneau.contains(e.target))) fermer();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && appelant) fermer(); });
  }

  var demande = new URLSearchParams(location.search).get("lang"), garde = null;
  try { garde = localStorage.getItem("langue"); } catch (e) {}
  if (demande === "ko") demande = "kr";
  choisir(demande || garde || "fr");

  // Visiteur étranger qui arrive pour la première fois : on lui propose sa langue, sans changer la page d'office
  if (!demande && !garde) {
    var sienne = (navigator.language || "fr").slice(0, 2).toLowerCase();
    if (sienne === "ko") sienne = "kr";
    if (sienne !== "fr") {
      if (!T[sienne]) sienne = "en";
      suggestion.innerHTML = '<i class="drapeau d-' + sienne + '"></i>' + T[sienne].voir;
      suggestion.lang = sienne === "kr" ? "ko" : sienne;
      suggestion.hidden = false;
      suggestion.addEventListener("click", function () {
        choisir(sienne);
        retenir(sienne);
        document.querySelector(".entete .btn-langue").focus();
      });
    }
  }
  setInterval(majEtat, 60000);

  // ---- Rubrique en cours dans la carte ----
  var liens = $$(".onglets a"), rail = document.querySelector(".onglets ul");
  var cats = liens.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var actif = -1, attente = false;
  function suivre() {
    attente = false;
    var seuil = innerHeight * 0.3, k = 0;
    cats.forEach(function (c, i) { if (c.getBoundingClientRect().top <= seuil) k = i; });
    if (k === actif) return;
    actif = k;
    liens.forEach(function (a, i) { if (i === k) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    if (rail.scrollWidth > rail.clientWidth) {
      var a = liens[k];
      rail.scrollTo({ left: a.offsetLeft - (rail.clientWidth - a.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }
  addEventListener("scroll", function () { if (!attente) { attente = true; requestAnimationFrame(suivre); } }, { passive: true });
  addEventListener("resize", suivre);
  suivre();
})();
