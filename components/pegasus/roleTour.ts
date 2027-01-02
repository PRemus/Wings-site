import type { SiteLanguage } from "@/lib/site-language";

type Scene = [tab: string, title: string, description: string];
type RoleCopy = {
  roles: [coach: string, athlete: string, client: string];
  hints: [coach: string, athlete: string, client: string];
  dashboard: Scene;
  schedule: Scene;
  pdf: Scene;
  stripe: Scene;
  messages: Scene;
  pdfTabs: [workout: string, nutrition: string, result: string];
  stripeTabs: [account: string, revenue: string];
  exampleLink: string;
  returnLink: string;
  intro: string;
  approach: string;
  offers: [online: string, gym: string];
  clients: Scene;
  website: Scene;
  requests: Scene;
  plans: Scene;
  athleteDashboard: Scene;
  personal: Scene;
  athleteChat: Scene;
  today: Scene;
  week: Scene;
  meals: Scene;
};

export const roleCopy: Record<SiteLanguage, RoleCopy> = {
  ro: {
    dashboard: ["Dashboard", "Ziua ta de antrenor.", "Ana are o ședință la 8. Mara tocmai și-a terminat antrenamentul. Din Dashboard vezi cine urmează, câți clienți se antrenează azi și ce check-in-uri ai de verificat."],
    schedule: ["Program", "Săptămâna dintr-o privire.", "Vezi ședințele pe zile și ore. Alegi un interval liber, programezi clientul și îi asociezi antrenamentul. Dacă se schimbă ceva, muți ședința în calendar."],
    pdf: ["PDF cu AI", "Din PDF în planul clientului.", "Încarci un antrenament sau un plan alimentar. Pegas extrage exercițiile, seriile și repetările ori mesele și gramajele. Verifici rezultatul, corectezi ce e nevoie și salvezi."],
    stripe: ["Stripe", "Încasezi prin Stripe.", "Îți conectezi contul Stripe și îi atribui clientului un pachet. El confirmă plata în aplicație. În Pachete vezi tranzacțiile, veniturile lunii și câți clienți au plătit."],
    messages: ["Chat", "Discuți tehnica în chat.", "Mara îți scrie despre genuflexiuni. Îi trimiți un mesaj vocal sau o suni ca să discutați tehnica. Cu Starter sau Pro poți porni și un apel video. Clientul răspunde gratuit."],
    pdfTabs: ["Antrenament", "Nutriție", "Rezultat"],
    stripeTabs: ["Cont Stripe", "Încasări"],
    exampleLink: "Vezi site-ul lui Alex",
    returnLink: "Înapoi la turul Wings",
    intro: "Vrei să ridici mai mult și să te miști mai bine? Îți pregătesc un program de forță care ține cont de experiența ta și de timpul pe care îl ai.",
    approach: "Începem cu o discuție despre obiectivele tale. Stabilim câte zile poți ajunge la sală, alegem exercițiile și urmărim împreună cum evoluezi.",
    offers: ["Coaching online", "Antrenament în sală"],
    roles: ["Antrenor", "Mod Sportiv", "Client"],
    hints: ["Lucrezi cu clienți", "Te antrenezi pe cont propriu", "Ai un antrenor"],
    clients: ["Clienți", "Cu cine lucrezi azi?", "Vezi separat clienții de la sală și pe cei online. Din profilul fiecăruia îi urmărești progresul, programezi ședințe și ajustezi antrenamentele. Cu Wings Free antrenezi gratuit până la doi clienți activi."],
    website: ["Site", "Pagina ta de antrenor.", "Adaugă poze, specializări și pachete, apoi publică gratuit site-ul tău. Trimite linkul celor care te întreabă cum pot lucra cu tine."],
    requests: ["Cereri", "Mara vrea să înceapă.", "Din formularul de pe site, cererea Marei ajunge direct în Wings. Îi citești răspunsurile și discutați despre obiectivul ei. Lucrezi deja cu cineva? Îl poți invita direct prin cod."],
    plans: ["Planuri", "Un plan pentru fiecare.", "Pornești de la un șablon sau creezi un plan de la zero. Pentru Mara alegi trei zile de sală, stabilești seriile, repetările și pauzele, apoi îi pregătești meniul."],
    athleteDashboard: ["Dashboard", "Cum arată ziua ta?", "Pe ecranul „Azi” vezi dacă ai antrenament sau zi de pauză. Tot aici verifici următorul antrenament, bifezi obiceiurile și urmărești caloriile și greutatea."],
    athleteChat: ["Chat cu Pegasus", "Pegas îți răspunde.", "Ai trei zile pe săptămână pentru sală? Pe ecranul „Azi”, apasă pe Pegas și întreabă-l cum să-ți faci programul. Îți arată cum alegi zilele, adaugi exercițiile și salvezi planul."],
    personal: ["Progres", "Urmărește-ți progresul.", "Ai un obiectiv de greutate? Notează cum evoluezi, adaugă măsurători și compară fotografii în timp. Dacă ești și antrenor, progresul tău rămâne separat de cel al clienților."],
    today: ["Azi", "Ce ai de făcut azi?", "Deschizi Wings și vezi antrenamentul pregătit de antrenor, câte exerciții ai și cât durează. Tot aici găsești obiceiurile de azi și data următorului check-in."],
    week: ["Săptămână", "Săptămâna mea.", "Vezi ce ți-a pregătit antrenorul pentru azi. La fiecare exercițiu ai o demonstrație, numărul de serii și repetările. Începi antrenamentul direct din program."],
    meals: ["Nutriție", "Ce mai ai în meniu?", "Ai bifat trei mese din patru. La cină ai toast cu ou și avocado. Lângă poza fiecărei mese vezi caloriile și cantitățile de proteine, carbohidrați și grăsimi."],
  },
  en: {
    dashboard: ["Dashboard", "Your coaching day.", "Ana trains at 8. Mara just finished her workout. Your dashboard shows who’s next, how many clients are training today and which check-ins need attention."],
    schedule: ["Schedule", "Your week at a glance.", "See your sessions by day and time. Pick an open slot, book a client and assign the workout. If plans change, move the session in your calendar."],
    pdf: ["AI & PDF", "From PDF to client plan.", "Upload a workout or meal plan. Pegas extracts exercises, sets and reps or meals and quantities. Check the results, make any corrections and save."],
    stripe: ["Stripe", "Get paid with Stripe.", "Connect your Stripe account and assign a package to your client. They confirm payment in the app. In Packages, see transactions, monthly revenue and paying clients."],
    messages: ["Chat", "Feedback between sets.", "Mara has a question about her squat. Send a voice note or call to discuss technique. With Starter or Pro you can also start a video call. Clients answer for free."],
    pdfTabs: ["Workout", "Nutrition", "Result"],
    stripeTabs: ["Stripe account", "Revenue"],
    exampleLink: "Visit Alex’s website",
    returnLink: "Back to the Wings tour",
    intro: "Want to lift more and move better? I’ll build a strength programme around your experience and the time you have.",
    approach: "We start by discussing your goals. Together we decide how often you can train, choose your exercises and track your progress.",
    offers: ["Online coaching", "In-person training"],
    roles: ["Coach", "Athlete Mode", "Client"],
    hints: ["Coach your clients", "Train on your own", "Train with a coach"],
    clients: ["Clients", "Who’s training today?", "See your in-person and online clients in separate groups. Open a profile to review progress, book sessions and adjust workouts. Coach your first two active clients for free."],
    website: ["Website", "Your coaching website.", "Add photos, specialties and packages, then publish your site for free. When someone asks about working with you, send them your link."],
    requests: ["Applications", "Mara is ready to start.", "Mara fills out the form on your site. Read her answers in Wings and talk about her goals. Already working with someone? Invite them directly with a code."],
    plans: ["Plans", "A plan for each client.", "Start from a template or build a plan from scratch. Give Mara three gym days, set her reps, sets and rest times, then plan her meals."],
    athleteDashboard: ["Dashboard", "What’s on today?", "Open Today to see whether it’s a workout day or a rest day. Preview your next session, check off your habits and track your calories and weight in one place."],
    athleteChat: ["Chat with Pegasus", "Three days to train. What’s the plan?", "Tap Pegas on the Today screen in the app and tell him how often you can train. The sample chat shows how to choose your workout days and save your plan."],
    personal: ["Progress", "Track your own progress.", "Working toward a target weight? Log your weight, add measurements and compare photos over time. If you also coach, your progress stays separate from your clients’ records."],
    today: ["Today", "What’s on today?", "Open Wings to see the workout your coach assigned, how many exercises you have and how long it takes. Check today’s habits and your next check-in date."],
    week: ["Week", "My week.", "See what your coach has planned for today. Each exercise comes with a demo, sets and reps. Start your workout right from your weekly plan."],
    meals: ["Nutrition", "What’s left on the menu?", "You’ve checked off three meals out of four. Egg and avocado toast is on the menu for dinner. Each photo comes with the calories, protein, carbs and fat for that meal."],
  },
  de: {
    dashboard: ["Dashboard", "Dein Tag als Coach.", "Ana trainiert um 8 Uhr. Mara ist gerade fertig geworden. Im Dashboard siehst du, wer als Nächstes dran ist, wer heute trainiert und welche Check-ins anstehen."],
    schedule: ["Kalender", "Deine Woche im Blick.", "Sieh dir die Termine nach Tag und Uhrzeit an. Wähle einen freien Slot, buche den Kunden und weise das Training zu. Ändert sich etwas, verschiebst du den Termin im Kalender."],
    pdf: ["PDF mit KI", "Vom PDF zum Plan.", "Lade einen Trainings- oder Ernährungsplan hoch. Pegas liest Übungen, Sätze und Wiederholungen oder Mahlzeiten und Mengen aus. Prüfe die Ergebnisse, korrigiere sie bei Bedarf und speichere den Plan."],
    stripe: ["Stripe", "Zahlungen mit Stripe.", "Verbinde dein Stripe-Konto und weise dem Kunden ein Paket zu. Er bestätigt die Zahlung in der App. Unter Pakete siehst du Transaktionen, Monatsumsatz und zahlende Kunden."],
    messages: ["Chat", "Feedback zum Training.", "Mara hat eine Frage zur Kniebeuge. Schick ihr eine Sprachnachricht oder ruf sie an. Mit Starter oder Pro kannst du auch einen Videoanruf starten. Deine Kunden nehmen kostenlos teil."],
    pdfTabs: ["Training", "Ernährung", "Ergebnis"],
    stripeTabs: ["Stripe-Konto", "Einnahmen"],
    exampleLink: "Alex’ Website ansehen",
    returnLink: "Zurück zur Wings-Tour",
    intro: "Du möchtest stärker und beweglicher werden? Ich plane dein Krafttraining passend zu deiner Erfahrung und deinem Zeitbudget.",
    approach: "Zuerst besprechen wir deine Ziele. Wir planen deine Trainingstage, wählen die Übungen aus und verfolgen gemeinsam deine Fortschritte.",
    offers: ["Online-Coaching", "Training vor Ort"],
    roles: ["Coach", "Athletenmodus", "Kunde"],
    hints: ["Kunden betreuen", "Selbst trainieren", "Mit Coach trainieren"],
    clients: ["Kunden", "Wer trainiert heute?", "Deine Kunden vor Ort und online siehst du in getrennten Gruppen. Im Profil prüfst du Fortschritte, planst Termine und passt das Training an. Die ersten zwei aktiven Kunden betreust du kostenlos."],
    website: ["Website", "Deine Coaching-Website.", "Füge Fotos, Schwerpunkte und Pakete hinzu und veröffentliche deine Website kostenlos. Wer mit dir trainieren möchte, bekommt deinen Link."],
    requests: ["Anfragen", "Mara möchte loslegen.", "Mara füllt das Formular auf deiner Website aus. Lies ihre Antworten in Wings und besprecht ihre Ziele. Bestehende Kunden kannst du direkt per Code einladen."],
    plans: ["Pläne", "Ein individueller Plan.", "Nutze eine Vorlage oder beginne von vorn. Plane für Mara drei Trainingstage, lege Sätze, Wiederholungen und Pausen fest und stelle ihre Mahlzeiten zusammen."],
    athleteDashboard: ["Dashboard", "Was steht heute an?", "Unter „Heute“ siehst du, ob du trainierst oder einen Ruhetag hast. Schau dir deine nächste Einheit an, hake deine Gewohnheiten ab und behalte Kalorien und Gewicht im Blick."],
    athleteChat: ["Chat mit Pegasus", "Drei Tage Zeit fürs Training?", "Tippe in der App unter „Heute“ auf Pegas und sag ihm, wie oft du trainieren kannst. Der Beispielchat zeigt dir, wie du deine Trainingstage auswählst und deinen Plan speicherst."],
    personal: ["Fortschritt", "Dein eigenes Ziel.", "Erfasse dein Gewicht und deine Maße und vergleiche Fotos im Zeitverlauf. Wenn du auch als Coach arbeitest, bleiben deine Fortschritte von denen deiner Kunden getrennt."],
    today: ["Heute", "Was steht heute an?", "Sieh dir das Training deines Coaches an, mit Übungen und voraussichtlicher Dauer. Hier findest du auch deine täglichen Gewohnheiten und den nächsten Check-in."],
    week: ["Woche", "Meine Woche.", "Sieh dir an, was dein Coach für heute geplant hat. Zu jeder Übung siehst du die Bewegung, die Sätze und die Wiederholungen. Starte dein Training direkt im Wochenplan."],
    meals: ["Ernährung", "Was steht noch auf dem Speiseplan?", "Drei von vier Mahlzeiten sind abgehakt. Zum Abendessen gibt es Avocadotoast mit Ei. Neben jedem Foto siehst du die Kalorien und die Mengen an Eiweiß, Kohlenhydraten und Fett."],
  },
  es: {
    dashboard: ["Panel", "Tu día de entrenador.", "Ana entrena a las 8. Mara acaba de terminar su sesión. Consulta la próxima cita, cuántos clientes entrenan hoy y qué revisiones tienes pendientes."],
    schedule: ["Agenda", "Tu semana de un vistazo.", "Consulta las sesiones por día y hora. Elige un hueco libre, reserva la cita y asigna el entrenamiento. Si hay un cambio, mueve la sesión en el calendario."],
    pdf: ["PDF con IA", "Del PDF al plan.", "Sube una rutina o un plan de alimentación. Pegas extrae los ejercicios, las series y las repeticiones o las comidas y cantidades. Revisa el resultado, corrige lo necesario y guarda el plan."],
    stripe: ["Stripe", "Cobra con Stripe.", "Conecta tu cuenta de Stripe y asigna un paquete a tu cliente. El cliente confirma el pago en la app. En Paquetes puedes consultar las transacciones, los ingresos del mes y cuántos clientes han pagado."],
    messages: ["Chat", "Consejos entre series.", "Mara tiene una duda sobre sus sentadillas. Envíale un audio o llámala para hablar de la técnica. Con Starter o Pro también puedes iniciar una videollamada. El cliente responde gratis."],
    pdfTabs: ["Rutina", "Nutrición", "Resultado"],
    stripeTabs: ["Cuenta Stripe", "Ingresos"],
    exampleLink: "Ver la web de Alex",
    returnLink: "Volver al recorrido de Wings",
    intro: "¿Quieres ganar fuerza y mejorar tu movilidad? Te preparo un programa adaptado a tu experiencia y al tiempo que tienes.",
    approach: "Empezamos hablando de tus objetivos. Elegimos los días de entrenamiento, seleccionamos los ejercicios y medimos juntos tus progresos.",
    offers: ["Coaching online", "Entrenamiento en el gimnasio"],
    roles: ["Entrenador", "Modo Atleta", "Cliente"],
    hints: ["Entrena a tus clientes", "Entrena por tu cuenta", "Entrena con un profesional"],
    clients: ["Clientes", "¿Quién entrena hoy?", "Tus clientes presenciales y online aparecen en grupos separados. Abre un perfil para revisar el progreso, programar sesiones y ajustar la rutina. Entrena gratis a tus dos primeros clientes activos."],
    website: ["Web", "Tu web de entrenador.", "Añade fotos, especialidades y paquetes y publica tu web gratis. Comparte el enlace con quienes quieran entrenar contigo."],
    requests: ["Solicitudes", "Mara quiere empezar.", "Mara rellena el formulario de tu web. Lee sus respuestas en Wings y habla con ella sobre sus objetivos. ¿Ya entrenas a alguien? Invítalo directamente con un código."],
    plans: ["Planes", "Un plan para cada cliente.", "Usa una plantilla o empieza desde cero. Programa tres días de gimnasio para Mara, define las series, las repeticiones y los descansos y prepara su menú."],
    athleteDashboard: ["Panel", "¿Qué toca hoy?", "En «Hoy» ves si toca entrenar o descansar. Consulta tu próxima sesión, marca tus hábitos y revisa las calorías y el peso que has registrado."],
    athleteChat: ["Chat con Pegasus", "¿Tres días para entrenar?", "En la app, toca a Pegas en «Hoy» y dile cuántos días puedes entrenar. En el chat de ejemplo verás cómo elegir tus días de entrenamiento y guardar tu plan."],
    personal: ["Progreso", "Sigue tu evolución.", "Registra el peso y las medidas y compara tus fotos a lo largo del tiempo. Si también entrenas a otras personas, tu progreso se guarda por separado."],
    today: ["Hoy", "¿Qué toca hoy?", "Consulta la rutina que te ha preparado tu entrenador, el número de ejercicios y la duración estimada. También puedes ver tus hábitos de hoy y la fecha de tu próxima revisión."],
    week: ["Semana", "Mi semana.", "Consulta lo que te ha preparado tu entrenador para hoy. Cada ejercicio incluye una demostración, las series y las repeticiones. Empieza a entrenar desde tu plan semanal."],
    meals: ["Nutrición", "¿Qué queda en el menú?", "Ya has marcado tres de las cuatro comidas. Para cenar te queda una tostada de huevo y aguacate. Junto a cada foto ves las calorías, las proteínas, los hidratos y las grasas del plato."],
  },
  fr: {
    dashboard: ["Tableau de bord", "Ta journée de coach.", "Ana s’entraîne à 8 h. Mara vient de terminer sa séance. Repère le prochain rendez-vous, les entraînements du jour et les bilans à vérifier."],
    schedule: ["Planning", "Ta semaine en un coup d’œil.", "Retrouve tes séances par jour et par heure. Choisis un créneau, réserve-le pour ton client et attribue-lui son entraînement. Un imprévu ? Déplace la séance dans le calendrier."],
    pdf: ["PDF avec IA", "Du PDF au programme.", "Importe un entraînement ou un menu. Pegas extrait les exercices, les séries et les répétitions ou les repas et les quantités. Vérifie le résultat, corrige si besoin et enregistre."],
    stripe: ["Stripe", "Encaisse avec Stripe.", "Connecte ton compte Stripe et attribue une offre à ton client. Il confirme le paiement dans l’application. Retrouve les transactions, tes revenus du mois et le nombre de clients payants dans tes offres."],
    messages: ["Chat", "Un retour sur la séance.", "Mara a une question sur ses squats. Envoie-lui un message vocal ou appelle-la pour parler technique. Avec Starter ou Pro, tu peux aussi lancer un appel vidéo. Le client répond gratuitement."],
    pdfTabs: ["Entraînement", "Nutrition", "Résultat"],
    stripeTabs: ["Compte Stripe", "Revenus"],
    exampleLink: "Voir le site d’Alex",
    returnLink: "Retour à la démo Wings",
    intro: "Tu veux gagner en force et en mobilité ? Je te prépare un programme de musculation adapté à ton expérience et à ton emploi du temps.",
    approach: "On commence par discuter de tes objectifs. Ensemble, on choisit les jours et les exercices qui te conviennent et on suit tes progrès.",
    offers: ["Coaching en ligne", "Séance en salle"],
    roles: ["Coach", "Mode Athlète", "Client"],
    hints: ["Accompagne tes clients", "Entraîne-toi en solo", "Entraîne-toi avec un coach"],
    clients: ["Clients", "Qui s’entraîne aujourd’hui ?", "Tes clients en salle et à distance sont regroupés séparément. Ouvre un profil pour suivre les progrès, programmer les séances et adapter les exercices. Tes deux premiers clients actifs sont gratuits."],
    website: ["Site", "Ton site de coaching.", "Ajoute tes photos, tes spécialités et tes offres, puis publie ton site gratuitement. Partage ton lien avec les personnes qui souhaitent travailler avec toi."],
    requests: ["Demandes", "Mara veut se lancer.", "Mara remplit le formulaire sur ton site. Lis ses réponses dans Wings et discutez de ses objectifs. Tu as déjà des clients ? Invite-les directement avec un code."],
    plans: ["Programmes", "Un programme sur mesure.", "Pars d’un modèle ou crée un programme de zéro. Prévois trois séances par semaine pour Mara, fixe les séries, les répétitions et les pauses, puis prépare ses menus."],
    athleteDashboard: ["Tableau de bord", "Au programme aujourd’hui ?", "L’écran « Aujourd’hui » t’indique si c’est un jour d’entraînement ou de repos. Consulte ta prochaine séance, coche tes habitudes et suis tes calories et ton poids."],
    athleteChat: ["Chat avec Pegasus", "Trois jours pour t’entraîner ?", "Dans l’appli, touche Pegas sur l’écran « Aujourd’hui » et indique-lui tes disponibilités. L’exemple de conversation te montre comment choisir tes jours d’entraînement et enregistrer ton programme."],
    personal: ["Progrès", "Suis tes progrès.", "Note ton poids et tes mensurations et compare tes photos au fil du temps. Si tu es aussi coach, tes progrès restent séparés de ceux de tes clients."],
    today: ["Aujourd’hui", "Au programme du jour.", "Retrouve la séance préparée par ton coach, le nombre d’exercices et la durée estimée. Consulte tes habitudes du jour et la date de ton prochain bilan."],
    week: ["Semaine", "Ma semaine.", "Découvre la séance que ton coach a prévue pour aujourd’hui. Pour chaque exercice, tu vois le mouvement, les séries et les répétitions. Lance ta séance depuis le planning."],
    meals: ["Nutrition", "Que reste-t-il au menu ?", "Tu as coché trois repas sur quatre. Pour le dîner, il te reste un toast à l’œuf et à l’avocat. À côté de chaque photo, tu retrouves les calories, les protéines, les glucides et les lipides du repas."],
  },
  it: {
    dashboard: ["Dashboard", "La tua giornata da coach.", "Ana si allena alle 8. Mara ha appena finito la sessione. Nella dashboard vedi il prossimo appuntamento, gli allenamenti di oggi e i check-in da controllare."],
    schedule: ["Agenda", "La settimana a colpo d’occhio.", "Controlla le sessioni per giorno e ora. Scegli uno spazio libero, prenotalo per un cliente e assegna l’allenamento. Se cambia qualcosa, sposta la sessione nel calendario."],
    pdf: ["PDF con IA", "Dal PDF al piano.", "Carica un allenamento o un piano alimentare. Pegas estrae esercizi, serie e ripetizioni oppure pasti e quantità. Controlla il risultato, correggi se necessario e salva."],
    stripe: ["Stripe", "Incassa con Stripe.", "Collega Stripe e assegna un pacchetto al cliente, che conferma il pagamento nell’app. In Pacchetti controlli le transazioni, le entrate del mese e il numero di clienti paganti."],
    messages: ["Chat", "Un consiglio tra le serie.", "Mara ha un dubbio sullo squat. Mandale un vocale o chiamala per parlare della tecnica. Con Starter o Pro puoi anche avviare una videochiamata. Il cliente risponde gratis."],
    pdfTabs: ["Allenamento", "Nutrizione", "Risultato"],
    stripeTabs: ["Conto Stripe", "Entrate"],
    exampleLink: "Visita il sito di Alex",
    returnLink: "Torna al tour di Wings",
    intro: "Vuoi migliorare forza e mobilità? Preparo un programma di allenamento in base alla tua esperienza e al tempo che hai.",
    approach: "Partiamo dai tuoi obiettivi. Scegliamo i giorni di allenamento e gli esercizi e seguiamo i tuoi progressi insieme.",
    offers: ["Coaching online", "Allenamento in palestra"],
    roles: ["Coach", "Modalità Atleta", "Cliente"],
    hints: ["Segui i tuoi clienti", "Allenati in autonomia", "Allenati con un coach"],
    clients: ["Clienti", "Chi si allena oggi?", "I clienti in palestra e online sono divisi in due gruppi. Apri un profilo per controllare i progressi, fissare le sessioni e adattare la scheda. Segui gratis i primi due clienti attivi."],
    website: ["Sito", "Il tuo sito da coach.", "Aggiungi foto, specializzazioni e pacchetti e pubblica il sito gratis. Condividi il link con chi vuole allenarsi con te."],
    requests: ["Richieste", "Mara vuole iniziare.", "Mara compila il modulo sul tuo sito. Leggi le risposte in Wings e parlate dei suoi obiettivi. Hai già dei clienti? Invitali direttamente con un codice."],
    plans: ["Piani", "Un piano per ogni cliente.", "Parti da un modello o crea un piano da zero. Scegli per Mara tre giorni in palestra, imposta serie, ripetizioni e pause, poi prepara il suo menù."],
    athleteDashboard: ["Dashboard", "Cosa ti aspetta oggi?", "In «Oggi» vedi se è un giorno di allenamento o di riposo. Controlla la prossima sessione, spunta le tue abitudini e tieni d’occhio calorie e peso."],
    athleteChat: ["Chat con Pegasus", "Tre giorni per allenarti?", "Nell’app, tocca Pegas nella schermata «Oggi» e digli quanti giorni puoi allenarti. La chat di esempio ti mostra come scegliere i giorni di allenamento e salvare la scheda."],
    personal: ["Progressi", "Segui i tuoi progressi.", "Registra peso e misure e confronta le foto nel tempo. Se sei anche coach, i tuoi progressi restano separati da quelli dei clienti."],
    today: ["Oggi", "Cosa ti aspetta oggi?", "Apri Wings per vedere la sessione preparata dal coach, il numero di esercizi e la durata prevista. Trovi anche le abitudini di oggi e la data del prossimo check-in."],
    week: ["Settimana", "La mia settimana.", "Scopri cosa ti ha preparato il coach per oggi. Per ogni esercizio trovi una dimostrazione, le serie e le ripetizioni. Avvia l’allenamento dal programma settimanale."],
    meals: ["Nutrizione", "Cosa resta nel menù?", "Hai spuntato tre pasti su quattro. Per cena ti aspetta un toast con uovo e avocado. Accanto a ogni foto trovi calorie, proteine, carboidrati e grassi del pasto."],
  },
};

