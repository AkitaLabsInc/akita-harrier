const screenshotDialog = document.getElementById("screenshot-dialog");

if (screenshotDialog && typeof screenshotDialog.showModal === "function") {
  const dialogImage = screenshotDialog.querySelector("img");
  const dialogTitle = document.getElementById("screenshot-title");

  for (const link of document.querySelectorAll("[data-screenshot]")) {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
          event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      dialogImage.src = link.href;
      dialogImage.alt = link.querySelector("img").alt;
      dialogTitle.textContent = link.closest("figure").querySelector("figcaption strong").textContent;
      screenshotDialog.showModal();
    });
  }
}
