// basic helpers
const $ = (sel, root = document) => root.querySelector(sel);

// grab my elements once
const listBox     = $("#list-box");
const statusLine  = $("#status");
const countAll    = $("#count-all");
const countFruit  = $("#count-fruit");
const countVeg    = $("#count-veg");
const fruitZone   = $("#fruit-zone");
const vegZone     = $("#veg-zone");

// app "state" 
const app = {
  all: [],                 // what's left in the All Items list
  placed: { fruit: [], vegetable: [] } // what's in each zone
};

// run when page is ready
window.addEventListener("DOMContentLoaded", start);

async function start() {
  say("loading data…");

  // get the json. keep it same folder as index.html
  let data;
  try {
    const res = await fetch("data.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("bad http: " + res.status);
    data = await res.json();
  } catch (err) {
    say("could not load data.json (serve over http + keep file next to index.html)");
    console.error(err);
    return;
  }

  // mix fruits + vegetables and randomize a bit
  app.all = [...data.fruits, ...data.vegetables]
    .map(x => ({ id: String(x.id), name: x.name, category: x.category }))
    .sort(() => Math.random() - 0.5);

  // show them
  renderAll();
  hookZone(fruitZone);
  hookZone(vegZone);

  say("ready. drag stuff to the right box.");
}

// build the "All Items" list
function renderAll() {
  listBox.innerHTML = "";
  app.all.forEach(item => listBox.append(makeCard(item)));
  updateCounts();
}

// make one draggable card
function makeCard(item) {
  // card frame
  const card = document.createElement("div");
  card.className = "card";
  card.draggable = true;
  card.id = "item-" + item.id;
  card.dataset.id = item.id;
  card.dataset.category = item.category;
  card.setAttribute("role", "listitem");
  card.setAttribute("aria-grabbed", "false");

  // left text
  const title = document.createElement("div");
  title.textContent = item.name;

  // right meta
  const meta = document.createElement("div");
  meta.className = "meta";

  const tag = document.createElement("span");
  tag.className = "tag " + item.category;
  tag.textContent = item.category;

  const id = document.createElement("span");
  id.className = "id";
  id.textContent = "#" + item.id;

  meta.append(tag, id);
  card.append(title, meta);

  // drag events 
  card.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", item.id); // send the id
    e.dataTransfer.effectAllowed = "move";
    card.setAttribute("aria-grabbed", "true");
  });

  card.addEventListener("dragend", () => {
    card.setAttribute("aria-grabbed", "false");
  });

  // double-click puts it back to All Items (if it was in a zone)
  card.addEventListener("dblclick", () => sendBackToAll(item.id));

  return card;
}

// wire a zone to accept only its category
function hookZone(zoneEl) {
  const accept = zoneEl.dataset.accept; // "fruit" or "vegetable"
  const body = $(".zone-body", zoneEl);

  // must block default so drop works
  zoneEl.addEventListener("dragover", (e) => {
    e.preventDefault();

    const id = fromEvent(e);
    const cat = findCat(id);
    zoneEl.classList.toggle("accepting", cat === accept);
    zoneEl.classList.toggle("rejecting", cat && cat !== accept);
    e.dataTransfer.dropEffect = cat === accept ? "move" : "none";
  });

  zoneEl.addEventListener("dragleave", () => {
    zoneEl.classList.remove("accepting", "rejecting");
  });

  zoneEl.addEventListener("drop", (e) => {
    e.preventDefault();
    zoneEl.classList.remove("accepting", "rejecting");

    const id = fromEvent(e);
    if (!id) return;
    const item = findItem(id);
    if (!item) return;

    // only take what matches the zone
    if (item.category !== accept) {
      zoneEl.classList.add("rejecting");
      setTimeout(() => zoneEl.classList.remove("rejecting"), 300);
      say(`nope. "${item.name}" is ${item.category}.`);
      return;
    }

    // move it into this zone
    removeEverywhere(id);
    app.placed[accept].push(item);
    body.append(makeCard(item));
    updateCounts();
    say(`moved "${item.name}" to ${accept}.`);
  });
}

// helpers 

// get id from current drag event
function fromEvent(e) {
  try { return e.dataTransfer.getData("text/plain"); } catch { return null; }
}

// find item by id in any bucket
function findItem(id) {
  return (
    app.all.find(x => x.id === id) ||
    app.placed.fruit.find(x => x.id === id) ||
    app.placed.vegetable.find(x => x.id === id)
  );
}

// find category by id (or null)
function findCat(id) {
  const it = findItem(id);
  return it ? it.category : null;
}

// remove item from all buckets + kill any existing DOM node for it
function removeEverywhere(id) {
  app.all = app.all.filter(x => x.id !== id);
  app.placed.fruit = app.placed.fruit.filter(x => x.id !== id);
  app.placed.vegetable = app.placed.vegetable.filter(x => x.id !== id);
  document.getElementById("item-" + id)?.remove();
}

// put item back into All Items
function sendBackToAll(id) {
  const it = findItem(id);
  if (!it) return;
  removeEverywhere(id);
  app.all.push(it);
  listBox.append(makeCard(it));
  updateCounts();
  say(`put "${it.name}" back in All Items.`);
}

// update the three little counters
function updateCounts() {
  countAll.textContent   = String(app.all.length);
  countFruit.textContent = String(app.placed.fruit.length);
  countVeg.textContent   = String(app.placed.vegetable.length);
}

// quick status line (and console fallback)
function say(msg) {
  if (statusLine) statusLine.textContent = msg;
  console.log(msg);
}