export const tourScenes = [
  { role: 0, id: "trainer-dashboard", clip: "coach", text: "dashboard" },
  { role: 0, id: "trainer-schedule", clip: "workout", text: "schedule" },
  { role: 0, id: "trainer-pdf", clip: "workout", text: "pdf" },
  { role: 0, id: "trainer-stripe", clip: "progress", text: "stripe" },
  { role: 0, id: "trainer-website", clip: "languages", text: "website" },
  { role: 0, id: "trainer-chat", clip: "chat", text: "messages" },
  { role: 0, id: "trainer-clients", clip: "coach", text: "clients" },
  { role: 0, id: "trainer-plans", clip: "workout", text: "plans" },
  { role: 0, id: "trainer-requests", clip: "chat", text: "requests" },
  { role: 1, id: "athlete-dashboard", clip: "languages", text: "athleteDashboard" },
  { role: 1, id: "workout", clip: "workout", text: 0 },
  { role: 1, id: "nutrition", clip: "nutrition", text: 1 },
  { role: 1, id: "athlete-progress", clip: "progress", text: "personal" },
  { role: 1, id: "athlete-chat", clip: "chat", text: "athleteChat" },
  { role: 2, id: "client-today", clip: "workout", text: "today" },
  { role: 2, id: "client-week", clip: "workout", text: "week" },
  { role: 2, id: "client-nutrition", clip: "nutrition", text: "meals" },
  { role: 2, id: "progress", clip: "progress", text: 2 },
  { role: 2, id: "chat", clip: "chat", text: 3 },
  { role: 2, id: "languages", clip: "languages", text: 4 },
] as const;

export const trainerScreens = {
  "trainer-pdf": ["trainer-pdf", "trainer-importing", "trainer-review"],
  "trainer-stripe": ["trainer-stripe", "trainer-revenue"],
} as const;

export function coachExamplePath(locale: SiteLanguage) {
  return `/coach/preview/example/${locale}`;
}
