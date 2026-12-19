import type { SiteLanguage } from "./site-language";

type DownloadCopy = {
  subtitle: string;
  fallback: string;
  scan: string;
  ios: string;
  android: string;
  language: string;
  privacy: string;
  support: string;
};

export const downloadCopy: Record<SiteLanguage, DownloadCopy> = {
  ro: {
    subtitle: "Descarcă Wings – aplicația pentru antrenori personali.",
    fallback: "Dacă magazinul nu se deschide automat, apasă pe butonul potrivit.",
    scan: "Scanează cu telefonul",
    ios: "Descarcă Wings din App Store",
    android: "Descarcă Wings din Google Play",
    language: "Limba paginii",
    privacy: "Confidențialitate",
    support: "Suport",
  },
  en: {
    subtitle: "Download Wings – the app for personal trainers.",
    fallback: "If the store doesn't open automatically, tap your store below.",
    scan: "Scan with your phone",
    ios: "Download Wings on the App Store",
    android: "Get Wings on Google Play",
    language: "Page language",
    privacy: "Privacy",
    support: "Support",
  },
  it: {
    subtitle: "Scarica Wings – l'app per personal trainer.",
    fallback: "Se lo store non si apre automaticamente, tocca il pulsante qui sotto.",
    scan: "Scansiona con il telefono",
    ios: "Scarica Wings su App Store",
    android: "Scarica Wings su Google Play",
    language: "Lingua della pagina",
    privacy: "Privacy",
    support: "Assistenza",
  },
  de: {
    subtitle: "Lade Wings herunter – die App für Personal Trainer.",
    fallback: "Wenn sich der Store nicht automatisch öffnet, tippe auf die passende Schaltfläche.",
    scan: "Mit dem Smartphone scannen",
    ios: "Wings im App Store laden",
    android: "Wings bei Google Play herunterladen",
    language: "Seitensprache",
    privacy: "Datenschutz",
    support: "Support",
  },
  fr: {
    subtitle: "Téléchargez Wings – l'application pour les coachs sportifs.",
    fallback: "Si la boutique ne s'ouvre pas automatiquement, appuyez sur le bouton correspondant.",
    scan: "Scannez avec votre téléphone",
    ios: "Télécharger Wings sur l'App Store",
    android: "Télécharger Wings sur Google Play",
    language: "Langue de la page",
    privacy: "Confidentialité",
    support: "Assistance",
  },
  es: {
    subtitle: "Descarga Wings – la app para entrenadores personales.",
    fallback: "Si la tienda no se abre automáticamente, pulsa el botón correspondiente.",
    scan: "Escanea con tu teléfono",
    ios: "Descargar Wings en el App Store",
    android: "Descargar Wings en Google Play",
    language: "Idioma de la página",
    privacy: "Privacidad",
    support: "Soporte",
  },
};
