import type { Messages } from "./en";

const fr: Messages = {
  siteName: "Kelvin en RGB",
  suggestion: {
    available: "Cette page est aussi disponible en français.",
    view: "Voir en français",
    close: "Fermer",
  },
  nav: {
    github: "Dépôt GitHub",
    theme: "Thème",
    toggleTheme: "Changer de thème",
    light: "Clair",
    dark: "Sombre",
    system: "Système",
    language: "Langue",
    changeLanguage: "Changer de langue",
  },
  controls: {
    kelvinLabel: "Choisissez la température de couleur :",
    brightnessLabel: "Choisissez la luminosité (%) :",
    kelvin: "Kelvin",
    brightness: "Luminosité",
    decrease: "Diminuer {name}",
    increase: "Augmenter {name}",
    reset: "Réinitialiser {name}",
    animate: "Animer",
    stopAnimation: "Arrêter l'animation",
  },
  preview: {
    fullScreen: "Plein écran",
    exitFullScreen: "Quitter le plein écran",
  },
  presets: {
    title: "Préréglages",
    description: "Température de couleur des sources de lumière courantes",
    source: "Source",
    use: "Utiliser {value}",
    items: {
      draperPoint:
        "Point de Draper, où presque tous les objets solides commencent à luire visiblement en raison du rayonnement du corps noir",
      heatingElements: "La plupart des résistances chauffantes électriques",
      matchFlame: "Flamme d'allumette",
      lowPressureSodium: "Lampes au sodium basse pression (LPS/SOX)",
      candleFlame: "Flamme de bougie",
      highPressureSodium: "Lampes au sodium haute pression (HPS/SON)",
      softWhiteIncandescent: "Lampes à incandescence blanc doux",
      softWhiteCfl: "Lampes fluocompactes et LED « blanc doux »",
      warmWhiteCfl: "Lampes fluocompactes et LED blanc chaud",
      studioLamps: "Lampes de studio",
      photofloods: "Photofloods",
      studioCp: "Éclairage de studio « CP »",
      horizonDaylight: "Lumière du jour à l'horizon",
      daylight: "Lumière du jour",
      overcast: "Ciel couvert",
      ledScreen: "Écran LED",
      lcdCrtScreen: "Écran LCD/CRT",
      polewardSky: "Ciel bleu dégagé vers le pôle",
      upperLimit:
        "Limite supérieure théorique, d'après les calculs du rayonnement du corps noir",
    },
  },
  spectrum: {
    title: "Spectre de couleurs",
    range: "De {min} K à {max} K",
    algorithm: "Algorithme",
  },
};

export default fr;
