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

  const cameos = players.filter((p) => parts[p] === 0);
  const free = (p) => !targets.includes(p);
  const ranked = (ids, value) => {
    const high = Math.max(...ids.map(value));
    return pickRandom(ids.filter((p) => value(p) === high), seed + "mastermind");
  };
  let mastermind = null;
  if (!allTied) {
    const freeCameos = cameos.filter(free);
    mastermind = freeCameos.length
      ? ranked(freeCameos, (p) => (voters.includes(p) ? scores[p] : -1))
      : ranked(players.filter(free), (p) => parts[p]);
  }

  return { results, parts, scores, voters, cameos, targets, winners, mastermind };
}
