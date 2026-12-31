// The only file that talks to Firebase.
// These web settings are public by design; the protection is in
// database.rules.json. With ?local=1 in the address, or if this is null,
// the game runs in test mode instead: tabs of one browser only.
const firebaseConfig = {
  apiKey: "AIzaSyDuIleX63NoKw8uP_iZST1kkWDD8nTRx30",
  authDomain: "murderinmoorpark.firebaseapp.com",
  databaseURL: "https://murderinmoorpark-default-rtdb.firebaseio.com",
  projectId: "murderinmoorpark",
  storageBucket: "murderinmoorpark.firebasestorage.app",
  messagingSenderId: "941734592175",
  appId: "1:941734592175:web:aef7b90284ada3f613de5a",
};

const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
export const isLocal =
  !firebaseConfig || new URLSearchParams(location.search).has("local");

/* A store has:
   uid                     who this browser is
   watch(path, cb, onErr)  calls cb(value or null) now and on every change; returns a stop function
   set(path, value)        saves (null deletes); rejects if refused
   claim(path)             writes uid if the path is empty; returns true if it is now ours
   online(cb)              calls cb(true/false) when the connection changes            */
export async function openStore() {
  return isLocal ? localStore() : firebaseStore();
}

async function firebaseStore() {
  const [{ initializeApp }, auth, db] = await Promise.all(
    ["app", "auth", "database"].map((m) => import(`${SDK}firebase-${m}.js`))
  );
  const app = initializeApp(firebaseConfig);
  const { user } = await auth.signInAnonymously(auth.getAuth(app));
  const base = db.getDatabase(app);
  const at = (path) => db.ref(base, path);
  return {
    uid: user.uid,
    watch: (path, cb, onErr = console.error) =>
      db.onValue(at(path), (snap) => cb(snap.val()), onErr),
    set: (path, value) => db.set(at(path), value),
    async claim(path) {
      const result = await db.runTransaction(at(path), (now) =>
        now === null || now === user.uid ? user.uid : undefined
      );
      return result.committed;
    },
    online: (cb) => db.onValue(at(".info/connected"), (snap) => cb(snap.val() === true)),
  };
}

// Test mode: keeps everything in localStorage. Each tab is a different person.
function localStore() {
  const KEY = "most-likely-local";
  const uid = sessionStorage.uid || (sessionStorage.uid = "u" + Math.random().toString(36).slice(2));
  const watchers = new Set();
  const load = () => JSON.parse(localStorage.getItem(KEY) || "{}");
  const read = (path) => path.split("/").reduce((node, key) => node?.[key], load()) ?? null;
  const notify = () => watchers.forEach((w) => {
    const value = read(w.path);
    const text = JSON.stringify(value);
    if (text !== w.last) { w.last = text; w.cb(value); }
  });
  addEventListener("storage", notify);
  const store = {
    uid,
    watch(path, cb) {
      const w = { path, cb };
      watchers.add(w);
      queueMicrotask(notify);
      return () => watchers.delete(w);
    },
    async set(path, value) {
      const tree = load();
      const keys = path.split("/");
      const last = keys.pop();
      const parent = keys.reduce((node, key) => (node[key] ??= {}), tree);
      if (value === null) delete parent[last];
      else parent[last] = value;
      localStorage.setItem(KEY, JSON.stringify(tree));
      notify();
    },
    async claim(path) {
      const now = read(path);
      if (now && now !== uid) return false;
      await store.set(path, uid);
      return true;
    },
    online: (cb) => cb(true),
  };
  return store;
}
