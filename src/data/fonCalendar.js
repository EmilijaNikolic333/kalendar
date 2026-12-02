import { toIso } from "../utils/dates.js";

// Izvor: https://mas.fon.bg.ac.rs/kalendar-aktivnosti/ (školska 2026/27.)
// Rokovi za studijski program Međunarodno poslovanje i menadžment nisu uneti.
//
// Da dodaš ili izmeniš aktivnost, menjaj samo ovaj niz:
//   from – datum (GGGG-MM-DD)
//   to   – (opciono) poslednji dan, ako aktivnost traje više dana
//   text – naziv
const RAW = [
  { from: "2026-12-07", to: "2026-12-12", text: "Prezentacija i izbor predmeta" },
  { from: "2026-12-31", text: "Nema nastave" },

  { from: "2027-01-01", to: "2027-01-07", text: "Prijava ispita" },
  { from: "2027-01-11", text: "Ispravke prijava" },
  { from: "2027-01-11", to: "2027-01-23", text: "Januarski ispitni rok" },
  { from: "2027-01-25", text: "Početak bloka 2 nastave" },
  { from: "2027-01-29", text: "Rok za zaključivanje zapisnika" },

  { from: "2027-02-26", to: "2027-03-04", text: "Prijava ispita" },
  { from: "2027-03-05", text: "Ispravke prijava" },
  { from: "2027-03-08", to: "2027-03-20", text: "Martovski ispitni rok" },
  { from: "2027-03-22", text: "Početak bloka 3 nastave" },
  { from: "2027-03-26", text: "Rok za zaključivanje zapisnika" },

  { from: "2027-04-30", to: "2027-05-06", text: "Prijava ispita" },
  { from: "2027-05-07", text: "Ispravke prijava" },
  { from: "2027-05-10", to: "2027-05-22", text: "Majski ispitni rok" },
  { from: "2027-05-24", text: "Rok za zaključivanje zapisnika" },

  { from: "2027-05-25", to: "2027-05-30", text: "Prijava ispita" },
  { from: "2027-05-31", text: "Ispravke prijava" },
  { from: "2027-05-31", to: "2027-06-12", text: "Junski ispitni rok" },
  { from: "2027-06-17", text: "Rok za prijavu teme master rada" },
  { from: "2027-06-18", text: "Rok za zaključivanje zapisnika" },
  { from: "2027-06-29", text: "Veće studijskih programa – odobravanje tema" },

  { from: "2027-08-13", to: "2027-08-19", text: "Prijava ispita" },
  { from: "2027-08-20", text: "Ispravke prijava" },
  { from: "2027-08-23", to: "2027-09-04", text: "Septembarski ispitni rok" },
  { from: "2027-09-04", text: "Rok za zaključivanje zapisnika" },
  { from: "2027-09-04", to: "2027-09-06", text: "Prijava ispita" },
  { from: "2027-09-06", text: "EduVirtus – rok za postavljanje master rada" },
  { from: "2027-09-07", text: "Ispravke prijava" },
  { from: "2027-09-08", to: "2027-09-14", text: "Oktobarski ispitni rok" },
  { from: "2027-09-13", text: "Komisija – odobravanje master rada" },
  { from: "2027-09-18", text: "Rok za zaključivanje zapisnika" },
  { from: "2027-09-23", to: "2027-09-26", text: "Odbrane master radova" },
];

// "2027-01-07" -> "7. 1."
const short = (iso) => {
  const [, m, d] = iso.split("-").map(Number);
  return `${d}. ${m}.`;
};

// Svaki dan višednevne aktivnosti je posebna stavka; group ih povezuje
export const FON_EVENTS = RAW.flatMap((a, i) => {
  const days = [];
  const [y, m, d] = a.from.split("-").map(Number);
  const last = a.to ?? a.from;
  for (const dt = new Date(y, m - 1, d); toIso(dt) <= last; dt.setDate(dt.getDate() + 1)) {
    days.push(toIso(dt));
  }
  return days.map((date) => ({
    id: `fon-${i}-${date}`,
    group: `fon-${i}`,
    type: "fon",
    date,
    time: "",
    end: "23:59",
    text: a.text,
    range: a.to ? `${short(a.from)} – ${short(a.to)}` : null,
  }));
});
