const page = document.querySelector("#story");

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function link(className, text, href) {
  const node = make("a", className, text);
  node.href = href;
  return node;
}

// A paragraph, with [words](address) turned into links.
function paragraph(text) {
  const node = make("p");
  for (const part of text.split(/(\[[^\]]+\]\([^)]+\))/)) {
    const found = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    node.append(found ? link("", found[1], found[2]) : part);
  }
  return node;
}

function colored(node, tool) {
  node.style.setProperty("--card", tool.color);
  node.style.setProperty("--card-ink", tool.ink);
  return node;
}

function picture(tool) {
  const img = make("img");
  img.src = tool.art;
  img.alt = "";
  return img;
}

function shot({ file, width, height, caption }) {
  const figure = make("figure", width > height ? "wide" : "");
  const img = make("img");
  img.src = `stories/${file}`;
  img.width = width;
  img.height = height;
  img.alt = caption;
  // The caption already says it, so screen readers don't need to hear it twice.
  const text = make("figcaption", "", caption);
  text.ariaHidden = "true";
  figure.append(img, text);
  return figure;
}

function show(tool, story) {
  document.title = `The story behind ${tool.name} · Laendrun Tools`;

  const head = colored(make("div", "story-head"), tool);
  const words = make("div");
  words.append(make("h1", "", tool.name), make("p", "", story.intro), link("go", `Open ${tool.name}`, tool.url));
  head.append(words);
  if (tool.art) head.append(picture(tool));

  const text = make("div", "story-text");
  for (const { title, text: paragraphs } of story.sections) {
    text.append(make("h2", "", title), ...paragraphs.map(paragraph));
  }
  const shots = make("div", "shots");
  shots.append(...story.shots.map(shot));
  page.append(head, text, shots);
}

function more(tools) {
  const section = make("section", "more");
  const list = make("ul");
  for (const tool of tools) {
    const item = make("li");
    const card = colored(link("mini", "", `story.html?tool=${tool.story}`), tool);
    if (tool.art) card.append(picture(tool));
    card.append(make("span", "", tool.name));
    item.append(card);
    list.append(item);
  }
  section.append(make("h2", "", "More stories"), list);
  page.append(section);
}

const key = new URLSearchParams(location.search).get("tool");
const told = TOOLS.filter((tool) => tool.story && Object.hasOwn(STORIES, tool.story));
const current = told.find((tool) => tool.story === key);

if (current) show(current, STORIES[key]);
else page.append(make("h1", "", "The stories behind my tools"));
more(told.filter((tool) => tool !== current));
