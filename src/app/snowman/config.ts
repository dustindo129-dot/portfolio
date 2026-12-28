/* =========================================================================
 *  SNOWMAN'S SECRET  —  EDIT EVERYTHING HERE
 *  No coding needed. Just change the text between the "quotes", keep the
 *  commas, then save and refresh the page.
 *
 *  PHOTO (optional): drop an image into  public/snowman/photos  then set
 *  `photo` below to "/snowman/photos/your-file.jpg". Leave it "" for none.
 * ------------------------------------------------------------------------- */

export interface SnowmanConfig {
  /** Who the card is for — appears in the intro and on the card. */
  recipientName: string;
  /** Playful line the snowman says at the start. */
  intro: string;
  /** The greeting card that is hidden in the snow. */
  card: {
    greeting: string;
    message: string[];
    signoff: string;
    sender: string;
  };
  /** Optional photo tucked inside the card. Leave src "" to hide it. */
  photo: { src: string; caption: string };
}

export const config: SnowmanConfig = {
  recipientName: "Friend",

  intro: "Psst... I'm hiding a little Christmas surprise for you!",

  card: {
    greeting: "Merry Christmas!",
    message: [
      "You dug through all that snow just to find this — and that is exactly the kind of person you are. Never afraid of a little cold for the people you love.",
      "Thank you for being the warm spot in my winter. Here's to cocoa, silly snowmen, and another year of adventures side by side.",
    ],
    signoff: "With all my warmth,",
    sender: "Me",
  },

  // Optional keepsake photo. Set src to "" to leave it out.
  photo: { src: "", caption: "Us, bundled up" },
};
