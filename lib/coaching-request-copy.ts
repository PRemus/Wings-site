export const leadLocales = ['en','ro','it','de','fr','es'] as const;
export type LeadLocale = typeof leadLocales[number];
const labels = {
  apply: ["Apply for coaching","Aplică pentru coaching","Candidati per il coaching","Für Coaching bewerben","Postuler pour un coaching","Solicitar coaching"],
  contact: ["Contact applicant","Contactează solicitantul","Contatta il candidato","Person kontaktieren","Contacter la personne","Contactar a la persona"],
  requests: ["Coaching Requests","Cereri de coaching","Richieste di coaching","Coaching-Anfragen","Demandes de coaching","Solicitudes de coaching"],
  mine: ["My Coaching Applications","Cererile mele de coaching","Le mie richieste di coaching","Meine Coaching-Anfragen","Mes demandes de coaching","Mis solicitudes de coaching"],
  firstName: ["First name","Prenume","Nome","Vorname","Prénom","Nombre"],
  lastName: ["Last name","Nume de familie","Cognome","Nachname","Nom","Apellido"],
  email: ["Email address","Adresă de email","Indirizzo email","E-Mail-Adresse","Adresse e-mail","Correo electrónico"],
  phone: ["Phone in international format","Telefon în format internațional","Telefono in formato internazionale","Telefon im internationalen Format","Téléphone au format international","Teléfono en formato internacional"],
  country: ["Country","Țară","Paese","Land","Pays","País"],
  city: ["City","Oraș","Città","Ort","Ville","Ciudad"],
  language: ["Preferred language","Limba preferată","Lingua preferita","Bevorzugte Sprache","Langue préférée","Idioma preferido"],
  goals: ["Fitness goals","Obiective fitness","Obiettivi fitness","Fitnessziele","Objectifs fitness","Objetivos de fitness"],
  fat_loss: ["Lose weight","Slăbește","Perdere peso","Abnehmen","Perdre du poids","Perder peso"],
  muscle_growth: ["Build muscle","Crește masa musculară","Aumentare la massa muscolare","Muskeln aufbauen","Prendre du muscle","Ganar músculo"],
  body_recomposition: ["Body recomposition","Recompunere corporală","Ricomposizione corporea","Körperrekomposition","Recomposition corporelle","Recomposición corporal"],
  strength_training: ["Improve strength","Dezvoltă-ți forța","Aumentare la forza","Kraft steigern","Gagner en force","Aumentar fuerza"],
  general_fitness: ["Improve fitness","Îmbunătățește condiția fizică","Migliorare la forma fisica","Fitness verbessern","Améliorer sa forme","Mejorar la condición física"],
  competition_preparation: ["Competition preparation","Pregătire pentru competiții","Preparazione alle gare","Wettkampfvorbereitung","Préparation aux compétitions","Preparación para competir"],
  lifestyle_coaching: ["Improve lifestyle","Îmbunătățește stilul de viață","Migliorare lo stile di vita","Lebensstil verbessern","Améliorer son mode de vie","Mejorar el estilo de vida"],
  other: ["Other","Altul","Altro","Sonstiges","Autre","Otro"],
  experience: ["Training experience","Experiență de antrenament","Esperienza di allenamento","Trainingserfahrung","Expérience sportive","Experiencia de entrenamiento"],
  beginner: ["Beginner","Începător","Principiante","Anfänger","Débutant","Principiante"],
  intermediate: ["Intermediate","Intermediar","Intermedio","Fortgeschritten","Intermédiaire","Intermedio"],
  advanced: ["Advanced","Avansat","Avanzato","Erfahren","Avancé","Avanzado"],
  competitive: ["Competitive athlete","Sportiv de competiție","Atleta agonista","Wettkampfsportler","Athlète de compétition","Atleta de competición"],
  mode: ["Coaching format","Formatul de coaching","Formato del coaching","Coaching-Format","Format de coaching","Formato de coaching"],
  online: ["Online","Online","Online","Online","En ligne","En línea"],
  in_person: ["In person","În persoană","In presenza","Vor Ort","En personne","Presencial"],
  hybrid: ["Hybrid","Hibrid","Ibrido","Hybrid","Hybride","Híbrido"],
  coaching: ["Coaching services","Servicii de coaching","Servizi di coaching","Coaching-Leistungen","Services de coaching","Servicios de coaching"],
  workout: ["Workout coaching","Coaching pentru antrenament","Coaching di allenamento","Trainingscoaching","Coaching sportif","Coaching de entrenamiento"],
  nutrition: ["Nutrition coaching","Coaching nutrițional","Coaching nutrizionale","Ernährungscoaching","Coaching nutritionnel","Coaching nutricional"],
  complete: ["Complete coaching","Coaching complet","Coaching completo","Komplettes Coaching","Accompagnement complet","Coaching completo"],
  package: ["Coaching package","Pachet de coaching","Pacchetto di coaching","Coaching-Paket","Offre de coaching","Paquete de coaching"],
  any: ["Any","Oricare","Qualsiasi","Alle","Tous","Cualquiera"],
  noPackage: ["No preference","Fără preferință","Nessuna preferenza","Keine Präferenz","Sans préférence","Sin preferencia"],
  budget: ["Estimated budget","Buget estimat","Budget stimato","Geschätztes Budget","Budget estimé","Presupuesto estimado"],
  currency: ["Currency","Monedă","Valuta","Währung","Devise","Moneda"],
  period: ["Billing period","Perioadă de facturare","Periodo di fatturazione","Abrechnungszeitraum","Période de facturation","Periodo de facturación"],
  objective: ["What are your main goals?","Care sunt obiectivele tale principale?","Quali sono i tuoi obiettivi principali?","Was sind deine wichtigsten Ziele?","Quels sont tes objectifs principaux ?","¿Cuáles son tus objetivos principales?"],
  lookingFor: ["What are you looking for in a coach?","Ce cauți la un antrenor?","Cosa cerchi in un coach?","Was suchst du bei einem Coach?","Que recherches-tu chez un coach ?","¿Qué buscas en un entrenador?"],
  start: ["When would you like to start?","Când ai vrea să începi?","Quando vorresti iniziare?","Wann möchtest du anfangen?","Quand souhaites-tu commencer ?","¿Cuándo te gustaría empezar?"],
  message: ["Additional message","Mesaj suplimentar","Messaggio aggiuntivo","Zusätzliche Nachricht","Message complémentaire","Mensaje adicional"],
  optional: ["Optional details","Detalii opționale","Dettagli facoltativi","Optionale Angaben","Détails facultatifs","Detalles opcionales"],
  consent: ["I agree to share this application and my contact details with this coach.","Sunt de acord ca cererea și datele mele de contact să fie transmise acestui antrenor.","Acconsento a condividere la richiesta e i miei contatti con questo coach.","Ich stimme zu, die Anfrage und meine Kontaktdaten mit diesem Coach zu teilen.","J’accepte de transmettre ma demande et mes coordonnées à ce coach.","Acepto compartir mi solicitud y mis datos de contacto con este entrenador."],
  privacy: ["Privacy policy","Politică de confidențialitate","Informativa sulla privacy","Datenschutz","Politique de confidentialité","Política de privacidad"],
  formNote: ["A package selection is a preference. Leave medical information out of this form.","Alegerea unui pachet exprimă o preferință. Păstrează informațiile medicale în afara acestui formular.","La scelta di un pacchetto indica una preferenza. Lascia fuori i dati medici.","Die Paketauswahl ist eine Präferenz. Lass Gesundheitsdaten in diesem Formular weg.","Le choix d’une offre exprime une préférence. Évite les informations médicales dans ce formulaire.","La selección de un paquete es una preferencia. Evita incluir datos médicos en este formulario."],
  send: ["Send application","Trimite cererea","Invia la richiesta","Anfrage senden","Envoyer la demande","Enviar solicitud"],
  sent: ["Your application has been sent!","Cererea ta a fost trimisă!","La tua richiesta è stata inviata!","Deine Anfrage wurde gesendet!","Ta demande a été envoyée !","¡Se ha enviado tu solicitud!"],
  nextSteps: ["Your coach will review your application and get back to you.","Antrenorul va analiza cererea și te va contacta.","Il coach esaminerà la richiesta e ti contatterà.","Dein Coach prüft die Anfrage und meldet sich bei dir.","Le coach examinera ta demande et te recontactera.","El entrenador revisará tu solicitud y se pondrá en contacto contigo."],
  checkEmail: ["Check your email to send your application.","Verifică emailul pentru a trimite cererea.","Controlla l’email per inviare la richiesta.","Prüfe deine E-Mails, um die Anfrage zu senden.","Consulte tes e-mails pour envoyer ta demande.","Consulta tu correo para enviar la solicitud."],
  verify: ["Verify email","Verifică emailul","Verifica l’email","E-Mail bestätigen","Vérifier l’e-mail","Verificar correo"],
  recover: ["Email me a new link","Trimite-mi un link nou","Inviami un nuovo link","Neuen Link per E-Mail senden","M’envoyer un nouveau lien","Enviarme un enlace nuevo"],
  confirm: ["Start my coaching journey","Începe colaborarea","Inizia il mio percorso","Mein Coaching starten","Commencer mon accompagnement","Empezar mi acompañamiento"],
  confirmBody: ["Confirm that you want to work with this coach. Package assignment and payment are handled separately.","Confirmă că vrei să lucrezi cu acest antrenor. Pachetul și plata sunt gestionate separat.","Conferma di voler lavorare con questo coach. Pacchetto e pagamento sono gestiti separatamente.","Bestätige die Zusammenarbeit. Pakete und Zahlungen werden separat verwaltet.","Confirme que tu souhaites travailler avec ce coach. L’offre et le paiement sont gérés séparément.","Confirma que quieres colaborar con este entrenador. El paquete y el pago se gestionan por separado."],
  status: ["Status","Stare","Stato","Status","Statut","Estado"],
  pending_verification: ["Pending verification","În așteptarea verificării","In attesa di verifica","Bestätigung ausstehend","En attente de vérification","Pendiente de verificación"],
  new: ["New","Nouă","Nuova","Neu","Nouvelle","Nueva"],
  in_review: ["In review","În analiză","In esame","In Prüfung","En cours d’examen","En revisión"],
  in_discussion: ["In discussion","În discuție","In discussione","Im Gespräch","En discussion","En conversación"],
  accepted: ["Accepted · awaiting confirmation","Acceptată · așteaptă confirmarea","Accettata · in attesa di conferma","Angenommen · Bestätigung ausstehend","Acceptée · en attente de confirmation","Aceptada · pendiente de confirmación"],
  converted: ["Collaboration started","Colaborare începută","Collaborazione iniziata","Zusammenarbeit begonnen","Collaboration commencée","Colaboración iniciada"],
  declined: ["Declined","Refuzată","Rifiutata","Abgelehnt","Refusée","Rechazada"],
  withdrawn: ["Withdrawn","Retrasă","Ritirata","Zurückgezogen","Retirée","Retirada"],
  expired: ["Expired","Expirată","Scaduta","Abgelaufen","Expirée","Caducada"],
  unavailable: ["Coaching applications are currently unavailable.","Cererile de coaching sunt momentan indisponibile.","Le richieste di coaching non sono disponibili al momento.","Coaching-Anfragen sind derzeit nicht verfügbar.","Les demandes de coaching sont momentanément indisponibles.","Las solicitudes de coaching no están disponibles por ahora."],
  invalid: ["Check the information you entered and try again.","Verifică informațiile introduse și încearcă din nou.","Controlla i dati e riprova.","Überprüfe deine Angaben und versuche es erneut.","Vérifie les informations saisies et réessaie.","Revisa los datos e inténtalo de nuevo."],
  oldLink: ["This link is unavailable or expired.","Acest link este indisponibil sau a expirat.","Questo link non è disponibile o è scaduto.","Dieser Link ist nicht verfügbar oder abgelaufen.","Ce lien est indisponible ou expiré.","Este enlace no está disponible o ha caducado."],
  capacity: ["This coach has reached their client limit.","Acest antrenor a atins limita de clienți.","Questo coach ha raggiunto il limite di clienti.","Dieser Coach hat sein Kundenlimit erreicht.","Ce coach a atteint sa limite de clients.","Este entrenador ha alcanzado su límite de clientes."],
  connected: ["This account already has a coach.","Acest cont are deja un antrenor.","Questo account ha già un coach.","Dieses Konto hat bereits einen Coach.","Ce compte a déjà un coach.","Esta cuenta ya tiene entrenador."],
  duplicate: ["An active application already exists for this coach.","Există deja o cerere activă pentru acest antrenor.","Esiste già una richiesta attiva per questo coach.","Für diesen Coach besteht bereits eine aktive Anfrage.","Une demande active existe déjà pour ce coach.","Ya existe una solicitud activa para este entrenador."],
  rate: ["Too many attempts. Try again later.","Prea multe încercări. Revino mai târziu.","Troppi tentativi. Riprova più tardi.","Zu viele Versuche. Versuche es später erneut.","Trop de tentatives. Réessaie plus tard.","Demasiados intentos. Vuelve a intentarlo más tarde."],
  withdraw: ["Withdraw application","Retrage cererea","Ritira la richiesta","Anfrage zurückziehen","Retirer la demande","Retirar solicitud"],
  removeData: ["Delete application data","Șterge datele cererii","Elimina i dati della richiesta","Anfragedaten löschen","Supprimer les données de la demande","Eliminar datos de la solicitud"],
  openApp: ["Open Wings","Deschide Wings","Apri Wings","Wings öffnen","Ouvrir Wings","Abrir Wings"],
  noRequests: ["No applications here yet.","Momentan nu sunt cereri aici.","Non ci sono ancora richieste.","Hier gibt es noch keine Anfragen.","Aucune demande pour l’instant.","Aún no hay solicitudes."],
  nameSearch: ["Search by name","Caută după nume","Cerca per nome","Nach Namen suchen","Rechercher par nom","Buscar por nombre"],
  date: ["Date","Dată","Data","Datum","Date","Fecha"],
  source: ["Source","Sursă","Fonte","Quelle","Source","Origen"],
  newest: ["Newest first","Cele mai noi întâi","Più recenti prima","Neueste zuerst","Les plus récentes","Más recientes primero"],
  oldest: ["Oldest first","Cele mai vechi întâi","Meno recenti prima","Älteste zuerst","Les plus anciennes","Más antiguas primero"],
  unread: ["Unread","Necitite","Non lette","Ungelesen","Non lues","Sin leer"],
  archive: ["Archive","Arhivează","Archivia","Archivieren","Archiver","Archivar"],
  unarchive: ["Restore from archive","Scoate din arhivă","Ripristina dall’archivio","Aus Archiv wiederherstellen","Sortir des archives","Restaurar del archivo"],
  history: ["Activity history","Istoricul activității","Cronologia attività","Aktivitätsverlauf","Historique d’activité","Historial de actividad"],
  notes: ["Private notes","Notițe private","Note private","Private Notizen","Notes privées","Notas privadas"],
  followup: ["Follow-up date","Data de revenire","Data di ricontatto","Wiedervorlagedatum","Date de relance","Fecha de seguimiento"],
  reminder: ["Send a reminder","Trimite un memento","Invia un promemoria","Erinnerung senden","Envoyer un rappel","Enviar recordatorio"],
  review: ["Mark as in review","Marchează în analiză","Segna in esame","Als in Prüfung markieren","Marquer en cours d’examen","Marcar en revisión"],
  discuss: ["Mark as in discussion","Marchează în discuție","Segna in discussione","Als im Gespräch markieren","Marquer en discussion","Marcar en conversación"],
  accept: ["Accept application","Acceptă cererea","Accetta la richiesta","Anfrage annehmen","Accepter la demande","Aceptar solicitud"],
  decline: ["Decline application","Refuză cererea","Rifiuta la richiesta","Anfrage ablehnen","Refuser la demande","Rechazar solicitud"],
  conversation: ["Conversation","Conversație","Conversazione","Unterhaltung","Conversation","Conversación"],
  sendMessage: ["Send message","Trimite mesajul","Invia il messaggio","Nachricht senden","Envoyer le message","Enviar mensaje"],
  settings: ["Application settings","Setări pentru cereri","Impostazioni delle richieste","Anfrageeinstellungen","Paramètres des demandes","Ajustes de solicitudes"],
  accepting: ["Accept coaching applications","Acceptă cereri de coaching","Accetta richieste di coaching","Coaching-Anfragen annehmen","Accepter les demandes de coaching","Aceptar solicitudes de coaching"],
  available: ["Accepting new clients","Acceptă clienți noi","Accetta nuovi clienti","Nimmt neue Kunden an","Accepte de nouveaux clients","Acepta nuevos clientes"],
  introduction: ["Application introduction","Introducere pentru formular","Introduzione del modulo","Einleitung zur Anfrage","Introduction au formulaire","Introducción del formulario"],
  responseTime: ["Estimated response time","Timp estimat de răspuns","Tempo di risposta stimato","Geschätzte Antwortzeit","Délai de réponse estimé","Tiempo estimado de respuesta"],
  prefill: ["Use my Wings name","Folosește numele din Wings","Usa il mio nome su Wings","Meinen Wings-Namen verwenden","Utiliser mon nom Wings","Usar mi nombre de Wings"],
  accountEmail: ["Your verified account email will be used.","Se va folosi adresa verificată a contului tău.","Verrà usato l’indirizzo verificato del tuo account.","Deine bestätigte Konto-E-Mail wird verwendet.","L’adresse vérifiée de ton compte sera utilisée.","Se utilizará el correo verificado de tu cuenta."],
  blockAccount: ["Sign in or create a client account to confirm.","Autentifică-te sau creează un cont de client pentru a confirma.","Accedi o crea un account cliente per confermare.","Melde dich an oder erstelle ein Kundenkonto.","Connecte-toi ou crée un compte client pour confirmer.","Inicia sesión o crea una cuenta de cliente para confirmar."],
  acceptBody: ["The applicant will be invited to confirm the collaboration.","Solicitantul va fi invitat să confirme colaborarea.","La persona potrà confermare la collaborazione.","Die Person wird zur Bestätigung eingeladen.","La personne sera invitée à confirmer la collaboration.","La persona recibirá una invitación para confirmar."],
} as const;
export type LeadLabel = keyof typeof labels;
export function leadCopy(locale?: string) {
  const index = Math.max(0, leadLocales.findIndex((item) => item === locale));
  return (key: LeadLabel) => labels[key][index];
}
export const leadGoals = ['fat_loss','muscle_growth','body_recomposition','strength_training','general_fitness','competition_preparation','lifestyle_coaching','other'] as const;
export const leadExperience = ['beginner','intermediate','advanced','competitive'] as const;
export const leadModes = ['online','in_person','hybrid'] as const;
export const leadServices = ['workout','nutrition','complete'] as const;
export const leadStatuses = ['pending_verification','new','in_review','in_discussion','accepted','converted','declined','withdrawn','expired'] as const;
export const leadSources = ['mobile_marketplace','web_marketplace','coach_website','instagram','tiktok','facebook','referral','other','unknown'] as const;
export const leadCurrency = ['EUR','RON','MDL','USD','GBP','CHF','CAD','AUD'] as const;
export const leadPeriods = ['session','week','month','quarter','year','one_time','credits'] as const;
export function leadError(error: unknown): LeadLabel {
  const code = error instanceof Error ? error.message : '';
  if (code === 'client_limit_reached') return 'capacity';
  if (code === 'coach_request_already_connected') return 'connected';
  if (code === 'coach_request_duplicate') return 'duplicate';
  if (code === 'coach_request_rate_limit') return 'rate';
  if (['coach_request_link_invalid','coach_request_expired'].includes(code)) return 'oldLink';
  if (['coach_request_invalid','coach_request_package_changed'].includes(code)) return 'invalid';
  return 'unavailable';
}
