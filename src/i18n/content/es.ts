import type { Content } from "./en";

const es: Content = {
  meta: {
    title: "Conversor de Kelvin a RGB y HEX | Tabla de colores",
    description:
      "Convierte la temperatura de color de Kelvin a RGB, HEX y HSL. Mira el color en pantalla y una tabla de 1000 K a 15000 K, de la luz de vela al cielo azul.",
  },
  table: {
    title: "Tabla de Kelvin a RGB y HEX",
    description:
      "Colores de las temperaturas más comunes, con un brillo del 100 %",
  },
  about: {
    title: "Sobre la temperatura de color",
    questions: {
      meaning: {
        question: "¿Qué es la temperatura de color?",
        answer:
          'Describe el color de una luz comparándola con un objeto ideal, llamado cuerpo negro, calentado a esa temperatura en Kelvin. Los valores bajos, como 2000 K, son anaranjados. Los valores altos, como 10000 K, son azulados. Por eso una luz "cálida" tiene una temperatura menor que una luz "fría".',
      },
      rgb: {
        question: "¿Cuál es el RGB de 2700 K, 3000 K, 4000 K y 6500 K?",
        answer:
          "En este conversor, 2700 K es {c2700}, 3000 K es {c3000}, 4000 K es {c4000} y 6500 K es {c6500}. La tabla de arriba incluye más temperaturas.",
      },
      choose: {
        question: "¿Qué temperatura de color elegir para una habitación?",
        answer:
          "Las bombillas de 2700 K a 3000 K dan una luz cálida, común en dormitorios y salas de estar. Cerca de 4000 K la luz es neutra, común en cocinas y oficinas. A 6500 K es fría, parecida a la luz del día. Al final, es cuestión de gustos.",
      },
      calculation: {
        question: "¿Cómo se convierte Kelvin a RGB?",
        answer:
          "Esta página usa la fórmula de Tanner Helland, una curva ajustada a datos de cuerpo negro. Es una aproximación, así que otros conversores pueden mostrar valores algo distintos.",
      },
      bulb: {
        question:
          "¿Una bombilla de 3000 K tendrá exactamente el color de la pantalla?",
        answer:
          "No. Los ojos se adaptan a la luz del entorno, así que una bombilla de 3000 K se ve más blanca en una habitación que su color en la pantalla. Las bombillas también varían entre modelos, igual que las pantallas.",
      },
    },
  },
};

export default es;
