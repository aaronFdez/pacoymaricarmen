const DICT = {
  es: {
    brand: "Paco y Mari Carmen",
    nav_home: "Inicio",
    nav_images: "Imágenes",
    nav_videos: "Vídeos",
    nav_special: "Especial",
    nav_books: "Libros",
    nav_contact: "Contacto",
    hero_title: "Los reyes de la casa",
    hero_sub: "Web oficial de Paco y Mari Carmen, enlazada desde nuestro libro infantil para colorear en Amazon KDP.",
    slot_hero: "[HUECO FOTO PRINCIPAL: Paco y Mari Carmen]",
    cta_books: "Ver libros en Amazon KDP",
    cta_contact: "Escribir un mensaje",
    card_paco: "Paco",
    card_paco_desc: "[HUECO TEXTO/FOTO: chihuahua negro tipo ciervo]",
    card_mc: "Mari Carmen",
    card_mc_desc: "[HUECO TEXTO/FOTO: chihuahua blanca tipo manzana]",
    contact_title: "Contacto",
    contact_sub: "Escríbenos para consultas sobre el libro o saludos para los reyes.",
    contact_email_label: "Correo oficial:",
    contact_email_slot: "[PENDIENTE: correo-de-paco-y-mari-carmen@gmail.com]",
    form_name: "Tu nombre",
    form_msg: "Mensaje",
    form_send: "Abrir correo",
    footer: "Paco y Mari Carmen · pacoymaricarmen.com"
  },
  en: {
    brand: "Paco & Mari Carmen",
    nav_home: "Home",
    nav_images: "Images",
    nav_videos: "Videos",
    nav_special: "Special",
    nav_books: "Books",
    nav_contact: "Contact",
    hero_title: "The rulers of the house",
    hero_sub: "Official site of Paco and Mari Carmen, linked from our Amazon KDP children's coloring book.",
    slot_hero: "[MAIN PHOTO SLOT: Paco & Mari Carmen]",
    cta_books: "See books on Amazon KDP",
    cta_contact: "Send a message",
    card_paco: "Paco",
    card_paco_desc: "[TEXT/PHOTO SLOT: black deer-head chihuahua]",
    card_mc: "Mari Carmen",
    card_mc_desc: "[TEXT/PHOTO SLOT: white apple-head chihuahua]",
    contact_title: "Contact",
    contact_sub: "Write to us with questions about the book or notes for the royals.",
    contact_email_label: "Official email:",
    contact_email_slot: "[PENDING: paco-and-maricarmen-email@gmail.com]",
    form_name: "Your name",
    form_msg: "Message",
    form_send: "Open email",
    footer: "Paco & Mari Carmen · pacoymaricarmen.com"
  }
};

function applyLang(lang) {
  const chosen = DICT[lang] ? lang : "es";
  localStorage.setItem("pmc_lang", chosen);
  document.documentElement.lang = chosen;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (DICT[chosen][key]) el.textContent = DICT[chosen][key];
  });
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === chosen);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("pmc_lang") || "es";
  applyLang(saved);
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
});
