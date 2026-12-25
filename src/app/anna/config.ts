/* =========================================================================
 *  EDIT EVERYTHING HERE  —  no coding needed, just change the text in quotes.
 * =========================================================================
 *
 *  PHOTOS: drop your image files into the  public/anna/photos  folder, then set
 *  `src` below to "/anna/photos/your-file-name.jpg". Leave src as "" to show an
 *  elegant placeholder instead.
 * ------------------------------------------------------------------------- */

export interface GiftPhoto {
  src: string;
  caption: string;
  /** "contain" shows the whole picture instead of cropping it to the frame. */
  fit?: "contain";
}

export interface GiftConfig {
  recipientName: string;
  /** Small note on the gift tag at the very start. */
  tag: {
    to: string;
    from: string;
  };
  /** The wax-sealed letter that is pulled out of the box. */
  letter: {
    greeting: string;
    paragraphs: string[];
    signoff: string;
    sender: string;
  };
  /** The final cinematic reveal. */
  reveal: {
    title: string;
    subtitle: string;
    closing: string;
  };
  /** Photos shown in the final scene. */
  photos: GiftPhoto[];
}

export const config: GiftConfig = {
  recipientName: "Anna",

  tag: {
    to: "To my Anna",
    from: "with all my love",
  },

  letter: {
    greeting: "My dearest Anna,",
    paragraphs: [
      "If you are reading this, then it is Christmas, and somewhere in the world I am thinking of you — which is to say, I am always thinking of you.",
      "Thank you for every ordinary day you have made extraordinary, for your laugh that I would recognise in any crowd, and for the way you make a house feel like home.",
      "This little gift is only paper and light, but what it is trying to say is very real: I love you, today and every day after.",
    ],
    signoff: "Forever yours,",
    sender: "Me",
  },

  reveal: {
    title: "Merry Christmas, Anna",
    subtitle: "Here's to us — and to every Christmas still to come.",
    closing: "I love you.",
  },

  // Add up to ~6 photos. Set src to "" for a graceful placeholder.
  photos: [
    { src: "/anna/photos/photo-booth.jpg", caption: "Photo booth us", fit: "contain" },
    { src: "/anna/photos/mirror.jpg", caption: "Mirror, mirror" },
    { src: "/anna/photos/cheek-kiss.jpg", caption: "My favorite place" },
    { src: "", caption: "Just us" },
  ],
};
