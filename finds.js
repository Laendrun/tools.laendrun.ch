const list = document.querySelector("#finds");
const message = document.querySelector("#message");

call("GET", "finds").then(({ finds }) => {
  list.append(...finds.map((find) => {
    const item = make("li");
    item.append(findCard(find));
    return item;
  }));
  message.textContent = finds.length ? "" : "Nothing here yet.";
}, () => {
  message.textContent = "The list can't be loaded right now. Try again in a moment.";
});
