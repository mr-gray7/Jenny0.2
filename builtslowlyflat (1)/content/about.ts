/* ------------------------------------------------------------------
   Chapter 04 — About Me

   Cards, not a biography.

   Rule: each card states something true, then undercuts it slightly.
   Sincerity that refuses to laugh at itself reads as a sales pitch,
   and the brief is explicit that he should not appear perfect.
------------------------------------------------------------------ */

export type SpecIcon = "moon" | "car" | "chef" | "messages" | "anchor";

export interface Spec {
  id: string;
  icon: SpecIcon;
  /** Mono label above the heading. */
  field: string;
  title: string;
  body: string;
  /** The dry footnote. Where the humour lives. */
  note: string;
}

export const specs: Spec[] = [
  {
    id: "drives",
    icon: "moon",
    field: "where I think",
    title: "Night drives",
    body: "Sometimes an empty road and good music solve more problems than talking does. After eleven, everything goes quiet — no traffic, nobody needing anything from you. That’s where I actually sort things out in my head.",
    note: "The passenger seat is free, and the aux cable comes with it.",
  },
  {
    id: "cooking",
    icon: "chef",
    field: "how I say things",
    title: "Cooking",
    body: "If you’re tired after work, I’d much rather cook than order something. Not to show off — fancy plating is a waste of a good evening. It’s simply the most direct way I know to say I’m glad you’re here, without actually saying it out loud.",
    note: "The quantity is a known problem. There will be leftovers.",
  },
  {
    id: "work",
    icon: "messages",
    field: "occupation",
    title: "Project manager",
    body: "Yes, I make plans. No, life doesn’t always follow them. Most of the job is working out what people actually mean, and then getting them to say it to each other. Less glamorous than it sounds, more useful than it looks.",
    note: "Occupational hazard — I plan things. Tell me to stop and I’ll stop.",
  },
  {
    id: "cars",
    icon: "car",
    field: "known enthusiasm",
    title: "Cars, unfortunately",
    body: "I can tell you exactly why one engine sounds better than another, and I will, at length, without anybody having asked. I’m fully aware this is not interesting to most people.",
    note: "You’re allowed to change the subject. I won’t notice for a minute.",
  },
  {
    id: "faith",
    icon: "anchor",
    field: "what steadies me",
    title: "Faith, quietly",
    body: "It’s part of how I was brought up and part of how I decide things. Mostly it shows up as a belief that you’re answerable for how you treat people, even when nobody is watching. I won’t explain mine to you, and I won’t ask you about yours.",
    note: "Kept private. Not something I’ll bring to the table uninvited.",
  },
];

export const aboutIntro = {
  title: "Me, briefly,\nand honestly.",
  body: "Five cards. The small lines underneath are the parts most people would have quietly left out, which is exactly why they’re there.",
};
