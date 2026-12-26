import type { Content } from "./en";

const de: Content = {
  meta: {
    title: "Kelvin in RGB und HEX umrechnen | Farbtabelle",
    description:
      "Farbtemperatur von Kelvin in RGB, HEX und HSL umrechnen. Mit Farbvorschau und Tabelle von 1000 K bis 15000 K, vom Kerzenlicht bis zum blauen Himmel.",
  },
  table: {
    title: "Tabelle: Kelvin in RGB und HEX",
    description: "Farben gängiger Farbtemperaturen bei 100 % Helligkeit",
  },
  about: {
    title: "Über die Farbtemperatur",
    questions: {
      meaning: {
        question: "Was ist die Farbtemperatur?",
        answer:
          "Sie beschreibt die Farbe eines Lichts durch den Vergleich mit einem idealen Körper, dem Schwarzen Körper, der auf diese Temperatur in Kelvin erhitzt wird. Niedrige Werte wie 2000 K wirken orange, hohe Werte wie 10000 K bläulich. Deshalb hat „warmes“ Licht eine niedrigere Farbtemperatur als „kaltes“.",
      },
      rgb: {
        question: "Welche RGB-Werte haben 2700 K, 3000 K, 4000 K und 6500 K?",
        answer:
          "Mit diesem Umrechner ergibt 2700 K {c2700}, 3000 K {c3000}, 4000 K {c4000} und 6500 K {c6500}. Die Tabelle oben enthält weitere Farbtemperaturen.",
      },
      choose: {
        question: "Welche Farbtemperatur passt zu einem Raum?",
        answer:
          "Lampen mit 2700 K bis 3000 K geben warmes Licht, das in Schlaf- und Wohnzimmern üblich ist. Um 4000 K ist das Licht neutral, üblich in Küchen und Büros. Bei 6500 K ist es kalt und ähnelt dem Tageslicht. Am Ende ist es Geschmackssache.",
      },
      calculation: {
        question: "Wie wird Kelvin in RGB umgerechnet?",
        answer:
          "Diese Seite verwendet die Formel von Tanner Helland, eine an Daten des Schwarzen Körpers angepasste Kurve. Sie ist eine Näherung, daher können andere Umrechner leicht abweichende Werte anzeigen.",
      },
      bulb: {
        question:
          "Sieht eine Lampe mit 3000 K genauso aus wie die Farbe auf dem Bildschirm?",
        answer:
          "Nein. Die Augen passen sich an das Umgebungslicht an, daher wirkt eine Lampe mit 3000 K im Raum weißer als ihre Farbe auf dem Bildschirm. Außerdem unterscheiden sich Lampen je nach Modell, ebenso wie Bildschirme.",
      },
    },
  },
};

export default de;
