/* ------------------------------------------------------------------
   Landing screen.

   These lines do the most important job on the page — telling her
   what this isn't, before she has to wonder.

   Pacing is set per line rather than globally: the short ones want a
   long silence after them, the list of three wants almost none.
------------------------------------------------------------------ */

import { firstName } from "./config";

export interface OvertureLine {
  text: string;
  /** ms to hold after this line finishes, before the next begins. */
  hold: number;
  /** Renders in the romance gradient. Use once. */
  accent?: boolean;
}

export const overtureLines: OvertureLine[] = [
  // Falls back to a bare "Hello." when no name is set in config, rather
  // than greeting her with a comma and a blank.
  { text: firstName ? `Hello, ${firstName}.` : "Hello.", hold: 1300 },
  { text: "Before you continue…", hold: 1000 },
  { text: "This isn’t a proposal.", hold: 900 },
  { text: "It isn’t copied from the internet.", hold: 1100 },
  { text: "Every sentence…", hold: 420 },
  { text: "Every animation…", hold: 420 },
  { text: "Every detail…", hold: 800 },
  { text: "was built while thinking about exactly one person.", hold: 1000 },
  { text: "You.", hold: 600, accent: true },
];

export const overtureCta = {
  primary: "Begin",
  /** Offered next to Begin. Nine chapters with no way out is a
   *  corridor, not an invitation. */
  secondary: "Skip to the last part",
  /** Shown small, under the buttons. */
  note: "Nothing here is asking you for anything. You can close the tab at any point and nothing breaks.",
};
