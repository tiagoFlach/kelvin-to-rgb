import type { Messages } from "./en";

const es: Messages = {
  siteName: "Kelvin a RGB",
  suggestion: {
    available: "Esta página también está disponible en español.",
    view: "Ver en español",
    close: "Cerrar",
  },
  nav: {
    github: "Repositorio en GitHub",
    theme: "Tema",
    toggleTheme: "Cambiar tema",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
    language: "Idioma",
    changeLanguage: "Cambiar idioma",
  },
  controls: {
    kelvinLabel: "Selecciona la temperatura de color:",
    brightnessLabel: "Selecciona el brillo (%):",
    kelvin: "Kelvin",
    brightness: "Brillo",
    decrease: "Disminuir {name}",
    increase: "Aumentar {name}",
    reset: "Restablecer {name}",
    animate: "Animar",
    stopAnimation: "Detener animación",
  },
  preview: {
    fullScreen: "Pantalla completa",
    exitFullScreen: "Salir de pantalla completa",
  },
  presets: {
    title: "Ajustes predefinidos",
    description: "Temperatura de color de fuentes de luz comunes",
    source: "Fuente",
    use: "Usar {value}",
    items: {
      draperPoint:
        "Punto de Draper, donde casi todos los objetos sólidos empiezan a brillar visiblemente por la radiación de cuerpo negro",
      heatingElements: "La mayoría de los calefactores eléctricos comerciales",
      matchFlame: "Llama de cerilla",
      lowPressureSodium: "Lámparas de sodio de baja presión (LPS/SOX)",
      candleFlame: "Llama de vela",
      highPressureSodium: "Lámparas de sodio de alta presión (HPS/SON)",
      softWhiteIncandescent: "Lámparas incandescentes blanco suave",
      softWhiteCfl: "Lámparas fluorescentes compactas y LED 'blanco suave'",
      warmWhiteCfl: "Lámparas fluorescentes compactas y LED blanco cálido",
      studioLamps: "Lámparas de estudio",
      photofloods: "Photofloods",
      studioCp: "Luz de estudio 'CP'",
      horizonDaylight: "Luz del día en el horizonte",
      daylight: "Luz del día",
      overcast: "Cielo nublado",
      ledScreen: "Pantalla LED",
      lcdCrtScreen: "Pantalla LCD/CRT",
      polewardSky: "Cielo azul despejado hacia el polo",
      upperLimit:
        "Límite superior teórico, según cálculos de radiación de cuerpo negro",
    },
  },
  spectrum: {
    title: "Espectro de colores",
    range: "De {min} K a {max} K",
    algorithm: "Algoritmo",
  },
};

export default es;
