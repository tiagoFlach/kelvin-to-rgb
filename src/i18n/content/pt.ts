import type { Content } from "./en";

const pt: Content = {
  meta: {
    title: "Conversor de Kelvin para RGB e HEX | Tabela de cores",
    description:
      "Converta temperatura de cor de Kelvin para RGB, HEX e HSL. Veja a cor na tela e uma tabela de 1000 K a 15000 K, da luz de vela ao céu azul.",
  },
  table: {
    title: "Tabela de Kelvin para RGB e HEX",
    description: "Cores das temperaturas mais comuns, com brilho de 100%",
  },
  about: {
    title: "Sobre a temperatura de cor",
    questions: {
      meaning: {
        question: "O que é temperatura de cor?",
        answer:
          'Ela descreve a cor de uma luz comparando-a com um objeto ideal, chamado corpo negro, aquecido a essa temperatura em Kelvin. Valores baixos, como 2000 K, são alaranjados. Valores altos, como 10000 K, são azulados. Por isso uma luz "quente" tem temperatura menor que uma luz "fria".',
      },
      rgb: {
        question: "Qual é o RGB de 2700 K, 3000 K, 4000 K e 6500 K?",
        answer:
          "Neste conversor, 2700 K é {c2700}, 3000 K é {c3000}, 4000 K é {c4000} e 6500 K é {c6500}. A tabela acima traz mais temperaturas.",
      },
      choose: {
        question: "Qual temperatura de cor escolher para um ambiente?",
        answer:
          "Lâmpadas de 2700 K a 3000 K dão uma luz quente, comum em quartos e salas. Perto de 4000 K a luz é neutra, comum em cozinhas e escritórios. Em 6500 K ela é fria, próxima da luz do dia. No fim, é uma questão de gosto.",
      },
      calculation: {
        question: "Como o Kelvin é convertido para RGB?",
        answer:
          "Esta página usa a fórmula de Tanner Helland, uma curva ajustada a dados de corpo negro. É uma aproximação, então outros conversores podem mostrar valores um pouco diferentes.",
      },
      bulb: {
        question:
          "Uma lâmpada de 3000 K terá exatamente a cor que aparece na tela?",
        answer:
          "Não. Os olhos se adaptam à luz do ambiente, então uma lâmpada de 3000 K parece mais branca em um cômodo do que a cor dela na tela. As lâmpadas também variam entre modelos, assim como as telas.",
      },
    },
  },
};

export default pt;
