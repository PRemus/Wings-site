import type { SiteLanguage } from "@/lib/site-language";

type Copy = {
  personal: string;
  month: string;
  intro: string;
  access: string;
  plans: string;
  meals: string;
  history: string;
  location: string;
  try: string;
  audio: string;
  video: string;
  end: string;
  simulation: string;
};

export const extras: Record<SiteLanguage, Copy> = {
  ro: {
    personal: "Pentru antrenament pe cont propriu",
    month: "lună",
    intro: "Un plan doar pentru tine, pe iOS și Android. Modul Sportiv este inclus și în Starter și Pro.",
    access: "La prima activare Wings Athlete ai 7 zile în Modul Sportiv, fără card.",
    plans: "5 credite Pegas pe lună de facturare pentru planuri de antrenament și meniuri personale",
    meals: "30 de analize AI de mese pe lună calendaristică (UTC), din poze sau text",
    history: "Jurnal de antrenament și nutriție, obiceiuri, suplimente și progres",
    location: "Preț pentru România. Verifică oferta locală în aplicație.",
    try: "Încearcă apelurile",
    audio: "Apel vocal", video: "Apel video", end: "Închide apelul",
    simulation: "Simulare locală. Nu suni pe nimeni.",
  },
  en: {
    personal: "For independent training",
    month: "month",
    intro: "Your personal plan on iOS and Android. Starter and Pro also include Athlete Mode.",
    access: "7 days in Athlete Mode without a card when you first activate Wings Athlete.",
    plans: "5 Pegas credits per billing month for personal workout and meal plans",
    meals: "30 AI meal analyses per calendar month (UTC), from photos or text",
    history: "Workout and nutrition logs, habits, supplements and progress",
    location: "Romanian price. Check your local offer in the app.",
    try: "Try the call controls", audio: "Voice call", video: "Video call", end: "Hang up",
    simulation: "Local demo. No one will be called.",
  },
  de: {
    personal: "Für dein eigenes Training",
    month: "Monat",
    intro: "Dein persönlicher Plan auf iOS und Android. Starter und Pro enthalten den Athletenmodus ebenfalls.",
    access: "Bei der ersten Aktivierung von Wings Athlete erhältst du 7 Tage im Athletenmodus ohne Karte.",
    plans: "5 Pegas-Credits pro Abrechnungsmonat für Trainings- und Ernährungspläne",
    meals: "30 KI-Mahlzeitenanalysen pro Kalendermonat (UTC) per Foto oder Text",
    history: "Training, Ernährung, Gewohnheiten, Supplements und Fortschritt dokumentieren",
    location: "Preis in Rumänien. Lokales Angebot in der App prüfen.",
    try: "Anrufe ausprobieren", audio: "Sprachanruf", video: "Videoanruf", end: "Auflegen",
    simulation: "Lokale Demo. Niemand wird angerufen.",
  },
  fr: {
    personal: "Pour s’entraîner en autonomie",
    month: "mois",
    intro: "Ton offre personnelle sur iOS et Android. Le mode Athlète est aussi inclus dans Starter et Pro.",
    access: "À la première activation de Wings Athlete, tu as 7 jours en mode Athlète sans carte.",
    plans: "5 crédits Pegas par mois de facturation pour tes séances et tes menus",
    meals: "30 analyses IA de repas par mois civil (UTC), par photo ou texte",
    history: "Suivi de tes séances, repas, habitudes, compléments et progrès",
    location: "Prix en Roumanie. Consulte l’offre locale dans l’appli.",
    try: "Tester les appels", audio: "Appel vocal", video: "Appel vidéo", end: "Raccrocher",
    simulation: "Démo locale. Personne ne sera appelé.",
  },
  es: {
    personal: "Para entrenar por tu cuenta",
    month: "mes",
    intro: "Tu plan personal en iOS y Android. Starter y Pro también incluyen el modo Atleta.",
    access: "Al activar Wings Athlete por primera vez tienes 7 días en el modo Atleta sin tarjeta.",
    plans: "5 créditos Pegas por mes de facturación para tus entrenamientos y menús",
    meals: "30 análisis de comidas con IA por mes natural (UTC), con fotos o texto",
    history: "Registro de entrenamientos, nutrición, hábitos, suplementos y progreso",
    location: "Precio en Rumanía. Consulta la oferta local en la aplicación.",
    try: "Prueba las llamadas", audio: "Llamada de voz", video: "Videollamada", end: "Colgar",
    simulation: "Demo local. No llamarás a nadie.",
  },
  it: {
    personal: "Per chi si allena in autonomia",
    month: "mese",
    intro: "Il tuo piano personale su iOS e Android. Anche Starter e Pro includono la modalità Atleta.",
    access: "Alla prima attivazione di Wings Athlete hai 7 giorni in modalità Atleta senza carta.",
    plans: "5 crediti Pegas per mese di fatturazione per allenamenti e piani alimentari",
    meals: "30 analisi IA dei pasti per mese solare (UTC), da foto o testo",
    history: "Diario di allenamento e alimentazione, abitudini, integratori e progressi",
    location: "Prezzo in Romania. Controlla l’offerta locale nell’app.",
    try: "Prova le chiamate", audio: "Chiamata vocale", video: "Videochiamata", end: "Riaggancia",
    simulation: "Demo locale. Non chiamerai nessuno.",
  },
};
