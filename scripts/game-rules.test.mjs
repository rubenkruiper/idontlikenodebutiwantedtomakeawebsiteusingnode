// Run with: node --test scripts/game-rules.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { play, tally, pickOne } from "../public/game/rules.js";

const players = ["a", "b", "c", "d"];

test("voters for the most-picked person score", () => {
  const r = play({ players, events: ["e"], votes: { e: { a: "b", b: "b", c: "b", d: "a" } } });
  assert.equal(r.results[0].winner, "b");
  assert.deepEqual(r.scores, { a: 1, b: 1, c: 1, d: 0 });
});

test("on a tie, voters for any tied person score", () => {
  const r = play({ players, events: ["e"], votes: { e: { a: "a", b: "a", c: "b", d: "b" } } });
  assert.deepEqual(r.scores, { a: 1, b: 1, c: 1, d: 1 });
});

test("a tied part goes to whoever has fewer parts, for any seed", () => {
  for (let i = 0; i < 50; i++) {
    const r = play({
      players, events: ["e1", "e2"], seed: String(i),
      votes: { e1: { a: "a", b: "a" }, e2: { a: "a", b: "b" } },
    });
    assert.equal(r.results[1].winner, "b");
  }
});

test("missing votes: the part is still filled and nobody scores", () => {
  const r = play({ players, events: ["e"], votes: {} });
  assert.ok(players.includes(r.results[0].winner));
  assert.deepEqual(Object.values(r.scores), [0, 0, 0, 0]);
  assert.deepEqual(r.targets, []);
});

test("top scorer is the target and the runner-up wins", () => {
  const r = play({
    players, events: ["e1", "e2"],
    votes: { e1: { a: "b", b: "b", c: "b", d: "d" }, e2: { a: "c", b: "d", c: "b", d: "c" } },
  });
  assert.deepEqual(r.scores, { a: 2, b: 1, c: 1, d: 1 });
  assert.deepEqual(r.targets, ["a"]);
  assert.deepEqual(r.winners, ["b", "c", "d"]);
});

test("a cameo player on the top score is the target, not the mastermind", () => {
  const r = play({
    players, events: ["e1", "e2"],
    votes: { e1: { a: "b", b: "b", c: "c", d: "b" }, e2: { a: "b", b: "c", c: "b", d: "c" , },
    },
  });
  // e2 ties b and c, so a, b and d all score twice; only c is not a target.
  assert.deepEqual(r.targets, ["a", "b", "d"]);
  assert.ok(r.cameos.includes("a"));
  assert.equal(r.mastermind, "c");
  assert.deepEqual(r.winners, ["c"]);
});

test("a free cameo player is the mastermind", () => {
  const r = play({ players, events: ["e"], votes: { e: { a: "b", b: "b", c: "b", d: "a" } } });
  assert.equal(r.mastermind, "d");
});

test("everyone tied: no target or mastermind, everyone wins", () => {
  const r = play({ players, events: ["e"], votes: { e: { a: "a", b: "a", c: "a", d: "a" } } });
  assert.deepEqual(r.targets, []);
  assert.equal(r.mastermind, null);
  assert.deepEqual(r.winners, players);
});

test("an absent friend can get a part but cannot win", () => {
  const r = play({ players, events: ["e"], votes: { e: { a: "d", b: "d", c: "a" } } });
  assert.equal(r.results[0].winner, "d");
  assert.deepEqual(r.winners, ["c"]);
});

test("same seed gives the same result; single questions resolve ties", () => {
  const votes = { a: "x", b: "y" };
  assert.equal(pickOne(votes, ["x", "y"], "s"), pickOne(votes, ["y", "x"], "s"));
  assert.deepEqual(tally(votes).top, ["x", "y"]);
  assert.equal(pickOne({}, ["x"], "s"), "x");
});

test("random games always keep the plan's promises", () => {
  const events = ["e1", "e2", "e3", "e4", "e5"];
  for (let i = 0; i < 3000; i++) {
    const votes = {};
    for (const e of events) {
      votes[e] = {};
      for (const p of players)
        if (Math.random() < 0.9) votes[e][p] = players[Math.floor(Math.random() * 4)];
    }
    const r = play({ players, events, votes, seed: String(i) });
    assert.ok(!r.targets.includes(r.mastermind));
    assert.ok(r.winners.every((w) => !r.targets.includes(w)));
    if (r.voters.length) assert.ok(r.winners.length > 0);
    if (r.targets.length) assert.ok(r.mastermind);
  }
});
