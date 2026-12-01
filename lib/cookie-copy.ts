import type { SiteLanguage } from "./site-language.ts";

type CookieCopy = {
  title: string;
  description: string;
  analytics: string;
  marketing: string;
  accept: string;
  reject: string;
  save: string;
  settings: string;
  privacy: string;
  cookies: string;
  error: string;
  language: string;
};
export const cookieCopy: Record<SiteLanguage, CookieCopy> = {
  en: {
    title: "Your cookie choices",
    description:
      "Optional analytics helps us understand public-page visits. Marketing cookies let Meta measure our ads and actions such as app downloads. Both stay off until you choose; the site works if you refuse. Change your choices any time in Cookie settings.",
    analytics: "Analytics (Google Analytics)",
    marketing: "Marketing (Meta Pixel)",
    accept: "Accept all",
    reject: "Reject all",
    save: "Save choices",
    settings: "Cookie settings",
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
    error:
      "Your choice could not be saved. Optional tracking stays off on this page. Please allow site storage to save your preference.",
    language: "Language",
  },
  ro: {
    title: "Preferințele tale pentru cookie-uri",
    description:
      "Analiza opțională ne ajută să înțelegem vizitele pe paginile publice. Cookie-urile de marketing permit Meta să măsoare reclamele și acțiuni precum descărcarea aplicației. Ambele rămân dezactivate până alegi; site-ul funcționează și dacă refuzi. Poți modifica alegerea oricând din Setări cookie.",
    analytics: "Analiză (Google Analytics)",
    marketing: "Marketing (Meta Pixel)",
    accept: "Acceptă toate",
    reject: "Refuză toate",
    save: "Salvează alegerile",
    settings: "Setări cookie",
    privacy: "Politica de confidențialitate",
    cookies: "Politica de cookie-uri",
    error:
      "Alegerea nu a putut fi salvată. Urmărirea opțională rămâne oprită pe această pagină. Permite stocarea locală pentru a salva preferința.",
    language: "Limbă",
  },
  it: {
    title: "Le tue scelte sui cookie",
    description:
      "L'analisi facoltativa ci aiuta a capire le visite alle pagine pubbliche. I cookie di marketing consentono a Meta di misurare gli annunci e azioni come il download dell'app. Entrambi restano disattivati finché non scegli; il sito funziona anche se rifiuti. Puoi cambiare scelta nelle Impostazioni cookie.",
    analytics: "Analisi (Google Analytics)",
    marketing: "Marketing (Meta Pixel)",
    accept: "Accetta tutti",
    reject: "Rifiuta tutti",
    save: "Salva le scelte",
    settings: "Impostazioni cookie",
    privacy: "Informativa sulla privacy",
    cookies: "Informativa sui cookie",
    error:
      "Non è stato possibile salvare la scelta. Il tracciamento facoltativo resta disattivato su questa pagina. Consenti l'archiviazione locale per salvare la preferenza.",
    language: "Lingua",
  },
  de: {
    title: "Deine Cookie-Einstellungen",
    description:
      "Optionale Analysen helfen uns, Besuche öffentlicher Seiten zu verstehen. Marketing-Cookies erlauben Meta, unsere Werbung und Aktionen wie App-Downloads zu messen. Beides bleibt bis zu deiner Entscheidung deaktiviert; die Website funktioniert auch bei Ablehnung. Du kannst deine Wahl jederzeit in den Cookie-Einstellungen ändern.",
    analytics: "Analyse (Google Analytics)",
    marketing: "Marketing (Meta Pixel)",
    accept: "Alle akzeptieren",
    reject: "Alle ablehnen",
    save: "Auswahl speichern",
    settings: "Cookie-Einstellungen",
    privacy: "Datenschutzerklärung",
    cookies: "Cookie-Richtlinie",
    error:
      "Deine Auswahl konnte nicht gespeichert werden. Optionales Tracking bleibt auf dieser Seite deaktiviert. Erlaube lokalen Speicher, um deine Einstellung zu speichern.",
    language: "Sprache",
  },
  fr: {
    title: "Vos choix concernant les cookies",
    description:
      "Les analyses facultatives nous aident à comprendre les visites des pages publiques. Les cookies marketing permettent à Meta de mesurer nos publicités et des actions comme les téléchargements de l'application. Les deux restent désactivés tant que vous n'avez pas choisi ; le site fonctionne aussi en cas de refus. Modifiez vos choix dans Paramètres des cookies.",
    analytics: "Analyse (Google Analytics)",
    marketing: "Marketing (Meta Pixel)",
    accept: "Tout accepter",
    reject: "Tout refuser",
    save: "Enregistrer les choix",
    settings: "Paramètres des cookies",
    privacy: "Politique de confidentialité",
    cookies: "Politique relative aux cookies",
    error:
      "Votre choix n'a pas pu être enregistré. Le suivi facultatif reste désactivé sur cette page. Autorisez le stockage local pour enregistrer votre préférence.",
    language: "Langue",
  },
  es: {
    title: "Tus preferencias de cookies",
    description:
      "El análisis opcional nos ayuda a entender las visitas a páginas públicas. Las cookies de marketing permiten a Meta medir nuestros anuncios y acciones como las descargas de la aplicación. Ambos permanecen desactivados hasta que elijas; el sitio funciona también si los rechazas. Puedes cambiar tu elección en Configuración de cookies.",
    analytics: "Análisis (Google Analytics)",
    marketing: "Marketing (Meta Pixel)",
    accept: "Aceptar todas",
    reject: "Rechazar todas",
    save: "Guardar selección",
    settings: "Configuración de cookies",
    privacy: "Política de privacidad",
    cookies: "Política de cookies",
    error:
      "No se pudo guardar tu elección. El seguimiento opcional permanece desactivado en esta página. Permite el almacenamiento local para guardar tu preferencia.",
    language: "Idioma",
  },
};
