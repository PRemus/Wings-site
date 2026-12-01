import type { SiteLanguage } from "./site-language.ts";

export const metaPrivacyCopy: Record<
  SiteLanguage,
  { name: string; title: string; paragraphs: string[]; settings: string }
> = {
  en: {
    name: "English",
    title: "Meta Pixel and advertising measurement",
    settings: "Cookie settings",
    paragraphs: [
      "When configured, Wings uses Meta Pixel to measure the effectiveness of its Facebook and Instagram advertising: visits to public marketing pages, app-download clicks, successful waitlist signups and verified new web subscriptions. A download click does not prove installation or mobile account registration. Meta Pixel is not loaded until you explicitly consent to marketing cookies. Analytics and marketing have separate choices; refusing either does not prevent use of Wings.",
      "The provider is Meta Platforms Ireland Limited. After consent, Meta receives technical connection information such as IP address and browser/device information, cookie identifiers, permitted public-page/campaign URLs and the selected event data. Meta may associate this information with your Meta account. Wings does not send names, email addresses, phone numbers, passwords, health records or form contents in event parameters, and does not enable automatic advanced matching or automatic event detection in this integration. Meta may process information outside the EEA under its applicable data-protection arrangements.",
      "The legal basis for this optional processing is your consent under Article 6(1)(a) GDPR and the applicable rules on non-essential cookies. Meta may set identifiers such as _fbp and, when applicable, _fbc after consent. Our separate localStorage record remembers your choices for up to 180 days. A temporary sessionStorage record helps associate a checkout return with a backend-confirmed subscription and prevent duplicate conversion events; it is not sent as event parameters.",
      "You can refuse or withdraw marketing consent at any time using Cookie settings in the footer. Withdrawal stops future Wings Meta events, removes accessible _fbp/_fbc cookies and optional conversion markers, and reloads the page once to unload the SDK. It does not undo processing already performed by Meta. For privacy requests, contact wings.app@yahoo.com. See Meta's privacy and cookie information and the Wings Cookie Policy for more details.",
    ],
  },
  ro: {
    name: "Română",
    title: "Meta Pixel și măsurarea reclamelor",
    settings: "Setări cookie",
    paragraphs: [
      "Când este configurat, Wings folosește Meta Pixel pentru a măsura eficiența reclamelor de pe Facebook și Instagram: vizite pe paginile publice de prezentare, clickuri pentru descărcarea aplicației, înscrieri reușite pe lista de așteptare și abonamente web noi confirmate. Un click de descărcare nu dovedește instalarea sau înregistrarea unui cont în aplicație. Meta Pixel nu se încarcă înainte de consimțământul explicit pentru cookie-uri de marketing. Analiza și marketingul au alegeri separate; refuzul nu împiedică folosirea Wings.",
      "Furnizorul este Meta Platforms Ireland Limited. După consimțământ, Meta primește informații tehnice precum adresa IP, informații despre browser/dispozitiv, identificatori cookie, URL-uri publice/de campanie permise și datele evenimentului ales. Meta poate asocia aceste informații cu contul tău Meta. Wings nu trimite nume, emailuri, numere de telefon, parole, date de sănătate sau conținutul formularelor în parametrii evenimentelor și nu activează potrivirea avansată automată ori detectarea automată a evenimentelor în această integrare. Meta poate prelucra date în afara SEE, conform propriilor măsuri aplicabile de protecție a datelor.",
      "Temeiul legal este consimțământul, conform articolului 6 alineatul (1) litera (a) GDPR și regulilor aplicabile cookie-urilor neesențiale. După consimțământ, Meta poate seta identificatori precum _fbp și, când se aplică, _fbc. O înregistrare separată în localStorage reține alegerile timp de cel mult 180 de zile. O înregistrare temporară în sessionStorage asociază revenirea din checkout cu un abonament confirmat de backend și previne conversiile duplicate; nu este trimisă în parametrii evenimentelor.",
      "Poți refuza sau retrage oricând consimțământul pentru marketing din Setări cookie, în subsolul paginii. Retragerea oprește evenimentele Wings viitoare către Meta, șterge cookie-urile _fbp/_fbc accesibile și marcajele opționale de conversie și reîncarcă pagina o singură dată pentru eliminarea SDK-ului. Nu anulează prelucrările deja efectuate de Meta. Pentru solicitări privind datele personale: wings.app@yahoo.com. Consultă și informațiile Meta despre confidențialitate și cookie-uri, precum și Politica de cookie-uri Wings.",
    ],
  },
  it: {
    name: "Italiano",
    title: "Meta Pixel e misurazione pubblicitaria",
    settings: "Impostazioni cookie",
    paragraphs: [
      "Quando configurato, Wings usa Meta Pixel per misurare l'efficacia degli annunci su Facebook e Instagram: visite alle pagine pubbliche, clic per scaricare l'app, iscrizioni alla lista d'attesa riuscite e nuovi abbonamenti web verificati. Un clic non dimostra l'installazione o la registrazione nell'app. Meta Pixel non viene caricato prima del consenso esplicito ai cookie di marketing. Analisi e marketing hanno scelte separate; il rifiuto non impedisce l'uso di Wings.",
      "Il fornitore è Meta Platforms Ireland Limited. Dopo il consenso, Meta riceve informazioni tecniche quali indirizzo IP, browser/dispositivo, identificatori cookie, URL pubblici/di campagna consentiti e i dati dell'evento selezionato. Meta può associarli al tuo account Meta. Wings non invia nomi, email, telefoni, password, dati sanitari o contenuti dei moduli nei parametri degli eventi e non abilita la corrispondenza avanzata automatica o il rilevamento automatico degli eventi. Meta può trattare informazioni fuori dallo SEE secondo le proprie misure applicabili di protezione dei dati.",
      "La base giuridica è il consenso ai sensi dell'articolo 6(1)(a) GDPR e delle norme sui cookie non necessari. Dopo il consenso, Meta può impostare identificatori quali _fbp e, se applicabile, _fbc. Un record separato in localStorage conserva le scelte per un massimo di 180 giorni. Un record temporaneo in sessionStorage collega il ritorno dal checkout a un abbonamento confermato dal backend ed evita eventi duplicati; non viene inviato nei parametri degli eventi.",
      "Puoi rifiutare o revocare il consenso al marketing in qualsiasi momento da Impostazioni cookie nel piè di pagina. La revoca interrompe i futuri eventi Wings verso Meta, elimina i cookie _fbp/_fbc accessibili e i marcatori di conversione facoltativi e ricarica la pagina una volta per rimuovere l'SDK. Non annulla il trattamento già effettuato da Meta. Per richieste sulla privacy: wings.app@yahoo.com. Consulta anche le informazioni Meta su privacy e cookie e l'Informativa sui cookie di Wings.",
    ],
  },
  de: {
    name: "Deutsch",
    title: "Meta Pixel und Werbemessung",
    settings: "Cookie-Einstellungen",
    paragraphs: [
      "Wenn konfiguriert, misst Wings mit Meta Pixel die Wirksamkeit von Facebook- und Instagram-Werbung: Besuche öffentlicher Seiten, App-Download-Klicks, erfolgreiche Wartelistenanmeldungen und bestätigte neue Web-Abonnements. Ein Klick bestätigt weder Installation noch Registrierung in der App. Meta Pixel wird erst nach ausdrücklicher Einwilligung in Marketing-Cookies geladen. Analyse und Marketing werden getrennt gewählt; eine Ablehnung verhindert nicht die Nutzung von Wings.",
      "Anbieter ist Meta Platforms Ireland Limited. Nach Einwilligung erhält Meta technische Verbindungsdaten wie IP-Adresse, Browser-/Geräteinformationen, Cookie-Kennungen, zulässige öffentliche Seiten-/Kampagnen-URLs und ausgewählte Ereignisdaten. Meta kann diese mit deinem Meta-Konto verknüpfen. Wings sendet keine Namen, E-Mail-Adressen, Telefonnummern, Passwörter, Gesundheitsdaten oder Formularinhalte als Ereignisparameter und aktiviert weder automatischen erweiterten Abgleich noch automatische Ereigniserkennung. Meta kann Daten außerhalb des EWR nach seinen geltenden Datenschutzregelungen verarbeiten.",
      "Rechtsgrundlage ist deine Einwilligung gemäß Artikel 6 Absatz 1 Buchstabe a DSGVO und den geltenden Regeln für nicht notwendige Cookies. Meta kann nach Einwilligung Kennungen wie _fbp und gegebenenfalls _fbc setzen. Ein gesonderter localStorage-Eintrag speichert die Auswahl bis zu 180 Tage. Ein vorübergehender sessionStorage-Eintrag ordnet die Checkout-Rückkehr einem vom Backend bestätigten Abonnement zu und verhindert doppelte Ereignisse; er wird nicht als Ereignisparameter übermittelt.",
      "Du kannst die Marketing-Einwilligung jederzeit über Cookie-Einstellungen im Footer verweigern oder widerrufen. Der Widerruf stoppt zukünftige Wings-Ereignisse an Meta, entfernt zugängliche _fbp/_fbc-Cookies und optionale Konversionsmarkierungen und lädt die Seite einmal neu, um das SDK zu entfernen. Bereits erfolgte Verarbeitung durch Meta wird dadurch nicht rückgängig gemacht. Datenschutzanfragen: wings.app@yahoo.com. Weitere Informationen enthalten Metas Datenschutz- und Cookie-Hinweise und die Wings-Cookie-Richtlinie.",
    ],
  },
  fr: {
    name: "Français",
    title: "Meta Pixel et mesure publicitaire",
    settings: "Paramètres des cookies",
    paragraphs: [
      "Lorsqu'il est configuré, Wings utilise Meta Pixel pour mesurer l'efficacité des publicités Facebook et Instagram : visites des pages publiques, clics de téléchargement, inscriptions réussies à la liste d'attente et nouveaux abonnements web vérifiés. Un clic ne prouve ni installation ni inscription dans l'application. Meta Pixel n'est chargé qu'après votre consentement explicite aux cookies marketing. Analyse et marketing font l'objet de choix séparés ; le refus n'empêche pas l'utilisation de Wings.",
      "Le fournisseur est Meta Platforms Ireland Limited. Après consentement, Meta reçoit des données techniques telles que l'adresse IP, des informations sur le navigateur/appareil, des identifiants de cookies, les URL publiques/de campagne autorisées et les données de l'événement sélectionné. Meta peut les associer à votre compte Meta. Wings n'envoie ni noms, emails, téléphones, mots de passe, données de santé ni contenu des formulaires dans les paramètres d'événements et n'active ni correspondance avancée automatique ni détection automatique des événements. Meta peut traiter des informations hors de l'EEE selon ses dispositions applicables de protection des données.",
      "La base juridique est votre consentement au titre de l'article 6(1)(a) du RGPD et des règles relatives aux cookies non essentiels. Meta peut déposer après consentement des identifiants tels que _fbp et, le cas échéant, _fbc. Un enregistrement localStorage séparé conserve vos choix pendant au plus 180 jours. Un enregistrement sessionStorage temporaire relie le retour du paiement à un abonnement confirmé par le backend et évite les doublons ; il n'est pas transmis dans les paramètres d'événements.",
      "Vous pouvez refuser ou retirer votre consentement marketing à tout moment via Paramètres des cookies dans le pied de page. Le retrait arrête les futurs événements Wings vers Meta, supprime les cookies _fbp/_fbc accessibles et les marqueurs facultatifs de conversion et recharge la page une fois pour retirer le SDK. Il n'annule pas les traitements déjà effectués par Meta. Demandes relatives à la vie privée : wings.app@yahoo.com. Consultez les informations Meta sur la confidentialité et les cookies ainsi que la politique relative aux cookies de Wings.",
    ],
  },
  es: {
    name: "Español",
    title: "Meta Pixel y medición publicitaria",
    settings: "Configuración de cookies",
    paragraphs: [
      "Cuando está configurado, Wings utiliza Meta Pixel para medir la eficacia de los anuncios de Facebook e Instagram: visitas a páginas públicas, clics de descarga, registros correctos en la lista de espera y nuevas suscripciones web verificadas. Un clic no demuestra instalación ni registro en la aplicación. Meta Pixel solo se carga tras el consentimiento explícito para cookies de marketing. Análisis y marketing tienen opciones separadas; rechazarlas no impide utilizar Wings.",
      "El proveedor es Meta Platforms Ireland Limited. Tras el consentimiento, Meta recibe datos técnicos como la dirección IP, información del navegador/dispositivo, identificadores de cookies, URL públicas/de campaña permitidas y los datos del evento seleccionado. Meta puede asociarlos con tu cuenta de Meta. Wings no envía nombres, emails, teléfonos, contraseñas, datos de salud ni contenido de formularios en los parámetros de los eventos y no activa la coincidencia avanzada automática ni la detección automática de eventos. Meta puede tratar información fuera del EEE conforme a sus medidas aplicables de protección de datos.",
      "La base jurídica es tu consentimiento conforme al artículo 6(1)(a) del RGPD y las normas sobre cookies no esenciales. Tras el consentimiento, Meta puede establecer identificadores como _fbp y, cuando corresponda, _fbc. Un registro localStorage separado conserva tus preferencias hasta 180 días. Un registro sessionStorage temporal relaciona el regreso del checkout con una suscripción confirmada por el backend y evita eventos duplicados; no se envía en los parámetros de los eventos.",
      "Puedes rechazar o retirar el consentimiento de marketing en cualquier momento desde Configuración de cookies, en el pie de página. La retirada detiene los futuros eventos Wings hacia Meta, elimina las cookies _fbp/_fbc accesibles y los marcadores opcionales de conversión y recarga la página una vez para retirar el SDK. No revierte el tratamiento ya realizado por Meta. Solicitudes de privacidad: wings.app@yahoo.com. Consulta también la información de Meta sobre privacidad y cookies y la Política de cookies de Wings.",
    ],
  },
};
