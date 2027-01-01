// All wording lives here. Every question starts with "Most likely to…".
// In story text:
//   {name}                the person who won that event
//   {plan}                the person who won the event with id "plan" (earlier events only)
//   {plan|*’s|their own}  "Sam’s", or "their own" if it is the same person as {name}
// "same" is told instead when {name} also won the event named in "as".
// "jailed" is told instead when {name} is in jail by then (see jail below).

// "picture" is a file in the images folder, without .jpeg. The text goes on its empty left side.

// Pictures with a light left side get dark text.
export const lightPictures = ["2-plan", "4-stolen", "8-daydrink", "10-morningstar", "14-clue",
  "18-goodcop", "21-jail", "22-film", "24-party", "26-dogbark",
  "c2-fries", "c6-library", "c7-banker", "c10-tinyteacher"];

export const warmups = [
  { id: "dog", ask: "be a police dog", pool: "dogs" },
  { id: "zombie", ask: "survive a zombie apocalypse", pool: "players" },
];

// The "body" is a mannequin from the nativity scene. Nobody knows until the confession.
export const events = [
  { id: "agent", picture: "1-envelope", ask: "be / become a secret agent",
    // The note was really meant for the dog. The only hint before the finale is in the
    // picture: a muddy paw print on the envelope, which the text never mentions.
    story: "Moorpark, a few days before Christmas. {name} finds an envelope that was slid under their door. Inside are a photo and a note: “Your mission has changed! The target knows too much. We need you to take them out ASAP!” {name} calls the team together for an urgent meeting." },
  { id: "plan", picture: "2-plan", ask: "come up with a plan that is far too complicated",
    story: "{name} is explaining the plan one last time to the whole team. Among the 147 steps are 3 costume changes, learning a new language, stealing an identity, and something with a hot-air balloon. Step 1 has been marked done already: “Buy secret Santa gift”." },
  { id: "thief", picture: "3-thief", ask: "steal an identity",
    story: "After preparing the plan for so long, there is little time left for execution. {name} nicks a wallet from an unattended coat, and becomes someone else before lunch. They like their new identity. It suits them." },
  { id: "stolen", picture: "4-stolen", ask: "have their identity stolen",
    story: "The wallet belongs to {name}, who spends the rest of the day trying to convince the bank that they are the real {name}. The bank isn’t so sure. The new {name} was much friendlier on the phone.",
    same: { as: "thief", story: "That evening, {name} finally reads the name in the wallet. It is their own. {name} has stolen their own identity, and so far nobody suspects a thing." } },
  { id: "language", picture: "5-russian", ask: "learn another language",
    story: "Step 58: learn a new language. {name} has set aside one evening to learn Russian, and they are NOT doing as well as they thought. They consider settling on a heavy Russian accent instead." },
  { id: "gummy", picture: "6-weed", ask: "be so excited before Christmas that they need a little weed gummy to fall asleep",
    story: "After trying to learn Russian all night, {name} is far too anxious to sleep. They take a little weed gummy, and another one after staring at the ceiling for an hour. {name} sleeps wonderfully, straight through steps 59 to 112." },
  { id: "gatecrash", picture: "7-flirting", ask: "talk their way into a party they weren't invited to",
    story: "The target will be at the most exclusive Christmas party in Moorpark. And the team isn’t invited. But that doesn’t stop {name} from flirting with security while eyeballing the guest list. A little later {language} is ordering a drink at the bar, in a heavy French accent." },
  { id: "daydrink", picture: "8-daydrink", ask: "not shy away from a little day-drinking at Christmas",
    story: "It is barely two in the afternoon, and {name} is on their third eggnog. “It’s eggs and milk,” {name} explains to the bartender. “That’s basically brunch!” The plan says to stay sharp. {name} feels eggcellent!" },
  { id: "forgets", picture: "9-who", ask: "forget who the target was",
    story: "Time to find the target. {name} reaches for the photo, which has been in their back pocket all week. Including on laundry day. All that is left is a vague smile and a green shirt. It could be anyone in this room." },
  { id: "weapon", picture: "10-morningstar", ask: "gift someone a (potential) murder weapon for Christmas",
    story: "Secret Santa time! {name}’s gift, bought all the way back in step 1, is unwrapped in front of everyone. It is a medieval morning star: a heavy club, covered in spikes. The room goes quiet. “It’s a star,” says {name}. “For the tree.”" },
  { id: "knock", picture: "11-accident", ask: "knock something over at the worst possible moment",
    story: "{name} is finally at the front of the line to sit on Santa’s lap. But when {name} walks over to Santa, they trip and stumble into one of the Christmas trees. Trees start falling over like dominoes. Just as one hits the sound system and the music cuts out, {name} makes a joke about Mexican Train. No one laughs..." },
  { id: "body", picture: "12-carpet", ask: "help you hide the body",
    story: "{name} sees someone in a green shirt, knocked out by {knock|*’s|their own} trees and somehow half-covered by the carpet of the nativity scene. They don’t hesitate, and roll up the body in the carpet as if they’ve done this before. Whoever the target was... they’re surprisingly light. And stiff." },
  { id: "selfie", picture: "13-seflie", ask: "take a selfie at the scene of the crime",
    story: "The carpet is rolled up and the lighting is perfect. {name} takes a quick selfie with the whole team, adds the location, and posts it with “Best. Party. Ever.” Within minutes it has 212 likes. One is from the Moorpark Police Department." },
  { id: "clue", picture: "14-clue", ask: "notice the one clue everyone else missed",
    story: "At the station, the police have been staring at {selfie}’s selfie for an hour. Nice lighting, great party. Then {name} zooms in on the background. “Since when do carpets wear sandals?”",
    same: { as: "selfie", story: "Back home, {name} takes another look at their own selfie. They zoom in on the background. “Since when do carpets wear sandals?” Being a responsible citizen, {name} calls the police." } },
  { id: "snack", picture: "15-snack", ask: "insist on a snack stop during a getaway",
    story: "Sirens in the distance. The team has barely closed the doors when {name} drives off, the carpet strapped to the roof. As they pass In-N-Out, {name} doesn’t hesitate and gets in line. Nobody flees on an empty stomach!" },
  { id: "chase", picture: "16-balloon", ask: "escape during a highway chase",
    story: "Eight police cars, two helicopters, and heavy traffic on the 118. {name} calmly steps out of the car, walks into a field, and climbs into a waiting hot-air balloon. Step 131. You didn’t think {plan} was serious about step 131?" },
  { id: "catch", picture: "17-catch", ask: "actually catch and apprehend a person",
    story: "The rest of the team is still in the car, finishing their fries. There is a knock on the window. It is {name}, with a badge and handcuffs. “You are all under arrest,” says {name}, and takes a fry.",
    same: { as: "chase", story: "The rest of the team is still in the car, finishing their fries. The balloon lands right next to them. Out steps {name}, with a badge and handcuffs. “You are all under arrest,” says {name}, and takes a fry." } },
  { id: "goodcop", picture: "18-goodcop", ask: "interrogate you as a good cop",
    story: "At the station, {name} brings blankets and hot chocolate with extra marshmallows, and asks how everyone’s Christmas has been so far. Outside the window, {chase} floats by, shivering. December is NOT a great time to be in a hot-air balloon.",
    same: { as: "chase", story: "At the station, {name} brings blankets and hot chocolate with extra marshmallows, and asks how everyone’s Christmas has been so far. {name} keeps the thickest blanket. December is NOT a great time to be in a hot-air balloon." } },
  { id: "badcop", picture: "19-badcop", ask: "interrogate you as a bad cop",
    story: "The door swings open. {name} walks in, turns a chair around, and sits down very slowly. {name} doesn’t say a word. Then, one by one, {name} takes back {goodcop|*’s|the} marshmallows." },
  { id: "confess", picture: "20-confession", ask: "confess everything",
    story: "That does it. {name} confesses everything: the wallet {thief|* stole|they stole}, {language|*’s|their own} Russian, {gummy|*’s|their own} gummies, {daydrink|*’s|their own} eggnog, {knock|*’s|their own} trees, and a library book from 2009. And yes, the body in the carpet. The police unroll it. Out rolls a shepherd, sandals and all." },
  { id: "jail", picture: "21-jail", ask: "make friends in jail",
    story: "The verdict: kidnapping a shepherd, and crimes against Christmas trees. The team is dreading prison. By day two, {name} has a nickname, a book club, and a best friend called Tiny. Tiny is not tiny." },
  { id: "film", picture: "22-film", ask: "sell the film rights to the whole story",
    story: "Everyone gets one phone call. {name} doesn’t call a lawyer. {name} calls Hollywood, and sells the film rights before the minute is up. There is one condition: {chase} does their own balloon stunts." },
  { id: "bail", picture: "23-bail", ask: "bail you out of jail (no questions asked)",
    story: "An hour later {name} is at the front desk, with the bail money in a Christmas stocking. The guard starts to explain that the shepherd was bearing gifts for baby Jesus. {name} raises a hand. “I don’t wanna hear it.”",
    jailed: "{name} is in jail too, until Tiny bends the bars. An hour later {name} is at the front desk, with the bail money in a Christmas stocking. The guard starts to explain that the shepherd was bearing gifts for baby Jesus. {name} raises a hand. “I don’t wanna hear it.”" },
  { id: "party", picture: "24-party", ask: "throw a party to celebrate getting out of jail",
    story: "{name} throws a welcome-home party, and everyone is there, even {chase}, who arrived by hot-air balloon. {daydrink} is in charge of the eggnog, {weapon}’s star is on top of the tree, and the shepherd has the best seat in the house.",
    same: { as: "chase", story: "{name} throws a welcome-home party, and arrives by hot-air balloon. Everyone is there. {daydrink} is in charge of the eggnog, {weapon}’s star is on top of the tree, and the shepherd has the best seat in the house." } },
];

