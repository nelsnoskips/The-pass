// The connect page. Nothing is kept in browser storage: closing the page forgets it.
const $ = (id) => document.getElementById(id);
const WHY = {
  signed_out: "Your Pinterest session ended. Connect again to continue.",
  studio: "Sign in to the studio first, then come back to this page.",
  not_approved: "Pinterest only lets us read boards from business accounts for now. You can use screenshots in your photo request instead.",
  rate_limited: "Pinterest is busy. Wait a minute and try again.",
  claude: "Claude couldn’t describe these Pins. Try again, or pick different ones.",
  setup: "Claude isn’t set up on this site yet.",
};
const MAX = 4;
let board = null, bookmark = null, picked = new Set();
const say = (t) => { $("msg").textContent = t; };

async function api(path, body) {
  let res;
  try { res = await fetch("/api/pinterest/" + path, body === undefined ? {} : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); }
  catch { throw new Error("We couldn’t reach the site. Check your connection and try again."); }
  const j = await res.json().catch(() => ({}));
  if (res.ok) return j;
  if (j.error === "signed_out") show(false);
  throw new Error(WHY[j.error] || "That didn’t work. Please try again.");
}
function show(on) { $("intro").hidden = on; $("app").hidden = $("off").hidden = !on; }
function count() {
  $("describe").disabled = !picked.size;
  $("picked").textContent = picked.size ? `${picked.size} of ${MAX} picked. They’re sent to Claude, an AI service.` : "The Pins you pick are sent to Claude, an AI service.";
  for (const i of $("pins").querySelectorAll("input")) i.disabled = !i.checked && picked.size >= MAX;
}
function add(pin) {
  const li = document.createElement("li"), label = document.createElement("label"), box = document.createElement("input"), img = new Image(), a = document.createElement("a");
  box.type = "checkbox"; box.setAttribute("aria-label", pin.title || "Pin");
  box.onchange = () => { if (box.checked) picked.add(pin.id); else picked.delete(pin.id); count(); };
  img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer"; img.src = pin.image;
  a.href = `https://www.pinterest.com/pin/${encodeURIComponent(pin.id)}/`; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "View on Pinterest";
  label.append(img, box); // the box sits below: Pinterest asks that nothing covers a Pin
  li.append(label, a); $("pins").append(li);
}
async function load(b, next) {
  say("Loading Pins…");
  try {
    const j = await api(`pins?board=${b.id}${next ? `&bookmark=${encodeURIComponent(next)}` : ""}`);
    if (board !== b) return;
    j.items.forEach(add); bookmark = j.bookmark; $("more").hidden = !bookmark; count();
    say($("pins").children.length ? "" : "This board has no pictures to show.");
  } catch (e) { if (board === b) say(e.message); }
}
async function start() {
  say("Loading your boards…");
  try {
    const { boards } = await api("boards");
    $("boards").replaceChildren(...boards.map((b) => {
      const el = document.createElement("button"); el.textContent = b.name; el.setAttribute("aria-pressed", "false");
      el.onclick = () => {
        for (const x of $("boards").children) x.setAttribute("aria-pressed", String(x === el));
        board = b; picked = new Set(); $("pins").replaceChildren(); $("more").hidden = true; $("result").hidden = true; $("text").value = "";
        $("boardName").textContent = b.name; $("pinBox").hidden = false; count(); load(b);
      };
      return el;
    }));
    say(boards.length ? "" : "There are no public boards on this account.");
  } catch (e) { say(e.message); }
}
$("more").onclick = () => load(board, bookmark);
$("describe").onclick = async () => {
  const from = board; $("describe").disabled = true; say("Claude is looking at your Pins…");
  try {
    const { text } = await api("describe", { pins: [...picked] });
    if (board !== from) return;
    $("text").value = text; $("result").hidden = false; $("result").scrollIntoView({ block: "center" }); $("text").focus(); say("");
  } catch (e) { say(e.message); } finally { count(); }
};
$("copy").onclick = async () => {
  try { await navigator.clipboard.writeText($("text").value); say("Copied. Paste it under Include in your photo request."); }
  catch { $("text").select(); say("The text is selected. Copy it now."); }
};
$("off").onclick = async () => {
  try {
    const { revoked } = await api("disconnect", {});
    board = null; picked = new Set(); $("boards").replaceChildren(); $("pins").replaceChildren(); $("text").value = ""; $("pinBox").hidden = $("result").hidden = true; show(false);
    say(revoked ? "Pinterest is disconnected." : "You’re signed out here. To remove access fully, also remove Madison 4 in your Pinterest settings.");
  } catch (e) { say(e.message); }
};
// Drops the one-time sign-in code from the address. Pinterest doesn't allow a second redirect.
if (location.pathname !== "/pinterest") history.replaceState(null, "", "/pinterest");
if (!$("app").hidden) start();
