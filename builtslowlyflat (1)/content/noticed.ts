/* ------------------------------------------------------------------
   Chapter 03 — Interactive Memory Wall

   Every card opens.

   The editorial rule, and it is a hard one:

     Every card must be something she would be GLAD was noticed.

   Character, not habits. How she handles things, not what she does,
   where she goes, or how she looks. "You always take the 7:40 bus" is
   surveillance. "You care about your family" is being seen.

   If a card you add fails that test, it belongs in a conversation and
   not on a website.
------------------------------------------------------------------ */

export interface NoticedCard {
  id: string;
  /** Front of the card — short. */
  front: string;
  /** Back — one or two sentences, no more. */
  back: string;
}

export const noticedCards: NoticedCard[] = [
  {
    id: "family",
    front: "Your family",
    back: "I noticed how much you care about your family. Not the way people say it — the way you actually arrange your whole week around them without ever calling it a sacrifice.",
  },
  {
    id: "strong",
    front: "How strong you are",
    back: "You’re stronger than you think. You describe things you handled completely alone as if anybody would have managed the same, and that simply isn’t true.",
  },
  {
    id: "disappear",
    front: "When you go quiet",
    back: "Sometimes you disappear. Then you come back like nothing happened. 😄 Somehow, that has become part of your charm.",
  },
  {
    id: "explaining",
    front: "When someone isn’t getting it",
    back: "You change the explanation, never the tone. I’ve watched grown adults in office meetings fail at that for my entire career.",
  },
  {
    id: "tired",
    front: "When you’re running on empty",
    back: "You get funnier. It’s a terrible giveaway, and I’d like to be the only one who has spotted it.",
  },
  {
    id: "credit",
    front: "When something goes well",
    back: "You hand the credit straight to whoever is standing nearest. I’ve stopped pointing it out, but I haven’t stopped noticing.",
  },
  {
    id: "loved",
    front: "When you talk about something you love",
    back: "You speed up and stop editing yourself. That’s the most honest version of you, and it’s easily my favourite.",
  },
  {
    id: "fine",
    front: "When you say you’re fine",
    back: "Sometimes you genuinely are. I’m still learning which times, and I’d rather ask twice than assume once.",
  },
];

export const noticedIntro = {
  title: "A wall of\nsmall things.",
  body: "None of these are about how you look or where you go. They’re the things you do when you think nobody is keeping count.",
  hint: "Every card opens. Go on.",
};

/** Shown once every card has been turned. */
export const noticedComplete =
  "Eight cards, and I didn’t have to think hard about a single one of them. That’s the part I’d like you to take away from this.";
