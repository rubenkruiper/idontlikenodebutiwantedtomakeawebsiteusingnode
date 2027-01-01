import { openStore, isLocal } from "./store.js";
import { warmups, events, jail, cameos, ending, lightPictures } from "./content.js";
import { play, tally, pickOne, pickTwo, tell, castCameos } from "./rules.js";

const $ = (id) => document.getElementById(id);
const stage = $("stage");
const SAVED = isLocal ? "most-likely-code-local" : "most-likely-code";

let store, code, game, stopGame = () => {};

function el(tag, content = "", props = {}) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...[content].flat());
  return node;
}
// Long lists get a more compact layout, so 14 players still fit on the TV.
const listClass = (name, items) => (items.length > 7 ? `${name} many` : name);
const show = (...nodes) => stage.replaceChildren(...nodes);

// A full-screen picture with the text on its empty left side.
const pictureUrl = (name) => new URL(`images/${name}.jpeg`, location.href).href;
function scene(picture, ...nodes) {
  show(...nodes);
  document.body.classList.add("scene", lightPictures.includes(picture) ? "light" : "dark");
  document.body.dataset.picture = picture;
  document.body.style.setProperty("--picture", `url("${pictureUrl(picture)}")`);
}
// Shrinks the text until it fits, so long passages and large groups still work.
function fit() {
  stage.classList.add("measuring"); // without the moving stamp, which takes up extra room
  for (let size = 1; size >= 0.4; size -= 0.04) {
    stage.style.setProperty("--fit", size);
    if (stage.scrollHeight <= stage.clientHeight) break;
  }
  stage.classList.remove("measuring");
}
// Loads all pictures early and keeps them, so the finale has no delays, even offline.
let loaded;
function loadPictures() {
  loaded ??= [...events, ...cameos].map((e) => e.picture).concat(Object.values(ending.pictures))
    .map((name) => Object.assign(new Image(), { src: pictureUrl(name) }));
}
const save = (path, value) =>
  store.set(`games/${code}/${path}`, value).catch((e) => {
    console.error(e);
    $("notice").textContent = "That change was refused by the database. Refresh this page.";
  });

/* ---------- names and results ---------- */

const nameOf = (id) => game.setup.players[id] ?? game.setup.dogs[id] ?? "?";
const list = (ids) => new Intl.ListFormat("en").format(ids.map(nameOf));

const result = () =>
  play({
    players: Object.keys(game.setup.players),
    events: events.map((e) => e.id),
    votes: game.votes,
    seed: code,
  });
/* ---------- the running order ---------- */

const beforeFinale = [
  { phase: "lobby", draw: drawLobby },
  ...warmups.flatMap((q, i) => [
    { phase: "vote", q, label: `Warm-up ${i + 1} of ${warmups.length}`, draw: drawVote },
    { phase: "reveal", q, draw: drawReveal },
  ]),
  ...events.map((q, i) => ({
    phase: "vote", q, label: `Question ${i + 1} of ${events.length}`, draw: drawVote,
  })),
  { phase: "finale", draw: () => show(el("h1", "All votes are in. Ready for the story?")) },
];

function slides() {
  if ((game.state?.i ?? 0) < beforeFinale.length - 1) return beforeFinale;
  const r = result();
  const winners = Object.fromEntries(r.results.map((e) => [e.id, e.winner]));
  const [dog, otherDog] = pickTwo(game.votes?.dog, Object.keys(game.setup.dogs), code + "dog");
  // Lets the ending and cameos mention the dogs and everyone who won an event.
  const say = (text, who) => tell(
    { id: "who", story: text }, { ...winners, dog, otherDog: otherDog ?? dog, who }, nameOf, jail);
  const how = r.targets.length > 1 ? "several" : r.targets.length ? "one" : "nobody";
  const groups = (text) => text
    .replaceAll("{target}", () => list(r.targets))
    .replaceAll("{targetWord}", r.targets.length > 1 ? "targets" : "target").replaceAll("{winner}", () => list(r.winners));
  const passage = (picture, text, extra) => ({
    phase: "finale",
    draw: () => scene(picture, ...[el("p", say(groups(text)), { className: "story" }), extra?.()].filter(Boolean)),
  });

  const story = r.results.map((event, i) => ({
    phase: "finale", draw: () => drawEvent(event, events[i], winners),
  }));
  // Cameos come before the last event, which leads straight into the ending.
  const cast = castCameos(r.cameos, cameos, winners);
  story.splice(-1, 0, ...cast.map(({ player, story, picture }) => ({
    phase: "finale",
    draw: () => scene(picture, el("h1", "Meanwhile…"),
      el("p", say(story, player), { className: "story" })),
  })));
  const { pictures } = ending;
  const samePerson = winners.agent === winners.forgets;
  return [
    ...beforeFinale,
    ...story,
    passage(pictures.bark, ending.bark),
    passage(pictures.note, ending.note),
    passage(pictures.question, samePerson ? ending.questionSame : ending.question),
    { phase: "finale", draw: () => drawScores(r) },
    passage(pictures.walk, ending.takedown[how], () => how !== "nobody" && scoreList(r, r.targets, true)),
    { phase: "finale", draw: () => drawScores(r, groups(
      ending.win[how === "nobody" ? "everyone" : r.winners.length > 1 ? "several" : "one"])) },
  ];
}

