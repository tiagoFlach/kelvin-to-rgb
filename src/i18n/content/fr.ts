import type { Content } from "./en";

const fr: Content = {
  meta: {
    title: "Convertisseur Kelvin en RGB (RVB) et HEX | Tableau",
    description:
      "Convertissez une température de couleur de Kelvin en RGB (RVB), HEX et HSL. Aperçu de la couleur et tableau de 1000 K à 15000 K, de la bougie au ciel bleu.",
  },
  table: {
    title: "Tableau Kelvin en RGB (RVB) et HEX",
    description:
      "Couleurs des températures les plus courantes, à 100 % de luminosité",
  },
  about: {
    title: "À propos de la température de couleur",
    questions: {
      meaning: {
        question: "Qu'est-ce que la température de couleur ?",
        answer:
          "Elle décrit la couleur d'une lumière en la comparant à un objet idéal, appelé corps noir, chauffé à cette température en Kelvin. Les valeurs basses, comme 2000 K, sont orangées. Les valeurs élevées, comme 10000 K, sont bleutées. C'est pourquoi une lumière « chaude » a une température plus basse qu'une lumière « froide ».",
      },
      rgb: {
        question: "Quel est le code RGB de 2700 K, 3000 K, 4000 K et 6500 K ?",
        answer:
          "Avec ce convertisseur, 2700 K donne {c2700}, 3000 K donne {c3000}, 4000 K donne {c4000} et 6500 K donne {c6500}. Le tableau ci-dessus contient d'autres températures.",
      },
      choose: {
        question: "Quelle température de couleur choisir pour une pièce ?",
        answer:
          "Les ampoules de 2700 K à 3000 K donnent une lumière chaude, courante dans les chambres et les salons. Vers 4000 K, la lumière est neutre, courante dans les cuisines et les bureaux. À 6500 K, elle est froide, proche de la lumière du jour. Au final, c'est une question de goût.",
      },
      calculation: {
        question: "Comment convertir des Kelvin en RGB ?",
        answer:
          "Cette page utilise la formule de Tanner Helland, une courbe ajustée à des données de corps noir. C'est une approximation : d'autres convertisseurs peuvent afficher des valeurs légèrement différentes.",
      },
      bulb: {
        question:
          "Une ampoule de 3000 K aura-t-elle exactement la couleur affichée à l'écran ?",
        answer:
          "Non. Les yeux s'adaptent à la lumière ambiante : une ampoule de 3000 K paraît donc plus blanche dans une pièce que sa couleur à l'écran. Les ampoules varient aussi d'un modèle à l'autre, tout comme les écrans.",
      },
    },
  },
};

export default fr;
