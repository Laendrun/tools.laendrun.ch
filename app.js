const list = document.querySelector("#tools");
const others = document.querySelector("#others");
const othersList = document.querySelector("#others-list");
const search = document.querySelector("#search");
const filters = document.querySelector("#filters");
const empty = document.querySelector("#empty");

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function card(tool) {
  const box = make("div", "card");
  box.style.setProperty("--card", tool.color);
  box.style.setProperty("--card-ink", tool.ink);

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
  // The link in the title stretches over the whole card (see style.css).
  const title = make("h2");
  const link = make("a", "open", tool.name);
  link.href = tool.url;
  title.append(link);
  text.append(title, make("p", "", tool.description));
  if (tool.tags?.length) {
    const tags = make("div", "tags");
    tags.append(...tool.tags.map((tag) => make("span", "", tag)));
    text.append(tags);
  }
  const where = new URL(tool.url);
  const address = where.host + where.pathname.replace(/\/$/, "");
  const foot = make("div", "foot");
  foot.append(make("span", "address", address));
  const note = [tool.by && `By ${tool.by}`, tool.note].filter(Boolean).join(" · ");
  if (note) foot.append(make("span", "", note));
  text.append(foot);
  if (tool.story) {
    const story = make("a", "story-link", "The story");
    story.href = `story.html?tool=${tool.story}`;
    story.ariaLabel = `The story behind ${tool.name}`;
    text.append(story);
  }

  box.append(art, text);
  const item = make("li");
  item.append(box);
  return item;
}

const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const items = TOOLS.map((tool) => ({
  node: card(tool),
  mine: !tool.by,
  tags: tool.tags ?? [],
  words: plain([tool.name, tool.description, tool.by, tool.note, tool.keywords, ...(tool.tags ?? [])].join(" ")),
}));
list.append(...items.filter((item) => item.mine).map((item) => item.node));
othersList.append(...items.filter((item) => !item.mine).map((item) => item.node));

function showSections() {
  list.hidden = !items.some((item) => item.mine && !item.node.hidden);
  others.hidden = !items.some((item) => !item.mine && !item.node.hidden);
}

// Search and filters only help once the list is longer than a screen.
search.hidden = filters.hidden = TOOLS.length < 7;

let chosen = null;
function update() {
  const terms = plain(search.value).split(/\s+/).filter(Boolean);
  for (const item of items) {
    const tagged = !chosen || item.tags.includes(chosen);
    item.node.hidden = !(tagged && terms.every((t) => item.words.includes(t)));
  }
  for (const button of filters.children) button.ariaPressed = String(button.tag === chosen);
  showSections();
  empty.hidden = items.some((item) => !item.node.hidden);
}

function filterButton(label, tag) {
  const button = make("button", "", label);
  button.type = "button";
  button.tag = tag;
  button.addEventListener("click", () => {
    chosen = chosen === tag ? null : tag;
    update();
  });
  return button;
}

// A tag that only one tool has would just repeat that card, so it gets no button.
const shared = [...new Set(items.flatMap((item) => item.tags))]
  .filter((tag) => items.filter((item) => item.tags.includes(tag)).length > 1);
filters.append(filterButton("all", null), ...shared.map((tag) => filterButton(tag, tag)));

search.addEventListener("input", update);
update();
