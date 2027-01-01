// Pure game rules: no screen or network code.
// Tested by scripts/game-rules.test.mjs

// A stable "random" number, so a tie falls the same way after a page refresh.
export function hash(text) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return (h ^ (h >>> 13)) >>> 0;
}

const pickRandom = (ids, seed) =>
  [...ids].sort((a, b) => hash(seed + a) - hash(seed + b))[0];

// votes: { voterId: choiceId }
export function tally(votes = {}) {
  const counts = {};
  for (const choice of Object.values(votes)) counts[choice] = (counts[choice] || 0) + 1;
  const best = Math.max(0, ...Object.values(counts));
  const top = Object.keys(counts).filter((id) => counts[id] === best);
  return { counts, top };
}

// The winner of a single question that has no effect on the story parts.
export function pickOne(votes, pool, seed) {
  const { top } = tally(votes);
  return pickRandom(top.length ? top : pool, seed);
}

// The winner of a question and the runner-up (null if there is nobody else).
export function pickTwo(votes = {}, pool, seed) {
  const first = pickOne(votes, pool, seed);
  const rest = pool.filter((id) => id !== first);
  const others = Object.fromEntries(Object.entries(votes).filter(([, id]) => id !== first));
  return [first, rest.length ? pickOne(others, rest, seed) : null];
}

// players: [id], events: [eventId] in story order, votes: { eventId: { voterId: choiceId } }
export function play({ players, events, votes = {}, seed = "" }) {
  const parts = Object.fromEntries(players.map((p) => [p, 0]));
  const scores = Object.fromEntries(players.map((p) => [p, 0]));

  const results = events.map((id) => {
    const cast = votes[id] || {};
    const { counts, top } = tally(cast);
    const scorers = Object.keys(cast).filter((voter) => top.includes(cast[voter]));
    for (const voter of scorers) scores[voter]++;
    // Without votes, somebody still has to play the part.
    const pool = top.length ? top : players;
    const fewest = Math.min(...pool.map((p) => parts[p]));
    const winner = pickRandom(pool.filter((p) => parts[p] === fewest), seed + id);
    parts[winner]++;
    return { id, votes: cast, counts, top, scorers, winner };
  });

  // Friends who are in the story but never voted cannot win or be the target.
  const voters = players.filter((p) => events.some((id) => votes[id]?.[p]));
  const best = Math.max(0, ...voters.map((p) => scores[p]));
  const leaders = voters.filter((p) => scores[p] === best);
  const allTied = leaders.length === voters.length;
  const targets = allTied ? [] : leaders;

  const rest = voters.filter((p) => !targets.includes(p));
  const second = Math.max(0, ...rest.map((p) => scores[p]));
  const winners = rest.filter((p) => scores[p] === second);

  // Everyone without a part gets a cameo, topped up to three with the fewest parts.
  const quiet = [...players].sort((a, b) => parts[a] - parts[b] || hash(seed + a) - hash(seed + b));
  const cameos = quiet.filter((p, i) => parts[p] === 0 || i < 3);
  return { results, parts, scores, voters, cameos, targets, winners };
}

// Gives each cameo player a different line, skipping lines that contradict a part
// they played. lines: [{ not: [eventId], story, picture }], returns [{ player, story, picture }]
export function castCameos(players, lines, winners) {
  let left = [...lines];
  return players.map((player) => {
    if (!left.length) left = [...lines];
    const fits = left.find((line) => !line.not?.some((id) => winners[id] === player));
    const line = fits ?? left[0];
    left = left.filter((other) => other !== line);
    return { player, story: line.story, picture: line.picture };
  });
}

// jail: { team: [eventId], free: [eventId] }. One free part outweighs any team part.
export function inJail(player, winners, jail) {
  const won = (ids) => ids.some((id) => winners[id] === player);
  return won(jail.team) && !won(jail.free);
}

// Fills in the names in one story passage.
//   {name}                the winner of this event
//   {plan}                the winner of the event with id "plan"
//   {plan|*’s|their own}  "Sam’s", or "their own" if this event has the same winner
// winners: { eventId: playerId }
export function tell(event, winners, nameOf, jail) {
  const me = winners[event.id];
  let story = event.story;
  if (event.same && winners[event.same.as] === me) story = event.same.story;
  else if (event.jailed && inJail(me, winners, jail)) story = event.jailed;
  return story.replace(
    /\{(\w+)(?:\|([^|}]*)\|([^}]*))?\}/g,
    (_, id, other = "*", own = "*") => {
      const who = id === "name" ? me : winners[id];
      const text = id !== "name" && who === me ? own : other;
      return text.replace("*", () => nameOf(who));
    }
  );
}
