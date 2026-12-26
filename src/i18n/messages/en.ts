const en = {
  siteName: "Kelvin to RGB",
  suggestion: {
    available: "This page is also available in English.",
    view: "View in English",
    close: "Close",
  },
  nav: {
    github: "GitHub repository",
    theme: "Theme",
    toggleTheme: "Toggle theme",
    light: "Light",
    dark: "Dark",
    system: "System",
    language: "Language",
    changeLanguage: "Change language",
  },
  controls: {
    kelvinLabel: "Select the color temperature:",
    brightnessLabel: "Select the brightness (%):",
    kelvin: "Kelvin",
    brightness: "Brightness",
    decrease: "Decrease {name}",
    increase: "Increase {name}",
    reset: "Reset {name}",
    animate: "Animate",
    stopAnimation: "Stop animation",
  },
  preview: {
    fullScreen: "Full screen",
    exitFullScreen: "Exit full screen",
  },
  presets: {
    title: "Presets",
    description: "Color temperature of common light sources",
    source: "Source",
    use: "Use {value}",
    items: {
      draperPoint:
        "The Draper point, where nearly all solid objects begin to visibly glow due to black-body radiation",
      heatingElements: "Most commercial electric heating elements",
      matchFlame: "Match flame",
      lowPressureSodium: "Low pressure sodium lamps (LPS/SOX)",
      candleFlame: "Candle flame",
      highPressureSodium: "High pressure sodium lamps (HPS/SON)",
      softWhiteIncandescent: "Soft white incandescent lamps",
      softWhiteCfl: "'Soft white' compact fluorescent and LED lamps",
      warmWhiteCfl: "Warm white compact fluorescent and LED lamps",
      studioLamps: "Studio lamps",
      photofloods: "Photofloods",
      studioCp: "Studio 'CP' light",
      horizonDaylight: "Horizon daylight",
      daylight: "Daylight",
      overcast: "Overcast",
      ledScreen: "LED screen",
      lcdCrtScreen: "LCD/CRT screen",
      polewardSky: "Clear blue poleward sky",
      upperLimit:
        "Theoretical upper limit based off of black-body radiation calculations",
    },
  },
  spectrum: {
    title: "Color spectrum",
    range: "From {min} K to {max} K",
    algorithm: "Algorithm",
  },
};

export default en;

export type DeepStrings<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepStrings<T[K]>;
};

/** Shape every translation must follow. */
export type Messages = DeepStrings<typeof en>;
