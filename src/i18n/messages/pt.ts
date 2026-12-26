import type { Messages } from "./en";

const pt: Messages = {
  siteName: "Kelvin para RGB",
  suggestion: {
    available: "Esta página também está disponível em português.",
    view: "Ver em português",
    close: "Fechar",
  },
  nav: {
    github: "Repositório no GitHub",
    theme: "Tema",
    toggleTheme: "Alternar tema",
    light: "Claro",
    dark: "Escuro",
    system: "Sistema",
    language: "Idioma",
    changeLanguage: "Mudar idioma",
  },
  controls: {
    kelvinLabel: "Selecione a temperatura de cor:",
    brightnessLabel: "Selecione o brilho (%):",
    kelvin: "Kelvin",
    brightness: "Brilho",
    decrease: "Diminuir {name}",
    increase: "Aumentar {name}",
    reset: "Restaurar {name}",
    animate: "Animar",
    stopAnimation: "Parar animação",
  },
  preview: {
    fullScreen: "Tela cheia",
    exitFullScreen: "Sair da tela cheia",
  },
  presets: {
    title: "Predefinições",
    description: "Temperatura de cor de fontes de luz comuns",
    source: "Fonte",
    use: "Usar {value}",
    items: {
      draperPoint:
        "Ponto de Draper, onde quase todos os objetos sólidos começam a brilhar visivelmente devido à radiação de corpo negro",
      heatingElements: "A maioria dos aquecedores elétricos comerciais",
      matchFlame: "Chama de fósforo",
      lowPressureSodium: "Lâmpadas de sódio de baixa pressão (LPS/SOX)",
      candleFlame: "Chama de vela",
      highPressureSodium: "Lâmpadas de sódio de alta pressão (HPS/SON)",
      softWhiteIncandescent: "Lâmpadas incandescentes branco suave",
      softWhiteCfl: "Lâmpadas fluorescentes compactas e LED 'branco suave'",
      warmWhiteCfl: "Lâmpadas fluorescentes compactas e LED branco quente",
      studioLamps: "Lâmpadas de estúdio",
      photofloods: "Photofloods",
      studioCp: "Luz de estúdio 'CP'",
      horizonDaylight: "Luz do dia no horizonte",
      daylight: "Luz do dia",
      overcast: "Céu nublado",
      ledScreen: "Tela LED",
      lcdCrtScreen: "Tela LCD/CRT",
      polewardSky: "Céu azul limpo em direção ao polo",
      upperLimit:
        "Limite superior teórico, com base em cálculos de radiação de corpo negro",
    },
  },
  spectrum: {
    title: "Espectro de cores",
    range: "De {min} K a {max} K",
    algorithm: "Algoritmo",
  },
};

export default pt;
