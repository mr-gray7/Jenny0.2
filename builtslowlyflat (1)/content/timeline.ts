/* ------------------------------------------------------------------
   Chapter 01 — Timeline

   The seven beats are fixed. Each carries one short line underneath,
   because "Silence." alone is a mood but not a memory — and because
   the beats are the true part, the elaboration has to stay small
   enough not to talk over them.

   Voice note for anyone editing: Indian English, not British. Warm,
   direct, less ironic distance. Contractions are natural and used
   throughout — a man writing to someone he knows does not say "I am
   not going to". When in doubt, say the plain thing plainly.
------------------------------------------------------------------ */

export interface Beat {
  id: string;
  headline: string;
  body?: string;
  /** Marks the turning points, rendered in the romance gradient. */
  pivot?: boolean;
}

export const beats: Beat[] = [
  {
    id: "profile",
    headline: "Mother found profile.",
    body: "Which is how these things still begin, whatever anybody says. She saw it before I did, and she was very sure about it.",
  },
  {
    id: "instagram",
    headline: "Instagram request.",
    body: "Sent it, then spent the rest of the evening pretending I wasn’t checking my phone.",
  },
  {
    id: "conversations",
    headline: "Conversations.",
    body: "Long ones. The kind where you look up and two hours are gone and neither of us has said anything important.",
  },
  {
    id: "life",
    headline: "Life happened.",
    body: "Not any one big thing. Work, family, distance, all of it at once. That’s usually how it goes.",
  },
  {
    id: "silence",
    headline: "Silence.",
    body: "Long enough that I stopped expecting it to end. I didn’t delete the chat, though.",
    pivot: true,
  },
  {
    id: "somehow",
    headline: "Somehow…",
    body: "I still can’t explain this part properly, and honestly I’ve stopped trying.",
  },
  {
    id: "back",
    headline: "We’re talking again.",
    body: "No big reunion, no long explanation. Just talking, as if the gap had been a pause and not an ending.",
    pivot: true,
  },
];

export const timelineIntro = {
  title: "Two years,\nin seven lines.",
  body: "Most of it is very ordinary. That’s exactly the point — nothing here happened fast.",
};
