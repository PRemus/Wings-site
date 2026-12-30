import type { SiteLanguage } from "@/lib/site-language";

type Story = [label: string, headline: string, description: string];
type Copy = {
  nav: [features: string, coaches: string, pricing: string, faq: string, marketplace: string];
  login: string;
  menu: string;
  line: [string, string];
  kicker: string;
  lead: string;
  download: string;
  watch: string;
  controls: [pause: string, play: string, close: string, previous: string, next: string, zoom: string];
  tour: string;
  stories: [Story, Story, Story, Story, Story];
  coach: string;
  tools: [string, string, string];
  plans: string;
  ending: string;
  scan: string;
};

export const copy: Record<SiteLanguage, Copy> = {
  ro: {
    nav: ["Funcții", "Pentru antrenori", "Prețuri", "Întrebări", "Caută antrenor"],
    login: "Autentificare", menu: "Meniu",
    line: ["Dă aripi", "progresului."],
    kicker: "Ghidul tău de fitness cu AI",
    lead: "Sunt Pegasus. Te ajut să-ți planifici antrenamentele și mesele, iar tu îți vezi progresul în Wings.",
    download: "Descarcă Wings", watch: "Vezi prezentarea",
    controls: ["Oprește animațiile", "Pornește animațiile", "Închide", "Înapoi", "Înainte", "Mărește ecranul"],
    tour: "Wings în acțiune",
    stories: [
      ["Antrenamente", "Știi ce ai de făcut azi.", "Deschide săptămâna și vezi ce exerciții ai azi, câte serii faci și cât te odihnești. Notează repetările și greutățile pe măsură ce te antrenezi."],
      ["Nutriție", "Fă o poză. Mă ocup eu.", "Ai mâncat în oraș? Fotografiază farfuria în Wings. AI-ul estimează caloriile, proteinele, carbohidrații și grăsimile. Verifică porția și salvează masa."],
      ["Progres", "Vezi cât de departe ai ajuns.", "La fiecare check-in, compară măsurătorile, greutatea și fotografiile cu cele din săptămânile trecute. Vezi ce funcționează și discută cu antrenorul ce poți ajusta."],
      ["Chat și apeluri", "Ai o întrebare? Vorbim.", "În chatul privat de pe telefon poți trimite mesaje scrise și vocale. Apelurile vocale sunt gratuite pe orice plan. Cu Starter sau Pro activ, antrenorul poate porni și un apel video. Clientul răspunde gratuit."],
      ["6 limbi", "Poate vorbim aceeași limbă.", "Alege limba aplicației din setări. Ai la dispoziție română, engleză, italiană, germană, franceză și spaniolă. O poți schimba oricând."],
    ],
    coach: "Tu antrenezi. Eu te ajut.",
    tools: [
      "Creează-ți gratuit site-ul de antrenor și prezintă-ți pachetele.",
      "Programează ședințe și vorbește cu clienții prin chat, mesaje vocale și apeluri.",
      "Îți arăt cum să creezi planuri de antrenament și nutriție, să le imporți din PDF cu AI și să urmărești progresul fiecărui client.",
    ],
    plans: "Vezi planurile", ending: "Vorbim în Wings.", scan: "Scanează codul cu telefonul sau alege magazinul tău.",
  },
  en: {
    nav: ["Features", "For coaches", "Pricing", "FAQ", "Find a coach"],
    login: "Sign in", menu: "Menu",
    line: ["Give your", "goals wings."],
    kicker: "Your AI guide in Wings",
    lead: "I’m Pegasus. I help you organize your workouts, plan your meals and track your progress. All in Wings.",
    download: "Get Wings", watch: "Watch the film",
    controls: ["Pause motion", "Play motion", "Close", "Previous", "Next", "Enlarge screen"],
    tour: "Wings in action",
    stories: [
      ["Workouts", "Know what to lift today.", "Open your week to see today’s exercises, sets and rest times. Log your reps and weights as you train."],
      ["Nutrition", "Snap a photo. I’ve got it.", "Eating out? Take a photo of your plate in Wings. AI estimates the calories, protein, carbs and fat. Check the portion and save the meal."],
      ["Progress", "See how far you’ve come.", "Compare measurements, weight and photos at each weekly check-in. See what’s working and talk to your coach about what to change."],
      ["Chat & calls", "Got a question? Let’s talk.", "Send texts and voice notes in private chats on mobile. Voice calls are free on every plan. Coaches with an active Starter or Pro plan can also start video calls. Clients answer for free."],
      ["6 languages", "Chances are, I speak your language.", "Set Wings to English, Romanian, Italian, German, French or Spanish. Switch whenever you like in Settings."],
    ],
    coach: "You coach. I’ve got your back.",
    tools: [
      "Build your free coaching website and showcase your packages.",
      "Schedule sessions and stay in touch through chat, voice notes and calls.",
      "I’ll show you how to build workout and meal plans, import PDFs with AI and track each client’s progress.",
    ],
    plans: "View plans", ending: "Let’s talk in Wings.", scan: "Scan the code with your phone or choose your app store.",
  },
  de: {
    nav: ["Funktionen", "Für Coaches", "Preise", "FAQ", "Coach finden"],
    login: "Anmelden", menu: "Menü",
    line: ["Verleih dir", "Flügel."],
    kicker: "Dein KI-Guide in Wings",
    lead: "Ich bin Pegasus. Ich helfe dir, dein Training zu organisieren, deine Mahlzeiten zu planen und deine Fortschritte zu verfolgen. Alles in Wings.",
    download: "Wings laden", watch: "Film ansehen",
    controls: ["Animationen anhalten", "Animationen starten", "Schließen", "Zurück", "Weiter", "Bild vergrößern"],
    tour: "Wings in Aktion",
    stories: [
      ["Training", "Dein Training für heute.", "Sieh dir im Wochenplan deine Übungen, Sätze und Pausen für heute an. Halte Gewichte und Wiederholungen beim Training fest."],
      ["Ernährung", "Ein Foto genügt.", "Du isst auswärts? Fotografiere deinen Teller in Wings. Die KI schätzt Kalorien, Eiweiß, Kohlenhydrate und Fett. Prüfe die Portion und speichere die Mahlzeit."],
      ["Fortschritt", "So weit bist du schon.", "Vergleiche beim wöchentlichen Check-in deine Maße, dein Gewicht und deine Fotos. Besprich mit deinem Coach, welche Anpassungen sinnvoll sind."],
      ["Chat & Anrufe", "Fragen? Schreib mir.", "Sende Texte und Sprachnachrichten im privaten Chat auf dem Handy. Sprachanrufe sind in jedem Tarif kostenlos. Coaches mit aktivem Starter- oder Pro-Abo können auch Videoanrufe starten. Kunden nehmen kostenlos teil."],
      ["6 Sprachen", "Vielleicht sprechen wir dieselbe Sprache.", "Nutze Wings auf Deutsch, Englisch, Rumänisch, Italienisch, Französisch oder Spanisch. Die Sprache kannst du jederzeit in den Einstellungen ändern."],
    ],
    coach: "Du coachst. Ich helfe dir.",
    tools: [
      "Erstelle kostenlos deine eigene Coaching-Website und präsentiere deine Pakete.",
      "Plane Termine und bleib per Chat, Sprachnachricht oder Anruf in Kontakt.",
      "Ich zeige dir, wie du Trainings- und Ernährungspläne erstellst, PDFs mit KI importierst und Fortschritte verfolgst.",
    ],
    plans: "Tarife ansehen", ending: "Wir sehen uns in Wings.", scan: "Scanne den Code mit deinem Smartphone oder wähle deinen App-Store.",
  },
  es: {
    nav: ["Funciones", "Para entrenadores", "Precios", "Preguntas", "Busca entrenador"],
    login: "Iniciar sesión", menu: "Menú",
    line: ["Dale alas", "a tus metas."],
    kicker: "Tu guía con IA en Wings",
    lead: "Soy Pegasus. Te ayudo a organizar tus entrenamientos, planificar tus comidas y seguir tu progreso. Todo en Wings.",
    download: "Descarga Wings", watch: "Ver el vídeo",
    controls: ["Pausar animaciones", "Activar animaciones", "Cerrar", "Anterior", "Siguiente", "Ampliar pantalla"],
    tour: "Wings en acción",
    stories: [
      ["Entrenamiento", "Tu rutina de hoy.", "Abre tu semana para ver los ejercicios, series y descansos de hoy. Registra el peso y las repeticiones mientras entrenas."],
      ["Nutrición", "Una foto y listo.", "¿Comes fuera? Haz una foto de tu plato en Wings. La IA estima calorías, proteínas, carbohidratos y grasas. Revisa la ración y guarda la comida."],
      ["Progreso", "Mira lo lejos que has llegado.", "Compara medidas, peso y fotos cada semana. Habla con tu entrenador sobre lo que funciona y lo que puedes ajustar."],
      ["Chat y llamadas", "¿Dudas? Hablemos.", "Envía mensajes y notas de voz en el chat privado del móvil. Las llamadas de voz son gratis en todos los planes. Los entrenadores con Starter o Pro activo también pueden iniciar videollamadas. Los clientes responden gratis."],
      ["6 idiomas", "Puede que hable tu idioma.", "Elige español, inglés, rumano, italiano, alemán o francés. Cambia de idioma en los ajustes cuando quieras."],
    ],
    coach: "Tú entrenas. Yo te ayudo.",
    tools: [
      "Crea gratis tu web de entrenador y presenta tus paquetes.",
      "Programa sesiones y habla con tus clientes por chat, notas de voz y llamadas.",
      "Te enseño a crear planes de entrenamiento y nutrición, importar archivos PDF con IA y seguir el progreso de cada cliente.",
    ],
    plans: "Ver planes", ending: "Hablamos en Wings.", scan: "Escanea el código con tu móvil o elige tu tienda de aplicaciones.",
  },
  fr: {
    nav: ["Fonctions", "Pour les coachs", "Tarifs", "Questions", "Trouver un coach"],
    login: "Connexion", menu: "Menu",
    line: ["Donne-toi", "des ailes."],
    kicker: "Ton guide IA dans Wings",
    lead: "Moi, c’est Pegasus. Je t’aide à organiser tes séances, à prévoir tes repas et à suivre tes progrès. Tout ça dans Wings.",
    download: "Télécharger Wings", watch: "Voir la vidéo",
    controls: ["Mettre en pause", "Lancer les animations", "Fermer", "Précédent", "Suivant", "Agrandir l’écran"],
    tour: "Wings en action",
    stories: [
      ["Entraînement", "Ta séance du jour.", "Ouvre ta semaine pour voir les exercices, les séries et les temps de repos du jour. Note tes charges et tes répétitions à chaque série."],
      ["Nutrition", "Une photo et je m’en occupe.", "Au restaurant ? Photographie ton assiette dans Wings. L’IA estime les calories, protéines, glucides et lipides. Vérifie la portion et enregistre ton repas."],
      ["Progrès", "Regarde le chemin parcouru.", "Compare tes mensurations, ton poids et tes photos à chaque bilan hebdomadaire. Discute des ajustements avec ton coach."],
      ["Chat et appels", "Une question ? On en parle.", "Envoie des messages écrits ou vocaux dans le chat privé sur mobile. Les appels vocaux sont gratuits avec toutes les offres. Les coachs avec un abonnement Starter ou Pro actif peuvent aussi lancer des appels vidéo. Les clients répondent gratuitement."],
      ["6 langues", "Je parle peut-être ta langue.", "Choisis le français, l’anglais, le roumain, l’italien, l’allemand ou l’espagnol. Tu peux changer de langue à tout moment dans les réglages."],
    ],
    coach: "Tu coaches. Je t’épaule.",
    tools: [
      "Crée gratuitement ton site de coach et présente tes offres.",
      "Planifie tes séances et garde le contact par chat, messages vocaux et appels.",
      "Je te montre comment créer des programmes de sport et de nutrition, importer des PDF avec l’IA et suivre les progrès de tes clients.",
    ],
    plans: "Voir les offres", ending: "On se parle dans Wings.", scan: "Scanne le code avec ton téléphone ou choisis ta boutique.",
  },
  it: {
    nav: ["Funzioni", "Per i coach", "Prezzi", "Domande", "Trova un coach"],
    login: "Accedi", menu: "Menu",
    line: ["Metti le ali", "ai tuoi sogni."],
    kicker: "La tua guida IA in Wings",
    lead: "Sono Pegasus. Ti aiuto a organizzare gli allenamenti, pianificare i pasti e seguire i progressi. Tutto in Wings.",
    download: "Scarica Wings", watch: "Guarda il video",
    controls: ["Pausa animazioni", "Attiva animazioni", "Chiudi", "Indietro", "Avanti", "Ingrandisci schermata"],
    tour: "Wings in azione",
    stories: [
      ["Allenamento", "La tua scheda di oggi.", "Apri la settimana per vedere esercizi, serie e recuperi di oggi. Registra pesi e ripetizioni mentre ti alleni."],
      ["Nutrizione", "Scatta una foto. Ci penso io.", "Mangi fuori? Fotografa il piatto in Wings. L’IA stima calorie, proteine, carboidrati e grassi. Verifica la porzione e salva il pasto."],
      ["Progressi", "Guarda quanta strada hai fatto.", "Confronta misure, peso e foto al check-in settimanale. Parla con il tuo coach di cosa funziona e dove intervenire."],
      ["Chat e chiamate", "Hai domande? Parliamone.", "Invia messaggi e note vocali nella chat privata sul telefono. Le chiamate vocali sono gratuite con tutti i piani. I coach con Starter o Pro attivo possono anche avviare videochiamate. I clienti rispondono gratis."],
      ["6 lingue", "Forse parlo la tua lingua.", "Usa Wings in italiano, inglese, rumeno, tedesco, francese o spagnolo. Puoi cambiare lingua quando vuoi nelle impostazioni."],
    ],
    coach: "Tu alleni. Io ti aiuto.",
    tools: [
      "Crea gratis il tuo sito da coach e presenta i tuoi pacchetti.",
      "Pianifica le sessioni e resta in contatto con chat, note vocali e chiamate.",
      "Ti mostro come creare piani di allenamento e nutrizione, importare PDF con l’IA e monitorare i progressi dei clienti.",
    ],
    plans: "Vedi i piani", ending: "Ci sentiamo su Wings.", scan: "Scansiona il codice con il telefono o scegli il tuo store.",
  },
};
