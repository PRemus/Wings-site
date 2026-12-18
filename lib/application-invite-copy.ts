const strings = {
  invite: ['Invitation','Invitație','Invito','Einladung','Invitation','Invitación'],
  confirm: ['Accept {name}’s application?','Accepți cererea lui {name}?','Accetti la richiesta di {name}?','Möchtest du die Anfrage von {name} annehmen?','Accepter la demande de {name} ?','¿Aceptas la solicitud de {name}?'],
  confirmEmail: ['We’ll send the invitation to {email}.','Trimitem invitația pe {email}.','Invieremo l’invito a {email}.','Wir senden die Einladung an {email}.','Nous enverrons l’invitation à {email}.','Enviaremos la invitación a {email}.'],
  confirmManual: ['You can share the invitation by WhatsApp or SMS.','Poți trimite invitația pe WhatsApp sau prin SMS.','Puoi condividere l’invito via WhatsApp o SMS.','Du kannst die Einladung per WhatsApp oder SMS teilen.','Tu peux partager l’invitation par WhatsApp ou SMS.','Puedes compartir la invitación por WhatsApp o SMS.'],
  limit: ['{name} wants to work with you. You reached the {limit}-client limit on {plan}.','{name} vrea să lucreze cu tine. Ai atins limita de {limit} clienți din planul {plan}.','{name} vuole lavorare con te. Hai raggiunto il limite di {limit} clienti del piano {plan}.','{name} möchte mit dir arbeiten. Dein {plan}-Tarif erlaubt bis zu {limit} Kunden.','{name} veut travailler avec toi. Tu as atteint la limite de {limit} clients du forfait {plan}.','{name} quiere trabajar contigo. Alcanzaste el límite de {limit} clientes del plan {plan}.'],
  upgrade: ['Upgrade to {plan}','Treci pe {plan}','Passa a {plan}','Zu {plan} wechseln','Passer à {plan}','Cambiar a {plan}'],
  retrySync: ['Your purchase is being verified. Try again shortly.','Achiziția se verifică. Încearcă din nou în câteva clipe.','L’acquisto è in verifica. Riprova tra poco.','Dein Kauf wird geprüft. Versuche es gleich erneut.','Ton achat est en cours de vérification. Réessaie dans un instant.','Se está verificando tu compra. Vuelve a intentarlo en breve.'],
  alreadyClient: ['This person is already your client.','Persoana face deja parte din lista ta de clienți.','Questa persona è già tua cliente.','Diese Person ist bereits dein Kunde.','Cette personne fait déjà partie de tes clients.','Esta persona ya es tu cliente.'],
  openClient: ['Open client profile','Deschide profilul clientului','Apri il profilo del cliente','Kundenprofil öffnen','Ouvrir le profil du client','Abrir el perfil del cliente'],
  emailed: ['Invitation sent','Invitația a fost trimisă','Invito inviato','Einladung gesendet','Invitation envoyée','Invitación enviada'],
  emailFailed: ['The email could not be sent. Share the invitation using one of these options.','Emailul nu a putut fi trimis. Poți partaja invitația prin una dintre opțiunile de mai jos.','Non è stato possibile inviare l’email. Condividi l’invito con una di queste opzioni.','Die E-Mail konnte nicht gesendet werden. Teile die Einladung über eine dieser Optionen.','L’envoi de l’e-mail a échoué. Partage l’invitation avec l’une de ces options.','El correo no pudo enviarse. Comparte la invitación con una de estas opciones.'],
  expires: ['Expires {date}','Expiră la {date}','Scade il {date}','Läuft am {date} ab','Expire le {date}','Caduca el {date}'],
  code: ['Invitation code','Cod de invitație','Codice di invito','Einladungscode','Code d’invitation','Código de invitación'],
  sent: ['Sent','Trimisă','Inviato','Gesendet','Envoyée','Enviada'],
  used: ['Used','Folosită','Utilizzato','Verwendet','Utilisée','Usada'],
  expired: ['Expired','Expirată','Scaduto','Abgelaufen','Expirée','Caducada'],
  revoked: ['Revoked','Anulată','Annullato','Widerrufen','Annulée','Anulada'],
  resend: ['Resend','Retrimite','Invia di nuovo','Erneut senden','Renvoyer','Reenviar'],
  shareManual: ['Share manually','Partajează manual','Condividi manualmente','Manuell teilen','Partager manuellement','Compartir manualmente'],
  copyMessage: ['Copy message','Copiază mesajul','Copia il messaggio','Nachricht kopieren','Copier le message','Copiar mensaje'],
  revoke: ['Revoke invitation','Anulează invitația','Annulla l’invito','Einladung widerrufen','Annuler l’invitation','Anular la invitación'],
  revokePrompt: ['This code will stop working. You can accept the application again later.','Codul va deveni inutilizabil. Poți accepta din nou cererea mai târziu.','Il codice smetterà di funzionare. Potrai accettare di nuovo la richiesta.','Der Code wird ungültig. Du kannst die Anfrage später erneut annehmen.','Ce code cessera de fonctionner. Tu pourras accepter la demande de nouveau.','El código dejará de funcionar. Podrás aceptar la solicitud de nuevo.'],
  resendLimit: ['You can resend at most five times in 24 hours.','Poți retrimite invitația de cel mult cinci ori în 24 de ore.','Puoi reinviare l’invito al massimo cinque volte in 24 ore.','Du kannst die Einladung höchstens fünfmal in 24 Stunden erneut senden.','Tu peux renvoyer l’invitation au maximum cinq fois en 24 heures.','Puedes reenviar la invitación como máximo cinco veces en 24 horas.'],
  joined: ['{name} created an account','{name} și-a creat contul','{name} ha creat un account','{name} hat ein Konto erstellt','{name} a créé son compte','{name} creó su cuenta'],
  joinedBody: ['Open their profile in Wings.','Deschide profilul în Wings.','Apri il profilo in Wings.','Öffne das Profil in Wings.','Ouvre son profil dans Wings.','Abre su perfil en Wings.'],
  initialIntake: ['Initial questionnaire','Chestionar inițial','Questionario iniziale','Erster Fragebogen','Questionnaire initial','Cuestionario inicial'],
  invited: ['{name} invited you to Wings','{name} te-a invitat în Wings','{name} ti ha invitato in Wings','{name} hat dich zu Wings eingeladen','{name} t’a invité dans Wings','{name} te invitó a Wings'],
  sender: ['{name} via Wings','{name} prin Wings','{name} tramite Wings','{name} über Wings','{name} via Wings','{name} a través de Wings'],
  create: ['Create your account','Creează-ți contul','Crea il tuo account','Konto erstellen','Créer mon compte','Crea tu cuenta'],
  open: ['Open in the app','Deschide în aplicație','Apri nell’app','In der App öffnen','Ouvrir dans l’application','Abrir en la aplicación'],
  useCode: ['Use this code when you sign up in Wings.','Folosește acest cod la înregistrarea în Wings.','Usa questo codice quando ti registri in Wings.','Verwende diesen Code bei der Registrierung in Wings.','Utilise ce code pour t’inscrire dans Wings.','Usa este código al registrarte en Wings.'],
  invalid: ['This invitation is unavailable.','Această invitație nu este disponibilă.','Questo invito non è disponibile.','Diese Einladung ist nicht verfügbar.','Cette invitation est indisponible.','Esta invitación no está disponible.'],
  expiredLink: ['This invitation has expired. Ask your coach for a new one.','Invitația a expirat. Cere-i antrenorului o invitație nouă.','L’invito è scaduto. Chiedine uno nuovo al tuo coach.','Diese Einladung ist abgelaufen. Bitte deinen Coach um eine neue.','Cette invitation a expiré. Demande à ton coach de t’en envoyer une nouvelle.','Esta invitación caducó. Pide otra a tu entrenador.'],
  usedLink: ['This invitation has already been used.','Invitația a fost deja folosită.','Questo invito è già stato utilizzato.','Diese Einladung wurde bereits verwendet.','Cette invitation a déjà été utilisée.','Esta invitación ya se usó.'],
  revokedLink: ['This invitation was revoked.','Invitația a fost anulată.','Questo invito è stato annullato.','Diese Einladung wurde widerrufen.','Cette invitation a été annulée.','Esta invitación fue anulada.'],
  linkAccount: ['Accept the invitation','Acceptă invitația','Accetta l’invito','Einladung annehmen','Accepter l’invitation','Aceptar la invitación'],
  wrongAccount: ['To use this invitation, sign in with a client account that is available to connect to a coach.','Pentru a folosi invitația, intră într-un cont de client care nu este deja legat de un antrenor.','Per usare l’invito, accedi con un account cliente disponibile per il collegamento a un coach.','Melde dich mit einem Kundenkonto an, das noch keinem Coach zugeordnet ist.','Connecte-toi avec un compte client qui peut encore être associé à un coach.','Inicia sesión con una cuenta de cliente que pueda vincularse a un entrenador.'],
  signIn: ['I already have an account','Am deja un cont','Ho già un account','Ich habe bereits ein Konto','J’ai déjà un compte','Ya tengo una cuenta'],
  copy: ['Copy','Copiază','Copia','Kopieren','Copier','Copiar'],
  copied: ['Copied','Copiat','Copiato','Kopiert','Copié','Copiado'],
} satisfies Record<string, [string, string, string, string, string, string]>;

export type InviteCopyKey = keyof typeof strings;
export function applicationInviteText(locale: string) {
  const index = Math.max(0, ['en', 'ro', 'it', 'de', 'fr', 'es'].indexOf(locale.toLowerCase().split('-')[0]));
  return (key: InviteCopyKey, values: Record<string, string | number> = {}) =>
    strings[key][index].replace(/\{(\w+)\}/g, (match, name: string) => Object.hasOwn(values, name) ? String(values[name]) : match);
}

export const invitationOrigin = 'https://www.wingsapp.fit';
export const invitationStores = {
  ios: 'https://apps.apple.com/app/wings-fly-to-your-goals/id6763399605',
  android: 'https://play.google.com/store/apps/details?id=com.wings.flytoyourgoals',
};

export function applicationJoinUrl(code: string) {
  return invitationOrigin + '/join/' + encodeURIComponent(code);
}

export function invitationMessage(code: string, trainerName: string, locale: string) {
  const t = applicationInviteText(locale);
  return [t('invited', { name: trainerName }), applicationJoinUrl(code), t('code') + ' ' + code].join('\n');
}
