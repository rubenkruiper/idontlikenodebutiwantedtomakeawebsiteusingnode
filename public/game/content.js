// All wording lives here. Every question starts with "Most likely to…".
// In story text, {name} is the person who won that event.
// STORY TEXT IS A PLACEHOLDER: we write the real passages in step 3 of the plan.

export const warmups = [
  { id: "dog", ask: "be a police dog", pool: "dogs" },
  { id: "zombie", ask: "survive a zombie apocalypse", pool: "players" },
];

export const events = [
  { id: "agent", ask: "be / become a secret agent", story: "[Draft] {name} is recruited as a secret agent." },
  { id: "plan", ask: "come up with a plan that is far too complicated", story: "[Draft] {name} presents the plan. It has 47 steps." },
  { id: "thief", ask: "steal an identity", story: "[Draft] {name} steals an identity for the mission." },
  { id: "stolen", ask: "have their identity stolen", story: "[Draft] The stolen identity turns out to belong to {name}." },
  { id: "language", ask: "learn another language", story: "[Draft] {name} learns a new language to go undercover." },
  { id: "gatecrash", ask: "talk their way into a party they weren't invited to", story: "[Draft] {name} talks everyone into the Christmas party in Moorpark." },
  { id: "forgets", ask: "forget who the target was", story: "[Draft] {name} forgets who the target was. Nobody else wrote it down." },
  { id: "weapon", ask: "gift someone a (potential) murder weapon for Christmas", story: "[Draft] {name} brings a questionable Christmas present." },
  { id: "knock", ask: "knock something over at the worst possible moment", story: "[Draft] {name} knocks something over. It lands with a thud." },
  { id: "body", ask: "help you hide the body", story: "[Draft] {name} helps to hide the body, no questions asked." },
  { id: "selfie", ask: "take a selfie at the scene of the crime", story: "[Draft] {name} takes a selfie at the scene. The police like it." },
  { id: "clue", ask: "notice the one clue everyone else missed", story: "[Draft] {name} notices the one clue everyone else missed." },
  { id: "snack", ask: "insist on a snack stop during a getaway", story: "[Draft] {name} insists on a snack stop during the getaway." },
  { id: "chase", ask: "escape during a highway chase", story: "[Draft] {name} gets away in the highway chase." },
  { id: "catch", ask: "actually catch and apprehend a person", story: "[Draft] {name} catches the rest of the gang." },
  { id: "goodcop", ask: "interrogate you as a good cop", story: "[Draft] {name} opens the interrogation as the good cop." },
  { id: "badcop", ask: "interrogate you as a bad cop", story: "[Draft] {name} takes over as the bad cop." },
  { id: "confess", ask: "confess everything", story: "[Draft] {name} confesses everything." },
  { id: "jail", ask: "make friends in jail", story: "[Draft] {name} makes friends in jail." },
  { id: "film", ask: "sell the film rights to the whole story", story: "[Draft] {name} sells the film rights to the whole story." },
  { id: "bail", ask: "bail you out of jail (no questions asked)", story: "[Draft] {name} pays the bail, no questions asked." },
  { id: "party", ask: "throw a party to celebrate getting out of jail", story: "[Draft] {name} throws a welcome-home party, and everyone is there." },
];

// One line per cameo player, reused from the top if there are more players than lines.
export const cameos = [
  "[Draft] {name} walks past in slow motion, looking fantastic.",
  "[Draft] {name} knew everything from the start, but nobody asked.",
  "[Draft] {name} plays the piano in the hotel bar, beautifully.",
];

// {mastermind}, {target}, {dog} and {winner} can be used here.
// {target} and {winner} can be several names, such as "Sam and Kim".
export const ending = {
  twist: [
    "[Draft] One question remains: who was the target?",
    "[Draft] {mastermind}, the mastermind all along, reads out the name on the file: {target}.",
    "[Draft] {dog} the police dog takes it from there. Points eliminated: {target}.",
  ],
  tied: [
    "[Draft] One question remains: who was the target?",
    "[Draft] The file is empty. {dog} the police dog ate it, and takes full credit.",
  ],
  win: "[Draft] With the target out of the way, victory goes to {winner}!",
  winTied: "[Draft] Everyone gets away with it. Victory goes to {winner}!",
};