function go(step) {
  if (!game?.setup || $("manual-dialog").open) return;
  // Reaching the finale adds the story slides, so compute them for the new position.
  const i = (game.state?.i ?? 0) + step;
  const slide = slides()[i];
  if (!slide) return;
  save("state", { i, phase: slide.phase, q: slide.q?.id ?? null });
}

/* ---------- screens ---------- */

function drawLobby() {
  const link = new URL("index.html", location.href);
  link.search = isLocal ? `?local=1&g=${code}` : `?g=${code}`;
  const qr = qrcode(0, "M");
  qr.addData(link.href);
  qr.make();
  const picture = el("div", "", { className: "qr" });
  picture.innerHTML = qr.createSvgTag({ scalable: true, margin: 2 });

  const claims = game.claims || {};
  const names = el("ul", Object.keys(game.setup.players).map((id) =>
    el("li", claims[id]
      ? [`${nameOf(id)} is in `, el("button", "Free name", {
          type: "button", onclick: () => save(`claims/${id}`, null),
        })]
      : `${nameOf(id)}…`, { className: claims[id] ? "in" : "" })
  ), { className: listClass("names", Object.keys(game.setup.players)) });

  show(
    el("h1", "Scan to join"),
    el("div", [picture, el("div", [
      el("p", "Then tap your own name."), names,
      el("p", el("a", link.href, { href: link.href, target: "_blank" })),
    ])], { className: "columns" })
  );
}

function drawVote({ q, label }) {
  const votes = Object.keys(game.votes?.[q.id] || {});
  // Votes entered by hand count too, for people without a phone.
  const expected = new Set([...Object.keys(game.claims || {}), ...votes]).size;
  const done = expected > 0 && votes.length === expected;
  show(
    el("p", label, { className: "label" }),
    el("h1", `Most likely to ${q.ask}?`),
    el("p", done ? "All votes are in!" : `${votes.length} of ${expected} votes in`, { className: "count" })
  );
}

function drawVotes(votes = {}) {
  const { counts } = tally(votes);
  const order = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  if (!order.length) return el("p", "Nobody voted.");
  return el("ul", order.map((id) => el("li", [
    el("strong", `${nameOf(id)}: ${counts[id]}`),
    el("span", list(Object.keys(votes).filter((voter) => votes[voter] === id))),
  ])), { className: "votes" });
}

function drawReveal({ q }) {
  show(el("h1", `Most likely to ${q.ask}?`), drawVotes(game.votes?.[q.id]));
}

function drawEvent(event, content, winners) {
  scene(content.picture,
    el("p", `Most likely to ${content.ask}`, { className: "label" }),
    el("p", tell(content, winners, nameOf, jail), { className: "story" }),
    drawVotes(event.votes));
}

function scoreList(r, ids, final) {
  const rows = ids.map((id) => {
    const out = final && r.targets.includes(id);
    const won = final && r.winners.includes(id);
    return el("li", [el("strong", nameOf(id)), el("span", out ? "TAKEN OUT" : String(r.scores[id]))],
      { className: out ? "out" : won ? "won" : "" });
  });
  return el("ol", rows, { className: "scores" });
}

// With a heading for the winner, this is the last screen of the game.
function drawScores(r, winnerHeading) {
  // Once the targets are taken out, they drop to the bottom and the winner is on top.
  const out = (id) => Boolean(winnerHeading) && r.targets.includes(id);
  const order = [...r.voters].sort((a, b) => out(a) - out(b) || r.scores[b] - r.scores[a]);
  scene(winnerHeading ? ending.pictures.walk : ending.pictures.question,
    el("h1", winnerHeading ?? "The final scores"), scoreList(r, order, Boolean(winnerHeading)));
  if (winnerHeading) stage.append(el("p", [
    el("button", "Download CSV", { type: "button", onclick: () => downloadCsv(r) }),
    el("button", "Delete online copy", { type: "button", onclick: clearGame }),
    el("button", "New game", { type: "button", onclick: () => { if (confirm("Leave this game and set up a new one?")) leave(); } }),
  ], { className: "actions" }));
}

/* ---------- record ---------- */

