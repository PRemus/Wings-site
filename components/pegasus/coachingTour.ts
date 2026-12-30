import type { SiteLanguage } from "@/lib/site-language";

type Step = [tab: string, title: string, accent: string, body: string, next: string];
type CoachingTour = {
  link: string;
  example: string;
  steps: [Step, Step, Step, Step];
  site: [specialty: string, offer: string, apply: string];
  request: [status: string, goal: string, availability: string];
  program: [title: string, squat: string, row: string, press: string];
  report: [title: string, metric: string, note: string];
};

export const coachingTour: Record<SiteLanguage, CoachingTour> = {
  ro: {
    link: "Cum lucrezi cu clienții",
    example: "Exemplu interactiv",
    steps: [
      ["Site", "Site-ul tău", "de antrenor.", "În Setări → Site-ul meu de coaching, adaugi fotografii, specializări și pachete. Publici gratuit pagina și distribui linkul. Cu formularul activ, cei interesați îți trimit cereri direct de pe site.", "Vezi cererea Marei"],
      ["Clienți", "De la cerere", "la primul client.", "Mara vrea să lucreze cu tine. În Clienți → Cereri îi citești răspunsurile, accepți cererea și verifici invitația. Ai deja clienți? Îi poți invita direct prin cod, fără să treacă prin site.", "Vezi planul Marei"],
      ["Plan", "Un program", "pentru Mara.", "Mara poate ajunge la sală de trei ori pe săptămână. Îi alegi exercițiile, seriile, repetările și pauzele. Poți porni de la un șablon, importa un PDF cu AI și adapta meniul la obiectivul ei.", "Vezi primul check-in"],
      ["Progres", "Vezi ce merge.", "Ajustezi planul.", "La check-in, compari ce a notat Mara în antrenamente cu măsurătorile și fotografiile ei. Discutați în chat sau prin apel, apoi ajustezi planul pentru săptămâna următoare.", "Reia exemplul"],
    ],
    site: ["Antrenor personal", "Forță și mobilitate · Online și la sală", "Lucrează cu mine"],
    request: ["Cerere nouă", "„Vreau să devin mai puternică și să învăț să fac genuflexiuni corect.”", "Luni, miercuri și vineri"],
    program: ["Luni · Forță", "Genuflexiuni", "Ramat cu gantera", "Împins la piept"],
    report: ["Check-in săptămânal", "Genuflexiuni · Repetări la 40 kg", "„Ultima serie a mers mai ușor. Mai pot face două repetări.”"],
  },
  en: {
    link: "See how coaching works",
    example: "Interactive example",
    steps: [
      ["Website", "Your own", "coaching site.", "Open Settings → My Coaching Website to add photos, specialties and packages. Publish for free and share your link. Enable the application form so people can reach out directly from your site.", "See Mara’s application"],
      ["Clients", "Turn an inquiry", "into a client.", "Mara wants to train with you. In Clients → Applications, review her answers, accept her application and check her invitation. Already have clients? Invite them directly with a code.", "See Mara’s plan"],
      ["Plan", "Build a plan", "around Mara.", "Mara can train three days a week. Pick exercises, sets, reps and rest times. Start from a template or import a PDF with AI, then tailor her meals to her goal.", "See the first check-in"],
      ["Progress", "See what works.", "Adjust the plan.", "At check-in, compare Mara’s workout logs with her measurements and photos. Talk it over in chat or on a call and adjust next week’s plan.", "Replay the example"],
    ],
    site: ["Personal trainer", "Strength and mobility · Online and in person", "Work with me"],
    request: ["New application", "“I want to get stronger and learn to squat with good form.”", "Monday, Wednesday and Friday"],
    program: ["Monday · Strength", "Squat", "Dumbbell row", "Bench press"],
    report: ["Weekly check-in", "Squats · Reps at 40 kg", "“That last set felt easier. I could do two more reps.”"],
  },
  it: {
    link: "Come seguire i clienti",
    example: "Esempio interattivo",
    steps: [
      ["Sito", "Il tuo sito", "da coach.", "In Impostazioni → Il mio sito di coaching, aggiungi foto, specializzazioni e pacchetti. Pubblica gratis e condividi il link. Attiva il modulo per ricevere richieste dal sito.", "Vedi la richiesta di Mara"],
      ["Clienti", "Dalla richiesta", "al primo cliente.", "Mara vuole allenarsi con te. In Clienti → Richieste, leggi le risposte, accetta e verifica l’invito. Hai già dei clienti? Invitali direttamente con un codice.", "Vedi il piano di Mara"],
      ["Piano", "Una scheda", "per Mara.", "Mara può allenarsi tre giorni alla settimana. Scegli esercizi, serie, ripetizioni e pause. Parti da un modello o importa un PDF con l’IA e adatta i pasti al suo obiettivo.", "Vedi il primo check-in"],
      ["Progressi", "Segui i progressi.", "Adatta il piano.", "Al check-in, confronta gli allenamenti di Mara con le misure e le foto. Parlatene in chat o in chiamata e modifica il programma per la settimana seguente.", "Ripeti l’esempio"],
    ],
    site: ["Personal trainer", "Forza e mobilità · Online e in palestra", "Allenati con me"],
    request: ["Nuova richiesta", "«Voglio diventare più forte e imparare a fare gli squat correttamente.»", "Lunedì, mercoledì e venerdì"],
    program: ["Lunedì · Forza", "Squat", "Rematore con manubrio", "Panca piana"],
    report: ["Check-in settimanale", "Squat · Ripetizioni con 40 kg", "«L’ultima serie era più facile. Potrei fare altre due ripetizioni.»"],
  },
  de: {
    link: "So betreust du Kunden",
    example: "Interaktives Beispiel",
    steps: [
      ["Website", "Deine eigene", "Coaching-Website.", "Unter Einstellungen → Meine Coaching-Website ergänzt du Fotos, Schwerpunkte und Pakete. Veröffentliche die Seite kostenlos und teile den Link. Über das Formular erhältst du Anfragen direkt von deiner Website.", "Maras Anfrage ansehen"],
      ["Kunden", "Von der Anfrage", "zur Kundin.", "Mara möchte mit dir trainieren. Unter Kunden → Anfragen liest du ihre Antworten, nimmst die Anfrage an und prüfst die Einladung. Bestehende Kunden kannst du direkt per Code einladen.", "Maras Plan ansehen"],
      ["Plan", "Ein Trainingsplan", "für Mara.", "Mara kann dreimal pro Woche trainieren. Lege Übungen, Sätze, Wiederholungen und Pausen fest. Nutze eine Vorlage oder importiere ein PDF mit KI und passe die Mahlzeiten an ihr Ziel an.", "Zum ersten Check-in"],
      ["Verlauf", "Fortschritt sehen.", "Plan anpassen.", "Beim Check-in vergleichst du Maras Trainingsprotokoll mit ihren Maßen und Fotos. Besprecht die Ergebnisse im Chat oder am Telefon und passe den Plan für nächste Woche an.", "Beispiel wiederholen"],
    ],
    site: ["Personal Trainer", "Kraft und Mobilität · Online und vor Ort", "Mit mir trainieren"],
    request: ["Neue Anfrage", "„Ich möchte stärker werden und lernen, Kniebeugen richtig auszuführen.“", "Montag, Mittwoch und Freitag"],
    program: ["Montag · Kraft", "Kniebeuge", "Kurzhantelrudern", "Bankdrücken"],
    report: ["Wöchentlicher Check-in", "Kniebeugen · Wiederholungen mit 40 kg", "„Der letzte Satz war leichter. Zwei Wiederholungen wären noch drin gewesen.“"],
  },
  es: {
    link: "Cómo trabajar con clientes",
    example: "Ejemplo interactivo",
    steps: [
      ["Web", "Tu web", "de entrenador.", "En Ajustes → Mi web de coaching, añade fotos, especialidades y paquetes. Publica gratis y comparte el enlace. Activa el formulario para recibir solicitudes desde la web.", "Ver la solicitud de Mara"],
      ["Clientes", "De la solicitud", "al primer cliente.", "Mara quiere entrenar contigo. En Clientes → Solicitudes, lee sus respuestas, acepta la solicitud y revisa la invitación. Si ya tienes clientes, invítalos directamente con un código.", "Ver el plan de Mara"],
      ["Plan", "Un programa", "para Mara.", "Mara puede entrenar tres días a la semana. Elige ejercicios, series, repeticiones y descansos. Usa una plantilla o importa un PDF con IA y adapta las comidas a su objetivo.", "Ver el primer control"],
      ["Progreso", "Mide el progreso.", "Ajusta el plan.", "En el control semanal, compara los registros de Mara con sus medidas y fotos. Comentad los resultados por chat o llamada y adapta el plan de la próxima semana.", "Repetir el ejemplo"],
    ],
    site: ["Entrenador personal", "Fuerza y movilidad · En línea y presencial", "Entrena conmigo"],
    request: ["Nueva solicitud", "«Quiero ganar fuerza y aprender a hacer sentadillas con buena técnica.»", "Lunes, miércoles y viernes"],
    program: ["Lunes · Fuerza", "Sentadillas", "Remo con mancuerna", "Press de banca"],
    report: ["Control semanal", "Sentadillas · Repeticiones con 40 kg", "«La última serie me resultó más fácil. Podría hacer dos repeticiones más.»"],
  },
  fr: {
    link: "Comment suivre tes clients",
    example: "Exemple interactif",
    steps: [
      ["Site", "Ton site", "de coach.", "Dans Réglages → Mon site de coaching, ajoute tes photos, tes spécialités et tes offres. Publie gratuitement ton site et partage le lien. Active le formulaire pour recevoir les demandes sur ton site.", "Voir la demande de Mara"],
      ["Clients", "Du premier contact", "au coaching.", "Mara veut s’entraîner avec toi. Dans Clients → Demandes, lis ses réponses, accepte sa demande et vérifie l’invitation. Tu as déjà des clients ? Invite-les directement par code.", "Voir le plan de Mara"],
      ["Plan", "Un programme", "pour Mara.", "Mara peut s’entraîner trois fois par semaine. Choisis les exercices, les séries, les répétitions et le temps de repos. Utilise un modèle ou importe un PDF avec l’IA et adapte les repas à son objectif.", "Voir le premier bilan"],
      ["Progrès", "Suis les progrès.", "Adapte le plan.", "Lors du bilan, compare les séances de Mara à ses mensurations et à ses photos. Discutez ensemble par chat ou par appel et adapte le programme de la semaine suivante.", "Revoir l’exemple"],
    ],
    site: ["Coach sportif", "Force et mobilité · En ligne et en salle", "S’entraîner avec moi"],
    request: ["Nouvelle demande", "« Je veux gagner en force et apprendre à bien faire les squats. »", "Lundi, mercredi et vendredi"],
    program: ["Lundi · Force", "Squat", "Rowing avec haltère", "Développé couché"],
    report: ["Bilan hebdomadaire", "Squats · Répétitions à 40 kg", "« La dernière série était plus facile. Je pourrais faire deux répétitions de plus. »"],
  },
};
