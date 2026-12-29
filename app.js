const list = document.querySelector("#tools");
const others = document.querySelector("#others");
const othersList = document.querySelector("#others-list");
const search = document.querySelector("#search");
const empty = document.querySelector("#empty");

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function card(tool) {
  const link = make("a", "card");
  link.href = tool.url;
  link.style.setProperty("--card", tool.color);
  link.style.setProperty("--card-ink", tool.ink);

  const art = make("div", "art");
  if (tool.art) {
    const img = make("img");
    img.src = tool.art;
    img.alt = "";
    art.append(img);
  } else {
    const letter = make("span", "letter", tool.name[0]);
    letter.ariaHidden = "true";
    art.append(letter);
  }

  const text = make("div", "text");
  text.append(make("h2", "", tool.name), make("p", "", tool.description));
  const where = new URL(tool.url);
  const address = where.host + where.pathname.replace(/\/$/, "");
  const foot = make("div", "foot");
  foot.append(make("span", "address", address));
  const note = [tool.by && `By ${tool.by}`, tool.note].filter(Boolean).join(" · ");
  if (note) foot.append(make("span", "", note));
  text.append(foot);

  link.append(art, text);
  const item = make("li");
  item.append(link);
  return item;
}

const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const items = TOOLS.map((tool) => ({
  node: card(tool),
  mine: !tool.by,
  words: plain(`${tool.name} ${tool.description} ${tool.by ?? ""} ${tool.note ?? ""}`),
}));
list.append(...items.filter((item) => item.mine).map((item) => item.node));
othersList.append(...items.filter((item) => !item.mine).map((item) => item.node));

function showSections() {
  list.hidden = !items.some((item) => item.mine && !item.node.hidden);
  others.hidden = !items.some((item) => !item.mine && !item.node.hidden);
}
showSections();

// Search only helps once the list is longer than a screen.
search.hidden = TOOLS.length < 7;
search.addEventListener("input", () => {
  const terms = plain(search.value).split(/\s+/).filter(Boolean);
  for (const item of items) item.node.hidden = !terms.every((t) => item.words.includes(t));
  showSections();
  empty.hidden = items.some((item) => !item.node.hidden);
});
