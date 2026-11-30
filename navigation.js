// Find the native button and the list it controls.
const button = document.querySelector(".menu-button");
const list = document.querySelector("#primary-nav");

// Enhance only when both required elements exist.
if (button && list) {
  // Match the breakpoint used in styles.css.
  const wideLayout = window.matchMedia("(min-width: 57rem)");

  // Keep the accessible state and CSS visibility state synchronized.
  function setMenu(open) {
    button.setAttribute("aria-expanded", String(open));
    list.dataset.open = String(open);
  }

  // Native buttons provide click activation for pointer, Enter, and Space.
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
  });

  // Escape closes an open narrow menu and returns focus to its button.
  button.closest("nav").addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      !wideLayout.matches &&
      button.getAttribute("aria-expanded") === "true"
    ) {
      event.preventDefault();
      setMenu(false);
      button.focus();
    }
  });

  // Update the disclosure when the viewport crosses the breakpoint.
  wideLayout.addEventListener("change", () => {
    const buttonHadFocus = document.activeElement === button;
    const linkHadFocus = list.contains(document.activeElement);

    // Wide links stay visible. Keep a focused link visible when narrowing.
    setMenu(wideLayout.matches || linkHadFocus);
    button.hidden = wideLayout.matches;

    // Move focus to the first link if the focused button becomes hidden.
    if (wideLayout.matches && buttonHadFocus) {
      list.querySelector("a").focus();
    }
  });

  // Start closed on narrow screens and visible on wide screens.
  setMenu(wideLayout.matches);
  button.hidden = wideLayout.matches;

  // Enable CSS hiding only after the enhancement is initialized.
  // Without JavaScript, the original list remains visible.
  document.documentElement.classList.add("js");
}