// Who is in jail: anyone with a team part, unless they escaped or are with the police.
// Being the identity theft victim ("stolen") makes no difference.
export const jail = {
  team: ["agent", "plan", "thief", "language", "gummy", "gatecrash", "daydrink", "forgets",
    "weapon", "knock", "body", "selfie", "snack", "confess", "jail", "film"],
  free: ["chase", "clue", "catch", "goodcop", "badcop"],
};

// At least three players get a line, from the top: those with the fewest parts.
// "not" skips a line for someone who won that event, because it would contradict it.
// Lines can mention earlier winners.
export const cameos = [
  { picture: "c1-balloon", not: ["chase"], story: "{name} has been standing in that field since noon, holding on to the balloon. Nobody said thank you. Thank you, {name}." },
  { picture: "c2-fries", not: ["snack"], story: "{name} was working the drive-through, saw the carpet on the roof, and added extra fries." },
  { picture: "c3-santa", not: ["knock"], story: "{name} was Santa. {name} stayed in character the entire time." },
  { picture: "c4-russian", not: ["language"], story: "{name} speaks fluent Russian. Nobody asked." },
  { picture: "c5-trees", story: "{name} put all the Christmas trees back up. Alone. In order of height." },
  { picture: "c6-library", story: "{name} runs the library, and has been waiting for that book since 2009." },
  { picture: "c7-banker", not: ["thief", "stolen"], story: "{name} works at the bank, and believed {stolen} from the start." },
  { picture: "c8-dj", story: "{name} was the DJ, and had the music back on within four seconds." },
  { picture: "c9-heli-balloon", not: ["chase"], story: "{name} flew the police helicopter, and lost sight of the balloon on purpose." },
  { picture: "c10-tinyteacher", not: ["jail"], story: "{name} taught Tiny everything Tiny knows." },
];

