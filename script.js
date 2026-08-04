// ===========================================
// Menu mobile : ouvrir / fermer la navigation
// ===========================================
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// ===========================================
// Navigation "une seule section visible" :
// au clic sur un lien du menu, on cache toutes
// les sections sauf celle demandée.
// ===========================================
const pageSections = document.querySelectorAll(".page-section");
const navLinks = mainNav.querySelectorAll("a");

function showSection(id) {
  pageSections.forEach((section) => {
    section.classList.toggle("active-section", section.id === id);
  });
  navLinks.forEach((link) => {
    const linkId = link.getAttribute("href").replace("#", "");
    link.classList.toggle("active-link", linkId === id);
  });
  // Remonte en haut de la page à chaque changement de section
  window.scrollTo({ top: 0, behavior: "instant" });
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const targetId = link.getAttribute("href").replace("#", "");

    showSection(targetId);
    history.pushState(null, "", `#${targetId}`);

    // Ferme le menu automatiquement après avoir cliqué sur un lien (mobile)
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Le lien "En savoir plus" du hero mène aussi à la section À propos
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  if (link.closest(".main-nav")) return; // déjà géré ci-dessus
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href").replace("#", "");
    if (!document.getElementById(targetId)?.classList.contains("page-section"))
      return;
    event.preventDefault();
    showSection(targetId);
    history.pushState(null, "", `#${targetId}`);
  });
});

// Gère le retour arrière du navigateur (boutons précédent/suivant)
window.addEventListener("popstate", () => {
  const id = window.location.hash.replace("#", "") || "top";
  showSection(id);
});

// Affiche la bonne section au chargement de la page
// (utile si quelqu'un ouvre un lien du type site.com/#services)
const initialId = window.location.hash.replace("#", "") || "top";
showSection(initialId);

// ===========================================
// Formulaire de contact : ouvre Gmail avec le
// message déjà rempli (destinataire, sujet, corps)
// ===========================================
const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");

// L'adresse qui recevra les messages du formulaire.
const EMAIL_DESTINATAIRE = "yeolevi18@gmail.com";

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nom = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const sujet = `Message depuis le portfolio de ${nom}`;
  const corps = `Nom : ${nom}\nEmail : ${email}\n\nMessage :\n${message}`;

  // Lien de composition Gmail (ouvre Gmail dans le navigateur avec les
  // champs déjà remplis). Fonctionne pour toute personne connectée à un
  // compte Google dans son navigateur.
  const lienGmail =
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${encodeURIComponent(EMAIL_DESTINATAIRE)}` +
    `&su=${encodeURIComponent(sujet)}` +
    `&body=${encodeURIComponent(corps)}`;

  // Ouvre Gmail dans un nouvel onglet, pour ne pas faire quitter le
  // portfolio à la personne qui vient d'écrire son message.
  window.open(lienGmail, "_blank");

  formSuccess.hidden = false;
  contactForm.reset();
});