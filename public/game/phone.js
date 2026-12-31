import { openStore } from "./store.js";
import { warmups, events } from "./content.js";

const screen = document.getElementById("screen");
const error = document.getElementById("error");
const code = new URLSearchParams(location.search).get("g");

const show = (...nodes) => screen.replaceChildren(...nodes);
function el(tag, text, props = {}) {
  return Object.assign(document.createElement(tag), { textContent: text }, props);
}

let store, setup, state, claims = {}, myVote = null, voteKey = "", stopVote = () => {};

const me = () => Object.keys(claims).find((id) => claims[id] === store.uid);

async function pickName(id) {
  error.textContent = "";
  try {
    if (!(await store.claim(`games/${code}/claims/${id}`)))
      error.textContent = "Someone else just took that name.";
  } catch {
    error.textContent = "That didn't work. Please try again.";
  }
}

async function vote(question, player, choice) {
  error.textContent = "";
  try {
    await store.set(`games/${code}/votes/${question}/${player}`, choice);
  } catch {
    error.textContent = "Your vote wasn't saved. Please try again.";
  }
}

// Follow my own vote for the current question, so a refresh keeps it.
function followVote(player) {
  const key = player && state?.phase === "vote" ? `${state.q}/${player}` : "";
  if (key === voteKey) return;
  voteKey = key;
  stopVote();
  stopVote = () => {};
  myVote = null;
  error.textContent = "";
  if (key)
    stopVote = store.watch(`games/${code}/votes/${key}`, (value) => {
      if (key !== voteKey) return;
      myVote = value;
      render();
    });
}

function render() {
  if (!setup) return show(el("h1", "No game here"), el("p", "Scan the code on the TV again."));
  const player = me();
  followVote(player);

  if (!player) {
    const list = el("div", "", { className: "choices" });
    for (const [id, name] of Object.entries(setup.players))
      list.append(el("button", claims[id] ? `${name} (taken)` : name, {
        disabled: Boolean(claims[id]),
        onclick: () => pickName(id),
      }));
    return show(el("h1", "Who are you?"), list);
  }

  const name = setup.players[player];
  if (state?.phase === "vote") {
    const question = [...warmups, ...events].find((q) => q.id === state.q);
    if (!question) return show(el("h1", "Please refresh this page"));
    const options = question.pool === "dogs" ? setup.dogs : setup.players;
    const list = el("div", "", { className: "choices" });
    for (const [id, label] of Object.entries(options)) {
      const button = el("button", label, { onclick: () => vote(state.q, player, id) });
      button.setAttribute("aria-pressed", String(myVote === id));
      list.append(button);
    }
    return show(
      el("p", name, { className: "who" }),
      el("h1", `Most likely to ${question.ask}?`),
      list,
      el("p", myVote ? "Vote saved. You can change it until the next question." : "Pick one.")
    );
  }

  const message = {
    lobby: "You're in. The game starts soon.",
    reveal: "Look at the TV!",
    finale: "Voting is over. Look at the TV!",
  }[state?.phase] || "Look at the TV!";
  show(el("p", name, { className: "who" }), el("h1", message));
}

try {
  if (!/^[a-z0-9]+$/.test(code || "")) render();
  else {
    store = await openStore();
    store.watch(`games/${code}/claims`, (v) => { claims = v || {}; render(); });
    store.watch(`games/${code}/state`, (v) => { state = v; render(); });
    store.watch(`games/${code}/setup`, (v) => { setup = v; render(); });
  }
} catch (e) {
  console.error(e);
  show(el("h1", "Can't connect"), el("p", "Check your internet connection and refresh this page."));
}
