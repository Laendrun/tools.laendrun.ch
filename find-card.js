// Shared by finds.html and admin.html.

// Background and text colour of a card. worker.js only accepts these names.
const COLORS = {
  purple: ["#5b2bd1", "#ffffff"],
  green: ["#a8dc4f", "#172300"],
  red: ["#c42a1c", "#ffffff"],
  sand: ["#f0dfc0", "#2a1f0a"],
  blue: ["#8fd0f5", "#06263a"],
  black: ["#14171a", "#ffffff"],
};

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function findCard(find) {
  const box = make("div", "card find");
  const [color, ink] = COLORS[find.color] ?? COLORS.purple;
  box.style.setProperty("--card", color);
  box.style.setProperty("--card-ink", ink);

  const text = make("div", "text");
  const title = make("h2");
  const link = make("a", "open", find.name);
  link.href = find.url;
  title.append(link);
  text.append(title, make("p", "", find.description));
  if (find.tags.length) {
    const tags = make("div", "tags");
    tags.append(...find.tags.map((tag) => make("span", "", tag)));
    text.append(tags);
  }
  const where = new URL(find.url);
  const foot = make("div", "foot");
  foot.append(make("span", "address", where.host.replace(/^www\./, "") + where.pathname.replace(/\/$/, "")));
  text.append(foot);
  box.append(text);
  return box;
}

// Calls the API, and turns its error messages into errors.
async function call(method, path, data) {
  const answer = await fetch(`api/${path}`, {
    method,
    ...(data && { headers: { "content-type": "application/json" }, body: JSON.stringify(data) }),
  }).catch(() => {
    throw new Error("No connection. Check the internet and try again.");
  });
  const result = await answer.json().catch(() => ({}));
  if (!answer.ok) throw Object.assign(new Error(result.error ?? "Something went wrong."), { status: answer.status });
  return result;
}
