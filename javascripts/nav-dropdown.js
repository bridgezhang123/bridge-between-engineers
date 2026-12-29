(() => {
  // Native popovers escape the scrollable tab strip and handle Escape and outside clicks.
  if (!("showPopover" in HTMLElement.prototype)) return;

  let openTimer;
  document.querySelectorAll(".site-tab-toggle").forEach((button) => {
    const tab = button.closest(".site-tab");
    const menu = button.popoverTargetElement;
    let closeTimer;
    tab.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") return;
      clearTimeout(closeTimer);
      if (menu.matches(":popover-open")) return;
      const switching = document.querySelector(".site-tab-menu:popover-open");
      openTimer = setTimeout(() => menu.showPopover(), switching ? 60 : 120);
    });
    tab.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "mouse") return;
      clearTimeout(openTimer);
      closeTimer = setTimeout(() => {
        if (!menu.matches(":focus-within")) menu.hidePopover();
      }, 220);
    });
    button.addEventListener("click", (event) => {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      // A mouse click following hover should leave the directory open.
      if (event.pointerType === "mouse" && menu.matches(":popover-open")) {
        event.preventDefault();
      }
    });
    menu.addEventListener("beforetoggle", (event) => {
      button.setAttribute("aria-expanded", String(event.newState === "open"));
      if (event.newState !== "open") return;
      const rect = tab.getBoundingClientRect();
      menu.style.top = rect.bottom + "px";
      menu.style.left = rect.left + "px";
      menu.style.maxHeight = Math.max(0, window.innerHeight - rect.bottom - 12) + "px";
    });
    tab.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !tab.contains(event.relatedTarget)) menu.hidePopover();
    });
    // Keep the index link available when scripts or popovers are unavailable.
    tab.querySelector("a.md-tabs__link").remove();
    button.setAttribute("aria-expanded", "false");
    menu.hidden = button.hidden = false;
  });

  function closeMenu() {
    clearTimeout(openTimer);
    document.querySelector(".site-tab-menu:popover-open")?.hidePopover();
  }
  window.addEventListener("resize", closeMenu);
  window.addEventListener("scroll", closeMenu, { passive: true });
  document.querySelector(".md-tabs__list")?.addEventListener("scroll", closeMenu);
})();
