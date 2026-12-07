/* ==========================================================================
   PORTFOLIO CÉLIAN SUCHON — SCRIPT PRINCIPAL
   Fonctionnalités :
   1. Menu mobile responsive & surbrillance active de la navigation
   2. Animations fluides à l'apparition des sections
   3. Filtrage interactif des projets par compétence BUT GEII
   4. Fenêtre modale détaillée pour chaque projet (données faciles à modifier)
   5. Copie rapide d'email & gestion du formulaire de contact
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Mise à jour automatique de l'année dans le pied de page
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     1. NAVIGATION MOBILE & SUIVI DE SECTION ACTIVE
  ------------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  // Ouverture / fermeture du menu mobile
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Fermer le menu mobile après un clic sur un lien
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Ombre légère sur la barre de navigation au défilement
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mise à jour de l'onglet actif selon la section visible à l'écran
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  /* ------------------------------------------------------------------------
     2. ANIMATIONS DISCRÈTES AU DÉFILEMENT (REVEAL)
  ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     3. FILTRAGE PAR COMPÉTENCE (ONGLET MES PROJETS)
  ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const competenceBlocks = document.querySelectorAll(".competence-block");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Mise à jour visuelle du bouton actif
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedFilter = btn.getAttribute("data-filter");

      competenceBlocks.forEach((block) => {
        const blockCategory = block.getAttribute("data-category");
        if (selectedFilter === "all" || selectedFilter === blockCategory) {
          block.classList.remove("hidden");
        } else {
          block.classList.add("hidden");
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. BASE DE DONNÉES DES PROJETS & MODALE DÉTAILLÉE
     Vous pouvez modifier ou compléter facilement les textes ci-dessous.
  ------------------------------------------------------------------------ */
  const projectsData = {
    "capteur-temperature": {
      competence: "Compétence A — Concevoir",
      ac: "AC11.01 / AC11.02 / AC11.03",
      period: "SAÉ • Avril 2026 – Mai 2026",
      title: "Capteur de température",
      context:
        "Situation d’Apprentissage et d’Évaluation (SAÉ) réalisée en première année de BUT GEII visant à concevoir une chaîne complète d’acquisition et d’affichage de température.",
      problem:
        "Acquérir une grandeur physique analogique (la température), la convertir numériquement via un microcontrôleur et restituer visuellement l’information sur une carte électronique dédiée. [À REMPLIR : Préciser la plage de température ou le cahier des charges exact si souhaité]",
      approach:
        "Conception d’une carte électronique articulée autour d’un capteur analogique LM335, programmation d’un microcontrôleur STM32 en langage C pour l’acquisition analogique-numérique (ADC), pilotage d’un affichage par LED et routage du circuit imprimé (PCB).",
      tools: "Capteur LM335, microcontrôleur STM32, langage C, STM32CubeIDE, KiCad (schéma & PCB), appareils de mesure (multimètre, oscilloscope).",
      skills:
        "Conception électronique analogique et numérique (AC11.01, AC11.02, AC11.03), programmation embarquée en C sur STM32, routage PCB et validation expérimentale.",
      result:
        "Carte électronique conçue sous KiCad avec acquisition analogique fonctionnelle et affichage de la température sur LED. [À REMPLIR : Ajouter une photo du PCB ou une mesure de précision]"
    },

    "robot-suiveur": {
      competence: "Compétence A — Concevoir",
      ac: "AC11.01 / AC11.02 / AC11.03",
      period: "SAÉ • Janvier 2026 – Mars 2026",
      title: "Robot suiveur de ligne analogique / numérique",
      context:
        "SAÉ de première année de BUT GEII portant sur l’étude et la réalisation d’un robot autonome capable de détecter et suivre un tracé au sol.",
      problem:
        "Détecter les variations de contraste au sol en temps réel et commander les actionneurs du robot avec précision, d’abord en logique analogique pure puis via une architecture numérique.",
      approach:
        "Réalisation d’une étude fonctionnelle complète suivie d’une première version analogique intégrant des capteurs infrarouges, des amplificateurs opérationnels (AOP) et un étage de puissance. Conception du PCB associé, puis développement d’une seconde version numérique pilotée par microcontrôleur STM32.",
      tools: "Capteurs infrarouges, amplificateurs opérationnels (AOP), étage de puissance, STM32, KiCad, oscilloscope et multimètre.",
      skills:
        "Analyse fonctionnelle, mise en œuvre de chaînes analogiques et de puissance, transition vers une commande numérique sur microcontrôleur (AC11.01, AC11.02, AC11.03).",
      result:
        "Double implémentation réussie (architecture analogique puis évolution numérique sur STM32) avec réalisation du circuit imprimé. [À REMPLIR : Photo ou vidéo de démonstration]"
    },

    "voiture-telecommandee": {
      competence: "Compétence A — Concevoir",
      ac: "À REMPLIR (ex. AC21.01 / AC21.02)",
      period: "Projet tutoré • Septembre 2026 – En cours",
      title: "Voiture télécommandée",
      context:
        "Projet tutoré mené en deuxième année de BUT GEII (parcours Électronique et Systèmes Embarqués) autour d’un système mobile piloté à distance.",
      problem:
        "Assurer une communication sans fil fiable entre une télécommande et le véhicule tout en structurant l’ensemble de l’architecture électronique embarquée.",
      approach:
        "Étude fonctionnelle et conception de l’architecture électronique du système, développement d’une commande radio basée sur des modules HC-12 interfacés avec un microcontrôleur STM32, et réalisation des schémas électroniques et PCB sous KiCad.",
      tools: "Microcontrôleur STM32, modules radio HC-12, KiCad, STM32CubeIDE, langage C.",
      skills:
        "Architecture de systèmes embarqués, communication sans fil UART/radio, conception de cartes électroniques multicouches/PCB et gestion de projet technique.",
      result:
        "Projet en cours de réalisation : schémas et PCB conçus sous KiCad, développement de la liaison radio STM32 / HC-12. [À REMPLIR : Avancement actuel et tests]"
    },

    "tracker-lumiere": {
      competence: "Compétence A — Concevoir",
      ac: "AC11.02 / AC11.03",
      period: "Projet GEII • Date : À REMPLIR",
      title: "Tracker de lumière",
      context:
        "Projet réalisé dans le cadre du BUT GEII en lien avec les apprentissages critiques AC11.02 et AC11.03. [À REMPLIR : Préciser le contexte de la SAÉ ou du TP]",
      problem:
        "[À REMPLIR : Décrire la problématique d'orientation vers une source lumineuse et les contraintes du système]",
      approach:
        "[À REMPLIR : Détailler les capteurs utilisés (photorésistances/photodiodes), le traitement du signal et la commande]",
      tools: "[À REMPLIR : Logiciels de simulation/CAO, composants et instruments utilisés]",
      skills:
        "Mise en œuvre des compétences de conception du BUT GEII : élaboration d’une solution technique répondant au besoin (AC11.02) et réalisation matérielle (AC11.03).",
      result:
        "[À REMPLIR : Indiquer le comportement observé et les résultats obtenus lors des essais]"
    },

    "cablage-domestique": {
      competence: "Compétence A — Concevoir",
      ac: "AC11.02",
      period: "Projet GEII • Date : À REMPLIR",
      title: "Câblage domestique",
      context:
        "Travaux pratiques / projet de BUT GEII axé sur les installations électriques basse tension (AC11.02). [À REMPLIR : Préciser le cadre exact]",
      problem:
        "[À REMPLIR : Décrire le schéma d'installation à réaliser, les protections et commandes demandées]",
      approach:
        "[À REMPLIR : Expliquer la lecture de schémas unifilaires/multifilaires, le choix de l'appareillage et le câblage sur platine]",
      tools: "[À REMPLIR : Appareillage modulaire, outillage d'électricien, appareils de contrôle]",
      skills:
        "Application des normes et règles de câblage d’une installation électrique domestique (AC11.02), rigueur et respect de la sécurité électrique.",
      result:
        "[À REMPLIR : Validation de la mise sous tension et du bon fonctionnement des circuits]"
    },

    "de-electronique": {
      competence: "Compétence B — Vérifier",
      ac: "AC12.01 / AC12.02 / AC12.03",
      period: "Projet GEII • Date : À REMPLIR",
      title: "Dé électronique",
      context:
        "Projet de BUT GEII mobilisant la compétence Vérifier (AC12.01, AC12.02, AC12.03). [À REMPLIR : Préciser le contexte exact]",
      problem:
        "[À REMPLIR : Décrire les points à contrôler et vérifier sur le fonctionnement du dé électronique]",
      approach:
        "[À REMPLIR : Présenter le protocole de test, les relevés de signaux et les vérifications effectuées]",
      tools: "[À REMPLIR : Oscilloscope, multimètre, générateur de fonctions, logiciels utilisés]",
      skills:
        "Définition et exécution d’une procédure de test (AC12.01, AC12.02), analyse des mesures et validation de la conformité du système (AC12.03).",
      result:
        "[À REMPLIR : Synthèse des mesures obtenues et validation du bon fonctionnement]"
    },

    "malaxeur": {
      competence: "Compétence B — Vérifier",
      ac: "AC12.02 / AC12.03",
      period: "Projet GEII • Date : À REMPLIR",
      title: "Malaxeur",
      context:
        "Étude et vérification d’un système industriel de malaxage dans le cadre du BUT GEII (AC12.02, AC12.03). [À REMPLIR : Préciser le contexte]",
      problem:
        "[À REMPLIR : Indiquer les grandeurs ou séquences de fonctionnement à vérifier sur le malaxeur]",
      approach:
        "[À REMPLIR : Expliquer la méthodologie d'essais, les points de mesure et le contrôle du cycle]",
      tools: "[À REMPLIR : Automates / Control Expert, appareils de mesure, banc d'essai]",
      skills:
        "Réalisation de tests et mesures sur un équipement électrotechnique/automatisé (AC12.02) et diagnostic de conformité (AC12.03).",
      result:
        "[À REMPLIR : Résultats des essais de fonctionnement et conclusions]"
    },

    "testeur-batterie": {
      competence: "Compétence B — Vérifier",
      ac: "À REMPLIR (ex. AC12.01 / AC12.02)",
      period: "Projet GEII • Date : À REMPLIR",
      title: "Testeur de batterie",
      context:
        "Projet de vérification électrique portant sur le contrôle de batteries. [À REMPLIR : Préciser le cadre du projet]",
      problem:
        "[À REMPLIR : Décrire le besoin de mesure de tension, courant ou capacité de décharge]",
      approach:
        "[À REMPLIR : Détailler le principe de mesure mis en œuvre et la procédure de test]",
      tools: "[À REMPLIR : Multimètre, charge électronique, composants ou logiciels utilisés]",
      skills:
        "Mesure électrique de précision, interprétation des caractéristiques d’un accumulateur et validation expérimentale.",
      result:
        "[À REMPLIR : Préciser les résultats obtenus sur les batteries testées]"
    }
  };

  // Gestion de l'ouverture et de la fermeture de la fenêtre modale
  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");
  const projectCards = document.querySelectorAll(".project-card");

  function openProjectModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    modalBody.innerHTML = `
      <div class="modal-badge-row">
        <span class="section-eyebrow" style="margin-bottom:0;">${project.competence}</span>
        <span class="ac-badge">${project.ac}</span>
        <span class="project-type">${project.period}</span>
      </div>
      <h2 id="modal-title">${project.title}</h2>

      <div class="modal-section">
        <h3>1. Contexte et objectif</h3>
        <p>${project.context}</p>
      </div>

      <div class="modal-section">
        <h3>2. Problème à résoudre</h3>
        <p>${project.problem}</p>
      </div>

      <div class="modal-section">
        <h3>3. Démarche et solutions envisagées</h3>
        <p>${project.approach}</p>
      </div>

      <div class="modal-section">
        <h3>4. Outils et logiciels utilisés</h3>
        <p>${project.tools}</p>
      </div>

      <div class="modal-section">
        <h3>5. Compétences développées</h3>
        <p>${project.skills}</p>
      </div>

      <div class="modal-section">
        <h3>6. Résultat obtenu</h3>
        <p>${project.result}</p>
      </div>
    `;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  projectCards.forEach((card) => {
    const triggerOpen = () => {
      const id = card.getAttribute("data-project");
      openProjectModal(id);
    };

    card.addEventListener("click", triggerOpen);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpen();
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     5. BOUTON DE COPIE D'EMAIL & FORMULAIRE DE CONTACT
  ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-email-btn");
  const emailText = document.getElementById("email-text");

  if (copyBtn && emailText) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailText.textContent.trim());
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "Adresse copiée ✓";
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2200);
      } catch (err) {
        copyBtn.textContent = "Copie impossible";
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const subject = document.getElementById("message-subject").value.trim();
      const message = document.getElementById("message-body").value.trim();

      // Vérification des champs obligatoires
      if (!name || !email || !subject || !message) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Veuillez remplir tous les champs obligatoires avant d’envoyer votre message.";
        return;
      }

      // Solution sans serveur backend : ouverture du client mail pré-rempli
      const recipient = "celian.suchon@etu.umontpellier.fr";
      const mailtoBody = `Bonjour Célian,\n\n${message}\n\n---\nMessage envoyé depuis votre portfolio par : ${name} (${email})`;
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

      formFeedback.className = "form-feedback success";
      formFeedback.textContent = "Votre messagerie va s'ouvrir avec votre message pré-rempli. Merci pour votre prise de contact !";

      window.location.href = mailtoUrl;
      contactForm.reset();
    });
  }
});
