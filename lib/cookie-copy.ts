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
  customize: string;
  metaConsent: string;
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
    customize: "Customize choices",
    metaConsent: "By selecting Accept all, you also consent to Meta Pixel marketing cookies for advertising measurement. You can refuse or change your choices at any time.",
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
    customize: "Personalizează alegerile",
    metaConsent: "Prin Acceptă toate îți dai acordul și pentru cookie-urile de marketing Meta Pixel, folosite la măsurarea reclamelor. Poți refuza sau modifica oricând alegerile.",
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
    customize: "Personalizza le scelte",
    metaConsent: "Selezionando Accetta tutti acconsenti anche ai cookie di marketing Meta Pixel per misurare gli annunci. Puoi rifiutare o modificare le scelte in qualsiasi momento.",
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
    customize: "Auswahl anpassen",
    metaConsent: "Mit Alle akzeptieren stimmst du auch Marketing-Cookies von Meta Pixel zur Werbemessung zu. Du kannst jederzeit ablehnen oder deine Auswahl ändern.",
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
    customize: "Personnaliser les choix",
    metaConsent: "En sélectionnant Tout accepter, vous consentez aussi aux cookies marketing Meta Pixel pour mesurer les publicités. Vous pouvez refuser ou modifier vos choix à tout moment.",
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
    customize: "Personalizar opciones",
    metaConsent: "Al seleccionar Aceptar todas, también consientes las cookies de marketing de Meta Pixel para medir los anuncios. Puedes rechazar o cambiar tus preferencias en cualquier momento.",
  },
};

export const coachAnalyticsConsentCopy: Record<SiteLanguage,string> = {
  en:"Coach analytics (optional first-party measurement shared as totals with the coach)",
  ro:"Analiză pentru antrenori (măsurare opțională, cu rezultate agregate pentru antrenor)",
  it:"Analisi per i coach (misurazione facoltativa con totali condivisi con il coach)",
  de:"Coach-Analysen (freiwillige Messung, aggregierte Zahlen für den Coach)",
  fr:"Statistiques pour les coachs (mesure facultative, totaux partagés avec le coach)",
  es:"Estadísticas para entrenadores (medición opcional con totales para el entrenador)",
};

export const coachAnalyticsConsentDescription: Record<SiteLanguage,string> = {
  en:"Wings uses optional analytics to measure visits and actions on coach pages. Coaches see totals for their own pages. Change your choice any time in Cookie settings.",
  ro:"Wings folosește măsurarea opțională pentru vizite și acțiuni pe paginile antrenorilor. Antrenorii văd totaluri pentru paginile proprii. Poți schimba alegerea oricând din Setări cookie.",
  it:"Wings misura facoltativamente visite e azioni sulle pagine dei coach. I coach vedono i totali delle proprie pagine. Puoi cambiare scelta nelle Impostazioni cookie.",
  de:"Wings misst auf Wunsch Besuche und Aktionen auf Coach-Seiten. Coaches sehen Gesamtzahlen ihrer eigenen Seiten. Du kannst deine Wahl in den Cookie-Einstellungen ändern.",
  fr:"Wings mesure, avec votre accord, les visites et les actions sur les pages des coachs. Les coachs voient les totaux de leurs pages. Modifiez votre choix dans Paramètres des cookies.",
  es:"Wings mide de forma opcional las visitas y acciones en las páginas de entrenadores. Cada entrenador ve los totales de sus páginas. Puedes cambiar tu elección en Configuración de cookies.",
};
