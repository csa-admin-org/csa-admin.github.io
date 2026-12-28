// Screenshot lightbox on a native <dialog>. Without this script (or without
// showModal support) each screenshot link just opens the image file.
(() => {
  const dialog = document.querySelector("[data-lightbox]");
  const links = [...document.querySelectorAll("[data-lightbox-item]")];
  if (!dialog || !links.length || typeof dialog.showModal !== "function") return;

  const image = dialog.querySelector(".lightbox__image");
  const text = dialog.querySelector(".lightbox__text");
  const counter = dialog.querySelector(".lightbox__counter");
  let index = 0;
  let opener = null;

  const show = (next) => {
    index = (next + links.length) % links.length;
    const link = links[index];
    const thumb = link.querySelector("img");
    image.src = link.href;
    image.alt = thumb.alt;
    const width = thumb.getAttribute("width") || thumb.naturalWidth;
    const height = thumb.getAttribute("height") || thumb.naturalHeight;
    if (width) image.setAttribute("width", width);
    if (height) image.setAttribute("height", height);
    // Clone the caption nodes so links in it (e.g. the registration form) stay links.
    const caption = link.closest("figure")?.querySelector("figcaption");
    text.replaceChildren(...[...(caption?.childNodes ?? [])].map((node) => node.cloneNode(true)));
    counter.textContent = `${index + 1} / ${links.length}`;
  };

  links.forEach((link, i) => {
    link.addEventListener("click", (event) => {
      // Let modified clicks (new tab, download) keep their native behaviour.
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      show(i);
      dialog.showModal();
    });
  });

  // The dialog fills the viewport, so a click that lands on the dialog itself
  // (not the figure or a button) is a click on the dimmed backdrop.
  dialog.addEventListener("click", (event) => {
    const action = event.target.closest("[data-lightbox-action]")?.dataset.lightboxAction;
    if (action === "close" || event.target === dialog) dialog.close();
    else if (action === "prev") show(index - 1);
    else if (action === "next") show(index + 1);
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (event.key === "ArrowLeft") show(index - 1);
    else if (event.key === "ArrowRight") show(index + 1);
    else return;
    event.preventDefault();
  });

  dialog.addEventListener("close", () => {
    opener?.focus();
    opener = null;
  });
})();