function downloadCsv(r) {
  const rows = [["question", "voter", "choice", "event winner", "point"]];
  for (const q of warmups) {
    const pool = Object.keys(q.pool === "dogs" ? game.setup.dogs : game.setup.players);
    const votes = game.votes?.[q.id] || {};
    const winner = nameOf(pickOne(votes, pool, code + q.id));
    for (const id in votes) rows.push([`Warm-up: ${q.ask}`, nameOf(id), nameOf(votes[id]), winner, 0]);
  }
  r.results.forEach((event, i) => {
    for (const id in event.votes)
      rows.push([events[i].ask, nameOf(id), nameOf(event.votes[id]), nameOf(event.winner),
        event.scorers.includes(id) ? 1 : 0]);
  });
  const csv = rows.map((row) => row.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  // The leading mark makes Excel read accents correctly.
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
  el("a", "", { href: url, download: "most-likely-to.csv" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function clearGame() {
  if (!confirm("Delete all names and votes from the online database? Download the CSV first if you want to keep them.")) return;
  stopGame(); // otherwise the deletion looks like a game that went missing
  try {
    await store.set(`games/${code}`, null);
    leave();
    $("notice").textContent = "Online copy deleted.";
  } catch (e) {
    console.error(e);
    openGame(code);
    $("notice").textContent = "Deleting failed. Check the connection and try again.";
  }
}

function leave() {
  stopGame();
  localStorage.removeItem(SAVED);
  code = game = undefined;
  render();
}

/* ---------- votes by hand ---------- */

function openManual() {
  const slide = slides()[game.state?.i ?? 0];
  const votes = game.votes?.[slide.q.id] || {};
  const options = slide.q.pool === "dogs" ? game.setup.dogs : game.setup.players;
  // Existing votes stay hidden: the TV must not give them away.
  $("manual-rows").replaceChildren(...Object.keys(game.setup.players).map((id) =>
    votes[id]
      ? el("p", `${nameOf(id)}: already voted`)
      : el("label", [nameOf(id), el("select", [
          new Option("No vote", ""),
          ...Object.entries(options).map(([choice, name]) => new Option(name, choice)),
        ], { name: id })])
  ));
  const dialog = $("manual-dialog");
  dialog.returnValue = "";
  dialog.onclose = () => {
    if (dialog.returnValue !== "save") return;
    for (const select of dialog.querySelectorAll("select"))
      if (select.value) save(`votes/${slide.q.id}/${select.name}`, select.value);
  };
  dialog.showModal();
}

/* ---------- setup and start ---------- */

const lines = (id) => $(id).value.split("\n").map((s) => s.trim()).filter(Boolean);
const keyed = (prefix, names) => Object.fromEntries(names.map((name, i) => [prefix + i, name]));

$("setup").onsubmit = async (event) => {
  event.preventDefault();
  const players = lines("players");
  const dogs = lines("dogs");
  const lower = players.map((n) => n.toLowerCase());
  const problem =
    players.length < 3 ? "Add at least three players." :
    dogs.length < 2 ? "Add at least two dogs." :
    new Set(lower).size < lower.length ? "Two players have the same name. Add an initial." : "";
  $("setup-error").textContent = problem;
  if (problem) return;

  const button = event.submitter;
  if (button) button.disabled = true;
  try {
    // No vowels or lookalikes, so a code never spells anything.
    const letters = "bcdfghjkmnpqrstvwxz23456789";
    const fresh = Array.from(crypto.getRandomValues(new Uint32Array(8)), (n) => letters[n % letters.length]).join("");
    await store.set(`games/${fresh}/host`, store.uid);
    await store.set(`games/${fresh}/setup`, { players: keyed("p", players), dogs: keyed("d", dogs) });
    await store.set(`games/${fresh}/state`, { i: 0, phase: "lobby" });
    localStorage.setItem(SAVED, fresh);
    openGame(fresh);
  } catch (e) {
    console.error(e);
    $("setup-error").textContent = "Couldn't create the game. Check the connection and the Firebase rules.";
  }
  if (button) button.disabled = false;
};

function openGame(which) {
  code = which;
  const failed = (e) => {
    console.error(e);
    leave();
    $("notice").textContent = "The previous game could not be opened.";
  };
  stopGame = store.watch(`games/${code}`, (value) => {
    if (!value?.setup) return failed(new Error("Game not found"));
    game = value;
    render();
  }, failed);
}

function render() {
  const playing = Boolean(game?.setup);
  document.body.className = "tv";
  delete document.body.dataset.picture;
  $("setup").hidden = playing;
  stage.hidden = $("controls").hidden = !playing;
  if (!playing) return;
  const all = slides();
  const i = game.state?.i ?? 0;
  const slide = all[i];
  // Questions alternate between four flat colours, like the cards in a title sequence.
  if (slide.phase !== "lobby") document.body.classList.add(`paint${i % 4}`);
  slide.draw(slide);
  loadPictures();
  fit();
  $("back").disabled = i === 0;
  $("next").disabled = i === all.length - 1;
  $("manual").hidden = slide.phase !== "vote";
}

addEventListener("resize", () => game?.setup && fit());
$("next").onclick = () => go(1);
$("back").onclick = () => go(-1);
$("manual").onclick = openManual;
addEventListener("keydown", (e) => {
  if (e.repeat) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") go(1);
  if (e.key === "ArrowLeft" || e.key === "PageUp") go(-1);
});

try {
  store = await openStore();
  store.online((on) => {
    $("notice").textContent = isLocal
      ? "Test mode: only tabs in this browser can join."
      : on ? "" : "Offline. You can still enter votes by hand and finish the game.";
  });
  const saved = localStorage.getItem(SAVED);
  if (saved) openGame(saved);
  else render();
} catch (e) {
  console.error(e);
  $("notice").textContent = "Can't connect to the database. Check the internet connection and refresh.";
}
