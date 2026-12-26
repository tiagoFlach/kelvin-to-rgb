import type { DeepStrings } from "../messages/en";

const en = {
  meta: {
    title: "Kelvin to RGB Converter: HEX, HSL and Color Chart",
    description:
      "Convert color temperature from Kelvin to RGB, HEX and HSL. Preview the color and see a chart from 1000 K to 15000 K, from candlelight to blue sky.",
  },
  table: {
    title: "Kelvin to RGB and HEX chart",
    description: "Colors of common color temperatures at 100% brightness",
  },
  about: {
    title: "About color temperature",
    questions: {
      meaning: {
        question: "What is color temperature?",
        answer:
          'It describes the color of a light by comparing it to an ideal object, called a black body, heated to that temperature in Kelvin. Low values, such as 2000 K, look orange. High values, such as 10000 K, look bluish. That is why a "warm" light has a lower temperature than a "cool" one.',
      },
      rgb: {
        question:
          "What are the RGB values of 2700 K, 3000 K, 4000 K and 6500 K?",
        answer:
          "With this converter, 2700 K is {c2700}, 3000 K is {c3000}, 4000 K is {c4000} and 6500 K is {c6500}. The chart above has more temperatures.",
      },
      choose: {
        question: "Which color temperature should I choose for a room?",
        answer:
          "Bulbs of 2700 K to 3000 K give a warm light, common in bedrooms and living rooms. Around 4000 K the light is neutral, common in kitchens and offices. At 6500 K it is cool, close to daylight. In the end it is a matter of taste.",
      },
      calculation: {
        question: "How is Kelvin converted to RGB?",
        answer:
          "This page uses Tanner Helland's formula, a curve fitted to black-body data. It is an approximation, so other converters may show slightly different values.",
      },
      bulb: {
        question:
          "Will a 3000 K bulb look exactly like the color on the screen?",
        answer:
          "No. Your eyes adapt to the light around you, so a 3000 K bulb looks whiter in a room than its color does on a screen. Bulbs also vary between models, and so do screens.",
      },
    },
  },
};

export default en;

/** Shape every translation must follow. */
export type Content = DeepStrings<typeof en>;
