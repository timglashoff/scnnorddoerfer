/**
 * Heimspiele des SC Norddörfer.
 *
 * ACHTUNG – diese Liste ist ein Abzug, kein Live-Feed.
 * Einmalig übernommen von den Mannschaftsseiten auf fussball.de
 * (Saison 2026/27, zuletzt abgeglichen am 27.12.2026).
 *
 * So wird sie aktualisiert:
 *   1. Auf der Vereinsseite bei fussball.de jede Mannschaft öffnen
 *      https://www.fussball.de/verein/sc-norddoerfer-schleswig-holstein/-/id/00ES8GN8JC000094VV0AG08LVUPGND5I
 *   2. Aus dem Spielplan die Partien heraussuchen, bei denen der SCN Heimrecht hat
 *   3. Hier eintragen und `heimspieleStand` hochsetzen
 *   4. Im Winter zusätzlich `hallenturniere` nachziehen
 *
 * Dauerhaft besser ist das Spielplan-Widget von fussball.de. Es wird fest auf
 * eine Domain registriert; seit sc-norddoerfer.de live ist, lässt es sich
 * erzeugen (Konto mit Vereinszugriff nötig). Siehe README.
 *
 * Vergangene Partien werden automatisch ausgeblendet: beim Bauen der Seite
 * und zusätzlich im Browser, damit die Liste auch ohne neuen Build stimmt.
 */

export type Heimspiel = {
  /** Anstoß als lokale Zeit, Format JJJJ-MM-TTThh:mm */
  anstoss: string;
  /** Mannschaft des SCN, passend zu den Namen in verein.ts */
  mannschaft: string;
  gegner: string;
  wettbewerb: string;
};

export const heimspieleStand = '27.12.2026';

export const heimspiele: Heimspiel[] = [
  // --- März 2027 ---
  { anstoss: '2027-03-05T19:30', mannschaft: 'Herren', gegner: 'SG Mitte NF II', wettbewerb: 'Kreisklasse A' },
  { anstoss: '2027-03-19T19:30', mannschaft: 'Herren', gegner: 'SZ Arlewatt II', wettbewerb: 'Kreisklasse A' },

  // --- April 2027 ---
  { anstoss: '2027-04-09T19:30', mannschaft: 'Herren', gegner: 'SG Drelsdorf/Goldebek', wettbewerb: 'Kreisklasse A' },
  { anstoss: '2027-04-23T19:30', mannschaft: 'Herren', gegner: 'SG Wiedingharde-Emmelsbüll', wettbewerb: 'Kreisklasse A' },

  // --- Mai 2027 ---
  { anstoss: '2027-05-02T13:00', mannschaft: 'Damen', gegner: 'FSV Wyk-Föhr', wettbewerb: 'Kreisklasse A' },
];

/**
 * Hallenturniere mit SCN-Beteiligung. Sie finden auswärts statt und stehen
 * deshalb getrennt von den Heimspielen. Quelle ist der Vereinsspielplan auf
 * fussball.de (Wettbewerb "Hallen-Kreisturnier", Spielstätten einblenden).
 */
export type Hallenturnier = {
  /** Anstoß des ersten SCN-Spiels, lokale Zeit, Format JJJJ-MM-TTThh:mm */
  anstoss: string;
  /** Anstoß des letzten SCN-Spiels – danach verschwindet das Turnier */
  letztesSpiel: string;
  mannschaft: string;
  halle: string;
  ort: string;
};

export const hallenturniere: Hallenturnier[] = [
  { anstoss: '2027-01-16T14:11', letztesSpiel: '2027-01-16T16:12', mannschaft: 'D-Jugend', halle: 'Sporthalle Niebüll', ort: 'Uhlebüller Str. 15, 25899 Niebüll' },
  { anstoss: '2027-01-17T14:41', letztesSpiel: '2027-01-17T17:59', mannschaft: 'C-Jugend', halle: 'Friesenhalle', ort: '25920 Risum-Lindholm' },
  { anstoss: '2027-01-24T10:28', letztesSpiel: '2027-01-24T13:16', mannschaft: 'Damen', halle: 'Sporthalle Langenhorn', ort: 'Schoolstraat, 25842 Langenhorn' },
  { anstoss: '2027-02-07T09:41', letztesSpiel: '2027-02-07T12:59', mannschaft: 'E-Jugend', halle: 'Friesenhalle', ort: '25920 Risum-Lindholm' },
];

/** Turniere, bei denen noch SCN-Spiele anstehen, aufsteigend sortiert. */
export function kommendeHallenturniere(jetzt = new Date()): Hallenturnier[] {
  return hallenturniere
    .filter((t) => new Date(t.letztesSpiel).getTime() >= jetzt.getTime())
    .sort((a, b) => a.anstoss.localeCompare(b.anstoss));
}

/** Partien ab jetzt, aufsteigend sortiert. */
export function kommendeHeimspiele(jetzt = new Date()): Heimspiel[] {
  return heimspiele
    .filter((s) => new Date(s.anstoss).getTime() >= jetzt.getTime())
    .sort((a, b) => a.anstoss.localeCompare(b.anstoss));
}

const tagFormat = new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
const zeitFormat = new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit' });
const monatFormat = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric' });

export const spielTag = (s: Pick<Heimspiel, 'anstoss'>) => tagFormat.format(new Date(s.anstoss));
export const spielZeit = (s: Pick<Heimspiel, 'anstoss'>) => zeitFormat.format(new Date(s.anstoss)) + ' Uhr';
export const spielMonat = (s: Heimspiel) => monatFormat.format(new Date(s.anstoss));
