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
    kicker: "Platformă de coaching cu AI",
    lead: "Sunt Pegasus. Te ajut să-ți planifici antrenamentele și mesele. Vrei să antrenezi și tu? În Wings îți creezi site-ul, adaugi clienți și le urmărești progresul.",
    download: "Descarcă Wings", watch: "Vezi prezentarea",
    controls: ["Oprește animațiile", "Pornește animațiile", "Închide", "Înapoi", "Înainte", "Mărește ecranul"],
    tour: "Wings în acțiune",
    stories: [
      ["Antrenamente", "Tu îți faci programul.", "Îți alegi zilele de antrenament, adaugi exerciții și notezi greutățile și repetările la fiecare serie. Ești și antrenor? Cu Starter sau Pro treci în Modul Sportiv pe telefon fără să ocupi un loc de client."],
      ["Nutriție", "Fă o poză. Mă ocup eu.", "Ai mâncat în oraș? Fotografiază farfuria în Wings. AI-ul estimează caloriile, proteinele, carbohidrații și grăsimile. Verifică porția și salvează masa."],
      ["Progres", "Vezi cât de departe ai ajuns.", "La fiecare check-in, compară măsurătorile, greutatea și fotografiile cu cele din săptămânile trecute. Vezi ce funcționează și discută cu antrenorul ce poți ajusta."],
      ["Chat și apeluri", "Ai o întrebare? Vorbim.", "În chatul privat de pe telefon poți trimite mesaje scrise și vocale. Apelurile vocale sunt gratuite pe orice plan. Cu Starter sau Pro activ, antrenorul poate porni și un apel video. Clientul răspunde gratuit."],
      ["6 limbi", "Poate vorbim aceeași limbă.", "Alege limba aplicației din setări. Ai la dispoziție română, engleză, italiană, germană, franceză și spaniolă. O poți schimba oricând."],
    ],
    coach: "De la antrenamentul tău la primul client.",
    tools: [
      "Te antrenezi deja cu Wings Athlete? Din Setări poți alege Starter sau Pro. Îți păstrezi Modul Sportiv și poți trece oricând în Modul Antrenor.",
      "Începi direct ca antrenor? Cu Wings Free poți lucra gratuit cu până la 2 clienți activi, online sau la sală.",
      "Îți publici gratuit site-ul de antrenor, îți prezinți pachetele și primești cereri. Apoi organizezi ședințele și planurile fiecărui client.",
    ],
    plans: "Vezi planurile", ending: "Vorbim în Wings.", scan: "Scanează codul cu telefonul sau alege magazinul tău.",
  },
  en: {
    nav: ["Features", "For coaches", "Pricing", "FAQ", "Find a coach"],
    login: "Sign in", menu: "Menu",
    line: ["Give your", "goals wings."],
    kicker: "AI coaching platform",
    lead: "I’m Pegasus. I help you plan your workouts and meals. Ready to coach others? Build your website, add clients and track their progress in Wings.",
    download: "Get Wings", watch: "Watch the film",
    controls: ["Pause motion", "Play motion", "Close", "Previous", "Next", "Enlarge screen"],
    tour: "Wings in action",
    stories: [
      ["Workouts", "Train on your schedule.", "Pick your training days, add exercises and log weights and reps for every set. Coach others too? With Starter or Pro, switch to Athlete Mode on your phone without using a client slot."],
      ["Nutrition", "Snap a photo. I’ve got it.", "Eating out? Take a photo of your plate in Wings. AI estimates the calories, protein, carbs and fat. Check the portion and save the meal."],
      ["Progress", "See how far you’ve come.", "Compare measurements, weight and photos at each weekly check-in. See what’s working and talk to your coach about what to change."],
      ["Chat & calls", "Got a question? Let’s talk.", "Send texts and voice notes in private chats on mobile. Voice calls are free on every plan. Coaches with an active Starter or Pro plan can also start video calls. Clients answer for free."],
      ["6 languages", "Chances are, I speak your language.", "Set Wings to English, Romanian, Italian, German, French or Spanish. Switch whenever you like in Settings."],
    ],
    coach: "From your own workouts to your first client.",
    tools: [
      "Already using Wings Athlete? Choose Starter or Pro in Settings to keep Athlete Mode and switch to Coach Mode whenever you need it.",
      "Starting as a coach? Wings Free lets you coach up to 2 active clients for free, online or in person.",
      "Publish your free coaching website, showcase your packages and receive applications. Then plan each client’s sessions and workouts.",
    ],
    plans: "View plans", ending: "Let’s talk in Wings.", scan: "Scan the code with your phone or choose your app store.",
  },
  de: {
    nav: ["Funktionen", "Für Coaches", "Preise", "FAQ", "Coach finden"],
    login: "Anmelden", menu: "Menü",
    line: ["Verleih dir", "Flügel."],
    kicker: "Coaching-Plattform mit KI",
    lead: "Ich bin Pegasus. Ich helfe dir, dein Training und deine Mahlzeiten zu planen. Du möchtest auch andere coachen? Erstelle deine Website, füge Kunden hinzu und verfolge ihre Fortschritte in Wings.",
    download: "Wings laden", watch: "Film ansehen",
    controls: ["Animationen anhalten", "Animationen starten", "Schließen", "Zurück", "Weiter", "Bild vergrößern"],
    tour: "Wings in Aktion",
    stories: [
      ["Training", "Dein Training, dein Rhythmus.", "Wähle deine Trainingstage, ergänze Übungen und notiere Gewicht und Wiederholungen pro Satz. Auch als Coach kannst du mit Starter oder Pro am Handy in den Athletenmodus wechseln, ohne einen Kundenplatz zu belegen."],
      ["Ernährung", "Ein Foto genügt.", "Du isst auswärts? Fotografiere deinen Teller in Wings. Die KI schätzt Kalorien, Eiweiß, Kohlenhydrate und Fett. Prüfe die Portion und speichere die Mahlzeit."],
      ["Fortschritt", "So weit bist du schon.", "Vergleiche beim wöchentlichen Check-in deine Maße, dein Gewicht und deine Fotos. Besprich mit deinem Coach, welche Anpassungen sinnvoll sind."],
      ["Chat & Anrufe", "Fragen? Schreib mir.", "Sende Texte und Sprachnachrichten im privaten Chat auf dem Handy. Sprachanrufe sind in jedem Tarif kostenlos. Coaches mit aktivem Starter- oder Pro-Abo können auch Videoanrufe starten. Kunden nehmen kostenlos teil."],
      ["6 Sprachen", "Vielleicht sprechen wir dieselbe Sprache.", "Nutze Wings auf Deutsch, Englisch, Rumänisch, Italienisch, Französisch oder Spanisch. Die Sprache kannst du jederzeit in den Einstellungen ändern."],
    ],
    coach: "Vom eigenen Training zum ersten Kunden.",
    tools: [
      "Nutzt du schon Wings Athlete? Wähle in den Einstellungen Starter oder Pro. Du behältst den Athletenmodus und kannst jederzeit in den Coach-Modus wechseln.",
      "Du startest direkt als Coach? Mit Wings Free betreust du bis zu 2 aktive Kunden kostenlos, online oder vor Ort.",
      "Veröffentliche kostenlos deine Coaching-Website, stelle deine Pakete vor und erhalte Anfragen. Plane Termine und Training für jeden Kunden.",
    ],
    plans: "Tarife ansehen", ending: "Wir sehen uns in Wings.", scan: "Scanne den Code mit deinem Smartphone oder wähle deinen App-Store.",
  },
  es: {
    nav: ["Funciones", "Para entrenadores", "Precios", "Preguntas", "Busca entrenador"],
    login: "Iniciar sesión", menu: "Menú",
    line: ["Dale alas", "a tus metas."],
    kicker: "Plataforma de coaching con IA",
    lead: "Soy Pegasus. Te ayudo a planificar tus entrenamientos y comidas. ¿Quieres entrenar a otras personas? Crea tu web, añade clientes y sigue su progreso en Wings.",
    download: "Descarga Wings", watch: "Ver el vídeo",
    controls: ["Pausar animaciones", "Activar animaciones", "Cerrar", "Anterior", "Siguiente", "Ampliar pantalla"],
    tour: "Wings en acción",
    stories: [
      ["Entrenamiento", "Entrena a tu ritmo.", "Elige los días, añade ejercicios y registra pesos y repeticiones por serie. ¿También entrenas a otras personas? Con Starter o Pro puedes pasar al modo Atleta en el móvil sin ocupar una plaza de cliente."],
      ["Nutrición", "Una foto y listo.", "¿Comes fuera? Haz una foto de tu plato en Wings. La IA estima calorías, proteínas, carbohidratos y grasas. Revisa la ración y guarda la comida."],
      ["Progreso", "Mira lo lejos que has llegado.", "Compara medidas, peso y fotos cada semana. Habla con tu entrenador sobre lo que funciona y lo que puedes ajustar."],
      ["Chat y llamadas", "¿Dudas? Hablemos.", "Envía mensajes y notas de voz en el chat privado del móvil. Las llamadas de voz son gratis en todos los planes. Los entrenadores con Starter o Pro activo también pueden iniciar videollamadas. Los clientes responden gratis."],
      ["6 idiomas", "Puede que hable tu idioma.", "Elige español, inglés, rumano, italiano, alemán o francés. Cambia de idioma en los ajustes cuando quieras."],
    ],
    coach: "De tu entrenamiento a tu primer cliente.",
    tools: [
      "¿Ya usas Wings Athlete? Elige Starter o Pro en Ajustes. Conservas el modo Atleta y puedes pasar al modo Entrenador cuando quieras.",
      "¿Empiezas como entrenador? Con Wings Free puedes entrenar gratis hasta a 2 clientes activos, en línea o en persona.",
      "Publica gratis tu web de entrenador, presenta tus paquetes y recibe solicitudes. Luego organiza las sesiones y los planes de cada cliente.",
    ],
    plans: "Ver planes", ending: "Hablamos en Wings.", scan: "Escanea el código con tu móvil o elige tu tienda de aplicaciones.",
  },
  fr: {
    nav: ["Fonctions", "Pour les coachs", "Tarifs", "Questions", "Trouver un coach"],
    login: "Connexion", menu: "Menu",
    line: ["Donne-toi", "des ailes."],
    kicker: "Plateforme de coaching avec IA",
    lead: "Moi, c’est Pegasus. Je t’aide à organiser tes séances et tes repas. Envie de coacher à ton tour ? Crée ton site, ajoute des clients et suis leurs progrès dans Wings.",
    download: "Télécharger Wings", watch: "Voir la vidéo",
    controls: ["Mettre en pause", "Lancer les animations", "Fermer", "Précédent", "Suivant", "Agrandir l’écran"],
    tour: "Wings en action",
    stories: [
      ["Entraînement", "Entraîne-toi à ton rythme.", "Choisis tes jours, ajoute tes exercices et note les charges et les répétitions de chaque série. Tu es aussi coach ? Avec Starter ou Pro, passe en mode Athlète sur ton téléphone sans utiliser de place client."],
      ["Nutrition", "Une photo et je m’en occupe.", "Au restaurant ? Photographie ton assiette dans Wings. L’IA estime les calories, protéines, glucides et lipides. Vérifie la portion et enregistre ton repas."],
      ["Progrès", "Regarde le chemin parcouru.", "Compare tes mensurations, ton poids et tes photos à chaque bilan hebdomadaire. Discute des ajustements avec ton coach."],
      ["Chat et appels", "Une question ? On en parle.", "Envoie des messages écrits ou vocaux dans le chat privé sur mobile. Les appels vocaux sont gratuits avec toutes les offres. Les coachs avec un abonnement Starter ou Pro actif peuvent aussi lancer des appels vidéo. Les clients répondent gratuitement."],
      ["6 langues", "Je parle peut-être ta langue.", "Choisis le français, l’anglais, le roumain, l’italien, l’allemand ou l’espagnol. Tu peux changer de langue à tout moment dans les réglages."],
    ],
    coach: "De ta séance à ton premier client.",
    tools: [
      "Tu utilises déjà Wings Athlete ? Choisis Starter ou Pro dans les réglages. Tu gardes le mode Athlète et passes en mode Coach quand tu veux.",
      "Tu démarres comme coach ? Avec Wings Free, suis gratuitement jusqu’à 2 clients actifs, à distance ou en salle.",
      "Publie gratuitement ton site de coach, présente tes offres et reçois des demandes. Organise ensuite les séances et le programme de chaque client.",
    ],
    plans: "Voir les offres", ending: "On se parle dans Wings.", scan: "Scanne le code avec ton téléphone ou choisis ta boutique.",
  },
  it: {
    nav: ["Funzioni", "Per i coach", "Prezzi", "Domande", "Trova un coach"],
    login: "Accedi", menu: "Menu",
    line: ["Metti le ali", "ai tuoi sogni."],
    kicker: "Piattaforma di coaching con IA",
    lead: "Sono Pegasus. Ti aiuto a organizzare allenamenti e pasti. Vuoi allenare anche altre persone? Su Wings puoi creare il tuo sito, aggiungere clienti e seguirne i progressi.",
    download: "Scarica Wings", watch: "Guarda il video",
    controls: ["Pausa animazioni", "Attiva animazioni", "Chiudi", "Indietro", "Avanti", "Ingrandisci schermata"],
    tour: "Wings in azione",
    stories: [
      ["Allenamento", "Allenati al tuo ritmo.", "Scegli i giorni, aggiungi esercizi e registra pesi e ripetizioni per ogni serie. Sei anche coach? Con Starter o Pro passi alla modalità Atleta sul telefono senza occupare un posto cliente."],
      ["Nutrizione", "Scatta una foto. Ci penso io.", "Mangi fuori? Fotografa il piatto in Wings. L’IA stima calorie, proteine, carboidrati e grassi. Verifica la porzione e salva il pasto."],
      ["Progressi", "Guarda quanta strada hai fatto.", "Confronta misure, peso e foto al check-in settimanale. Parla con il tuo coach di cosa funziona e dove intervenire."],
      ["Chat e chiamate", "Hai domande? Parliamone.", "Invia messaggi e note vocali nella chat privata sul telefono. Le chiamate vocali sono gratuite con tutti i piani. I coach con Starter o Pro attivo possono anche avviare videochiamate. I clienti rispondono gratis."],
      ["6 lingue", "Forse parlo la tua lingua.", "Usa Wings in italiano, inglese, rumeno, tedesco, francese o spagnolo. Puoi cambiare lingua quando vuoi nelle impostazioni."],
    ],
    coach: "Dal tuo allenamento al primo cliente.",
    tools: [
      "Usi già Wings Athlete? Scegli Starter o Pro nelle impostazioni. Mantieni la modalità Atleta e puoi passare alla modalità Coach quando vuoi.",
      "Inizi direttamente come coach? Con Wings Free puoi seguire gratis fino a 2 clienti attivi, online o di persona.",
      "Pubblica gratis il tuo sito da coach, presenta i pacchetti e ricevi richieste. Poi organizza le sessioni e i programmi di ogni cliente.",
    ],
    plans: "Vedi i piani", ending: "Ci sentiamo su Wings.", scan: "Scansiona il codice con il telefono o scegli il tuo store.",
  },
};
