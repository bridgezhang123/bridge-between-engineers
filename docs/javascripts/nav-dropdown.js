(() => {
  // Native popovers escape the scrollable tab strip and handle Escape and outside clicks.
  if (!("showPopover" in HTMLElement.prototype)) return;

  document.querySelectorAll(".site-tab-toggle").forEach((button) => {
    const tab = button.closest(".site-tab");
    const menu = button.popoverTargetElement;
    menu.addEventListener("beforetoggle", (event) => {
      if (event.newState !== "open") return;
      const rect = tab.getBoundingClientRect();
      menu.style.top = rect.bottom + "px";
      menu.style.left = rect.left + "px";
      menu.style.maxHeight = Math.max(0, window.innerHeight - rect.bottom - 12) + "px";
    });
    tab.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !tab.contains(event.relatedTarget)) menu.hidePopover();
    });
    menu.hidden = button.hidden = false;
  });

  function closeMenu() {
    document.querySelector(".site-tab-menu:popover-open")?.hidePopover();
  }
  window.addEventListener("resize", closeMenu);
  window.addEventListener("scroll", closeMenu, { passive: true });
  document.querySelector(".md-tabs__list")?.addEventListener("scroll", closeMenu);
})();
