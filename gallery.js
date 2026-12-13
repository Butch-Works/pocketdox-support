const dialog = document.querySelector(".screenshot-dialog");
if (dialog && typeof dialog.showModal === "function") {
  const title = dialog.querySelector("#screenshot-title");
  const full = dialog.querySelector(".screenshot-full");
  let opener;

  for (const link of document.querySelectorAll("[data-screenshot-title]")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.dataset.screenshotTitle;
      full.alt = link.querySelector("img").alt;
      full.src = link.href;
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }

  dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));
}
