// Run with: node --test scripts/game-rules.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { play, tally, pickOne, pickTwo, tell, inJail, castCameos } from "../public/game/rules.js";
import { existsSync } from "node:fs";
import { events as story, jail, cameos, ending, lightPictures } from "../public/game/content.js";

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

test("a player without a part can be the target too", () => {
  const r = play({
    players, events: ["e1", "e2"],
    votes: { e1: { a: "b", b: "b", c: "c", d: "b" }, e2: { a: "b", b: "c", c: "b", d: "c" , },
    },
  });
  // e2 ties b and c, so a, b and d all score twice; only c is not a target.
  assert.deepEqual(r.targets, ["a", "b", "d"]);
  assert.ok(r.cameos.includes("a"));
  assert.deepEqual(r.winners, ["c"]);
});

test("everyone tied: no target, everyone wins", () => {
  const r = play({ players, events: ["e"], votes: { e: { a: "a", b: "a", c: "a", d: "a" } } });
  assert.deepEqual(r.targets, []);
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
    assert.ok(r.winners.every((w) => !r.targets.includes(w)));
    if (r.voters.length) assert.ok(r.winners.length > 0);
  }
});

test("a passage can mention the winner of an earlier event", () => {
  const event = { id: "x", story: "{name} finds {plan|*’s|their own} map. {plan} waves." };
  const nameOf = (id) => ({ a: "Ann", b: "B$&n" })[id];
  assert.equal(tell(event, { x: "a", plan: "b" }, nameOf), "Ann finds B$&n’s map. B$&n waves.");
  assert.equal(tell(event, { x: "a", plan: "a" }, nameOf), "Ann finds their own map. Ann waves.");
});

test("the real story only mentions earlier events, and every name gets filled in", () => {
  story.forEach((event, i) => {
    const earlier = story.slice(0, i).map((e) => e.id);
    if (event.same) assert.ok(earlier.includes(event.same.as), event.id);
    for (const text of [event.story, event.same?.story ?? "", event.jailed ?? ""])
      for (const [, id] of text.matchAll(/\{(\w+)/g))
        assert.ok(id === "name" || earlier.includes(id), `${event.id} mentions ${id}`);
    for (const everyone of [(e) => e.id, () => "one"]) {
      const winners = Object.fromEntries(story.map((e) => [e.id, everyone(e)]));
      const told = tell(event, winners, (id) => `<${id}>`, jail);
      assert.doesNotMatch(told, /[{}|*]|undefined/, event.id);
    }
  });
});

test("jail: team parts lock you up, unless you escaped or have a badge", () => {
  const cell = { team: ["thief", "snack"], free: ["chase", "catch"] };
  assert.equal(inJail("a", { thief: "a", chase: "b" }, cell), true);
  assert.equal(inJail("a", { thief: "a", chase: "a" }, cell), false);
  assert.equal(inJail("a", { snack: "a", catch: "a" }, cell), false);
  assert.equal(inJail("a", { stolen: "a", thief: "b" }, cell), false);

  const ids = story.map((e) => e.id);
  for (const id of [...jail.team, ...jail.free]) assert.ok(ids.includes(id), id);
  const bail = story.find((e) => e.id === "bail");
  const others = Object.fromEntries(ids.map((id) => [id, "x"]));
  const told = (extra) => tell(bail, { ...others, bail: "a", ...extra }, (id) => id, jail);
  assert.doesNotMatch(told({}), /Tiny/);
  assert.match(told({ thief: "a" }), /Tiny/);
  assert.doesNotMatch(told({ thief: "a", chase: "a" }), /Tiny/);
});

test("the two dogs are the winner and the runner-up, and never the same", () => {
  assert.deepEqual(pickTwo({ a: "x", b: "x", c: "z" }, ["x", "y", "z"], "s"), ["x", "z"]);
  assert.deepEqual(pickTwo({ a: "x" }, ["x", "y"], "s"), ["x", "y"]);
  const [first, second] = pickTwo({ a: "x", b: "y" }, ["x", "y"], "s");
  assert.notEqual(first, second);
  assert.deepEqual(pickTwo({}, ["x"], "s"), ["x", null]);
});

test("cameos and the ending only use names the game knows", () => {
  const known = [...story.map((e) => e.id), "dog", "otherDog", "target", "targetWord", "winner"];
  const texts = [ending.bark, ending.note, ending.question, ending.questionSame,
    ...Object.values(ending.takedown), ...Object.values(ending.win)];
  for (const [list, extra] of [[cameos.map((c) => c.story), ["name"]], [texts, []]])
    for (const text of list)
      for (const [, id] of text.matchAll(/\{(\w+)/g))
        assert.ok([...known, ...extra].includes(id), `unknown ${id}: ${text}`);
});

test("at least three cameos, fewest parts first, and everyone without a part", () => {
  const five = ["a", "b", "c", "d", "e"];
  const all = (choice) => Object.fromEntries(five.map((p) => [p, choice]));
  const few = play({ players: five, events: ["1", "2", "3"], votes: { 1: all("a"), 2: all("a"), 3: all("b") } });
  assert.deepEqual([...few.cameos].sort(), ["c", "d", "e"]);
  const many = play({ players: five, events: ["1"], votes: { 1: all("a") } });
  assert.deepEqual([...many.cameos].sort(), ["b", "c", "d", "e"]);
  const events = ["1", "2", "3", "4", "5", "6"];
  const votes = { 1: all("a"), 2: all("b"), 3: all("c"), 4: all("d"), 5: all("e"), 6: all("a") };
  const none = play({ players: five, events, votes });
  assert.equal(none.cameos.length, 3);
  assert.ok(!none.cameos.includes("a"));
});

test("cameo lines are all different and never contradict a part", () => {
  for (const line of cameos)
    for (const id of line.not ?? []) assert.ok(story.some((e) => e.id === id), id);
  for (let i = 0; i < 2000; i++) {
    const n = 3 + (i % 12);
    const crew = Array.from({ length: n }, (_, k) => "p" + k);
    const winners = Object.fromEntries(story.map((e) => [e.id, crew[Math.floor(Math.random() * n)]]));
    const count = (p) => Object.values(winners).filter((w) => w === p).length;
    const quiet = [...crew].sort((a, b) => count(a) - count(b)).slice(0, 3);
    const cast = castCameos(quiet, cameos, winners);
    assert.equal(new Set(cast.map((c) => c.story)).size, 3);
    for (const { player, story: text } of cast) {
      const line = cameos.find((c) => c.story === text);
      assert.ok(!line.not?.some((id) => winners[id] === player));
    }
  }
});

test("every passage, cameo and ending screen has an existing picture", () => {
  const used = [...story, ...cameos].map((e) => e.picture).concat(Object.values(ending.pictures));
  for (const name of [...used, ...lightPictures])
    assert.ok(existsSync(new URL(`../public/game/images/${name}.jpeg`, import.meta.url)), name);
  for (const name of lightPictures) assert.ok(used.includes(name), name);
  assert.equal(new Set([...story, ...cameos].map((e) => e.picture)).size, story.length + cameos.length);
});
