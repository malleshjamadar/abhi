const offerButtons = document.querySelectorAll(".offer-pill");
const dialog = document.querySelector(".offer-dialog");
const dialogCopy = document.querySelector(".dialog-copy");
const revealButton = document.querySelector(".reveal-price");
const priceDrawer = document.querySelector(".price-drawer");
const holdButton = document.querySelector(".hold-button");
const holdResult = document.querySelector(".hold-result");
const floatingCheckout = document.querySelector(".floating-checkout");

offerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!dialog || !dialogCopy) {
      return;
    }

    dialogCopy.textContent = `${button.dataset.offer} This prototype exposes the rule immediately to show why hidden conditions damage trust.`;
    dialog.showModal();
  });
});

revealButton?.addEventListener("click", () => {
  priceDrawer?.toggleAttribute("hidden");
});

let holdTimer;

holdButton?.addEventListener("pointerdown", () => {
  holdTimer = window.setTimeout(() => {
    holdResult?.removeAttribute("hidden");
  }, 700);
});

["pointerup", "pointerleave", "pointercancel"].forEach((eventName) => {
  holdButton?.addEventListener(eventName, () => {
    window.clearTimeout(holdTimer);
  });
});

window.addEventListener("scroll", () => {
  if (!floatingCheckout) {
    return;
  }

  const shouldShift = window.scrollY > 60;
  floatingCheckout.classList.toggle("shifted", shouldShift);
});
