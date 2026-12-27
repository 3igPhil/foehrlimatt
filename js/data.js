/*
  ============================================================
  CONTENT FILE: this is the file you edit every month.
  ============================================================
  - Dates are always written as "YYYY-MM-DD" (e.g. "2026-10-17").
  - Past dates are hidden automatically, so you can leave old
    entries in place or delete them, whichever you prefer.
  - Each entry is wrapped in { } and separated by a comma.
  - Text goes inside "double quotes".
*/

const SITE_DATA = {

  // Current status of the ski lift, shown at the top of the Skilift page.
  // Change it when the lift opens or closes, e.g. "Der Skilift ist heute geöffnet."
  skiliftStatus: "Der Skilift bleibt bis zum nächsten Schneefall geschlossen.",

  // Opening days of the bar. Add the dates for the coming month here.
  openingDays: [
    { date: "2027-01-16", from: "11:00", to: "16:30", note: "Lauberhornabfahrt der Männer" },
    { date: "2027-01-17", from: "11:00", to: "16:30", note: "" },
    { date: "2027-02-20", from: "11:00", to: "19:00", note: "Super-G Frauen Lenzerheide und Abfahrt Männer Garmisch" },
    { date: "2027-02-21", from: "09:30", to: "17:00", note: "Super-G Frauen Lenzerheide" },
    { date: "2027-03-20", from: "17:00", to: "00:00", note: "Fondueplausch mit Anmeldung" },
    { date: "2027-04-18", from: "09:00", to: "16:30", note: "Sonntagsbrunch mit Anmeldung, ab 13:00 normaler Hüttenbetrieb" },
    { date: "2027-05-30", from: "09:00", to: "16:30", note: "" },
    { date: "2027-06-27", from: "09:00", to: "16:30", note: "" },
    { date: "2027-07-18", from: "09:00", to: "16:30", note: "" },
    { date: "2027-08-15", from: "09:00", to: "16:30", note: "" },
    { date: "2027-09-26", from: "09:00", to: "16:30", note: "" },
    { date: "2027-10-17", from: "09:00", to: "16:30", note: "" },
    { date: "2027-11-21", from: "09:00", to: "16:30", note: "" },
    { date: "2027-12-19", from: "09:00", to: "16:30", note: "" }
    
  ],

  // Special events. "image" is optional: put a file into the images
  // folder and write its path, e.g. "images/saisoneroeffnung.jpg".
  events: [
    {
      date: "2027-01-16",
      time: "12:30",
      title: "Lauberhornabfahrt",
      text: "Liveübertragung der legendären Lauberhornabfahrt",
      image: "images/Lauberhornrennen.jpg"
    },
    {
      date: "2027-02-20",
      time: "12:00",
      title: "Skirennen Public Viewing",
      text: "Liveübertragung des Super-G der Frauen in der Lenzerheide und der Abfahrt der Männer in Garmisch-Partenkirchen",
      image: "images/Frauen_Super-G.jpg"
    },
    {
      date: "2027-02-21",
      time: "12:00",
      title: "Skirennen Public Viewing",
      text: "Liveübertragung des Super-G der Frauen in der Lenzerheide",
      image: "images/Frauen_Super-G_2.jpg"
    },
    {
      date: "2027-03-20",
      time: "17:00",
      title: "Fondueplausch",
      text: "Gemütlicher Fondueplausch in der Skihütte mit Liveübertragung der Rennen des Weltcupfinals",
      image: "images/Fondueplausch.jpg"
    },
    {
      date: "2027-04-18",
      time: "09:30",
      title: "Sonntagsbrunch",
      text: "Gemütlicher Sonntagsbrunch in der Skihütte. Anschliessend ab 13:00 Uhr normaler Hüttenbetrieb",
      image: "images/Sonntagsbrunch.jpeg"
    }
    
    

  ],

  // News posts, newest first is not required: they are sorted automatically.
  news: [
    {
      date: "2026-12-02",
      title: "Die Renovation der Skihütte ist in vollem Gange",
      text: "Dank vieler Arbeitsstunden der fleissigen freiwilligen Helferinnen und Helfer des STV Wegenstetten \
      unter der Leitung der Skiliftkommission nimmt die Hütte langsam Form an. Durch den sichtbaren \
      Fortschritt steigt beim Hüttenteam die Vorfreude auf die anstehende Eröffnung."
    },
    {
      date: "2026-10-05",
      title: "Erstes Meeting des neu gegründeten Hüttenteams",
      text: "Viele Ideen, riesige Motivation und jede Menge Tatendrang: Die erste offizielle Sitzung des Hüttenteams\
       war ein voller Erfolg! Die ersten Events sind bereits geplant, damit der grossen Eröffnung nichts mehr im Weg \
       steht. Bis es so weit ist, gibt es aber noch einiges zu tun – packen wir's an!"
    }
  ]
};
