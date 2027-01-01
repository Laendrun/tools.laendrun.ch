const login = document.querySelector("#login");
const logout = document.querySelector("#logout");
const editor = document.querySelector("#editor");
const form = document.querySelector("#form");
const formTitle = document.querySelector("#form-title");
const cancel = document.querySelector("#cancel");
const preview = document.querySelector("#preview div");
const entries = document.querySelector("#entries");
const done = document.querySelector("#done");

let editing = null; // the find in the form, or null for a new one

function show(signedIn) {
  login.hidden = signedIn;
  editor.hidden = logout.hidden = !signedIn;
}

// Runs something that calls the API, with its button switched off, and shows what goes wrong.
async function attempt(button, error, action) {
  button.disabled = true;
  error.textContent = "";
  try {
    await action();
  } catch (err) {
    if (err.status === 401 && login.hidden) {
      show(false); // the session ended; the form keeps what was typed
      error = login.querySelector(".error");
    }
    error.textContent = err.message;
  } finally {
    button.disabled = false;
  }
}

// ---------- The form ----------

for (const [name, [color]] of Object.entries(COLORS)) {
  const label = make("label");
  const input = make("input");
  input.type = "radio";
  input.name = "color";
  input.value = name;
  input.ariaLabel = name;
  input.style.setProperty("--card", color);
  label.append(input);
  document.querySelector("#colors").append(label);
}

const typed = () => {
  const { url, name, description, tags, color } = form.elements;
  return {
    url: url.value.trim(),
    name: name.value.trim(),
    description: description.value.trim(),
    tags: tags.value.split(",").map((tag) => tag.trim().toLowerCase()).filter(Boolean),
    color: color.value,
  };
};

function drawPreview() {
  const find = typed();
  const address = /^https?:\/\//i.test(find.url) ? find.url : `https://${find.url}`;
  const card = findCard({
    ...find,
    name: find.name || "Name",
    description: find.description || "Why it's interesting",
    url: URL.canParse(address) ? address : "https://example.com",
  });
  const link = card.querySelector("a");
  link.removeAttribute("href"); // only a picture of the card
  preview.replaceChildren(card);
}

function fill(find) {
  editing = find;
  const { url, name, description, tags, color } = form.elements;
  url.value = find?.url ?? "";
  name.value = find?.name ?? "";
  description.value = find?.description ?? "";
  tags.value = find?.tags.join(", ") ?? "";
  // A new find gets the next colour, so that neighbours differ.
  color.value = find?.color ?? Object.keys(COLORS)[entries.children.length % Object.keys(COLORS).length];
  formTitle.textContent = find ? `Edit ${find.name}` : "Add a find";
  form.querySelector(".main").textContent = find ? "Save" : "Publish";
  form.querySelector(".error").textContent = "";
  cancel.hidden = !find;
  drawPreview();
}

form.addEventListener("input", drawPreview);
cancel.addEventListener("click", () => fill(null));
form.addEventListener("submit", (event) => {
  event.preventDefault();
  attempt(event.submitter ?? form.querySelector(".main"), form.querySelector(".error"), async () => {
    const { find } = await call(editing ? "PUT" : "POST", editing ? `finds/${editing.id}` : "finds", typed());
    await load();
    fill(null);
    done.textContent = `${find.name} is on the page.`;
    document.querySelector("#published").scrollIntoView();
  });
});

// ---------- The list ----------

function entry(find) {
  const item = make("li");
  const edit = make("button", "", "Edit");
  edit.type = "button";
  edit.ariaLabel = `Edit ${find.name}`;
  edit.addEventListener("click", () => {
    done.textContent = "";
    fill(find);
    formTitle.scrollIntoView();
    formTitle.focus({ preventScroll: true });
  });

  const remove = make("button", "", "Delete");
  remove.type = "button";
  remove.ariaLabel = `Delete ${find.name}`;
  let sure = false;
  const reset = () => {
    sure = false;
    remove.textContent = "Delete";
    remove.ariaLabel = `Delete ${find.name}`;
  };
  remove.addEventListener("blur", reset);
  remove.addEventListener("click", () => {
    if (!sure) {
      sure = true;
      remove.textContent = remove.ariaLabel = "Really delete?";
      return;
    }
    attempt(remove, done, async () => {
      await call("DELETE", `finds/${find.id}`);
      if (editing?.id === find.id) fill(null);
      await load();
      done.textContent = `${find.name} is deleted.`;
    });
  });

  const buttons = make("div", "buttons");
  buttons.append(edit, remove);
  item.append(findCard(find), buttons);
  return item;
}

async function load() {
  const { finds } = await call("GET", "finds");
  entries.replaceChildren(...finds.map(entry));
}

// ---------- Signing in and out ----------

// What was typed before a session ended is kept.
async function open() {
  show(true);
  await load();
  if (!editing && !typed().url && !typed().name && !typed().description) fill(null);
}

login.addEventListener("submit", (event) => {
  event.preventDefault();
  attempt(login.querySelector("button"), login.querySelector(".error"), async () => {
    const { password } = login.elements;
    await call("POST", "login", { password: password.value });
    password.value = "";
    await open().catch((err) => { done.textContent = err.message; });
  });
});
logout.addEventListener("click", () => attempt(logout, done, async () => {
  await call("POST", "logout");
  location.reload();
}));

drawPreview();
call("GET", "session").then(({ signedIn }) => {
  if (!signedIn) return show(false);
  return open();
}).catch((err) => {
  if (editor.hidden) show(false);
  (editor.hidden ? login.querySelector(".error") : done).textContent = err.message;
});
