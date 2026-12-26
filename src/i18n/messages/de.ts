import type { Messages } from "./en";

const de: Messages = {
  siteName: "Kelvin in RGB",
  suggestion: {
    available: "Diese Seite gibt es auch auf Deutsch.",
    view: "Auf Deutsch ansehen",
    close: "Schließen",
  },
  nav: {
    github: "GitHub-Repository",
    theme: "Design",
    toggleTheme: "Design wechseln",
    light: "Hell",
    dark: "Dunkel",
    system: "System",
    language: "Sprache",
    changeLanguage: "Sprache ändern",
  },
  controls: {
    kelvinLabel: "Farbtemperatur wählen:",
    brightnessLabel: "Helligkeit wählen (%):",
    kelvin: "Kelvin",
    brightness: "Helligkeit",
    decrease: "{name} verringern",
    increase: "{name} erhöhen",
    reset: "{name} zurücksetzen",
    animate: "Animieren",
    stopAnimation: "Animation stoppen",
  },
  preview: {
    fullScreen: "Vollbild",
    exitFullScreen: "Vollbild beenden",
  },
  presets: {
    title: "Voreinstellungen",
    description: "Farbtemperatur gängiger Lichtquellen",
    source: "Quelle",
    use: "{value} verwenden",
    items: {
      draperPoint:
        "Draper-Punkt, ab dem fast alle festen Körper durch Schwarzkörperstrahlung sichtbar zu glühen beginnen",
      heatingElements: "Die meisten handelsüblichen elektrischen Heizelemente",
      matchFlame: "Streichholzflamme",
      lowPressureSodium: "Natriumdampf-Niederdrucklampen (LPS/SOX)",
      candleFlame: "Kerzenflamme",
      highPressureSodium: "Natriumdampf-Hochdrucklampen (HPS/SON)",
      softWhiteIncandescent: "Glühlampen in Softweiß",
      softWhiteCfl: "Kompaktleuchtstoff- und LED-Lampen in „Softweiß“",
      warmWhiteCfl: "Kompaktleuchtstoff- und LED-Lampen in Warmweiß",
      studioLamps: "Studiolampen",
      photofloods: "Fotolampen (Photofloods)",
      studioCp: "Studiolicht „CP“",
      horizonDaylight: "Tageslicht am Horizont",
      daylight: "Tageslicht",
      overcast: "Bedeckter Himmel",
      ledScreen: "LED-Bildschirm",
      lcdCrtScreen: "LCD-/CRT-Bildschirm",
      polewardSky: "Klarer blauer Himmel in Polrichtung",
      upperLimit:
        "Theoretische Obergrenze nach Berechnungen der Schwarzkörperstrahlung",
    },
  },
  spectrum: {
    title: "Farbspektrum",
    range: "Von {min} K bis {max} K",
    algorithm: "Algorithmus",
  },
};

export default de;