// {dog} won the police dog question and {otherDog} came second.
// {target} and {winner} can be several names, such as "Sam and Kim".
// {targetWord} is "target", or "targets" if there are several.
export const ending = {
  pictures: { bark: "26-dogbark", note: "27-detectivedog", question: "24-party", walk: "25-walk" },
  bark: "Then there is a demanding bark at the door.",
  note: "A few days earlier... {otherDog} slips an envelope under the door, leaving a dirty paw print. {agent} reads the message and runs to their phone. In the background, {dog} reads the message.",
  question: "“So who is the target?” asks {forgets}, who has been wondering all week. {agent} shrugs: “Like I said. Someone who knows too much.”",
  questionSame: "“So who is the target?” someone asks. {agent} has been wondering all week too, and shrugs: “Like I said. Someone who knows too much.”",
  takedown: {
    one: "{target}, in a green shirt, puts down their eggnog and picks up a leash. {dog} doesn’t need 147 steps. {dog} needs one: the leash. {target} is taken out. For a very long walk.",
    several: "{target}, all in green shirts, put down their eggnog and pick up a leash. {dog} doesn’t need 147 steps. {dog} needs one: the leash. {target} are taken out. For a very long walk.",
    nobody: "Everybody knows exactly the same. {dog} looks around the room, counts the green shirts, and picks up the leash. Everyone is taken out. For a very long walk.",
  },
  win: {
    one: "With the {targetWord} taken out, the winner is {winner}!",
    several: "With the {targetWord} taken out, the winners are {winner}!",
    everyone: "It’s a tie, so everyone wins!",
  },
};
