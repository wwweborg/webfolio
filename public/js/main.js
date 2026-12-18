(() => {
  // <stdin>
  var initializeCustomCursor = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer || reduceMotion || !document.body || document.body.dataset.customCursor !== "true") {
      return;
    }
    const cursor = document.createElement("div");
    cursor.className = "site-cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.append(cursor);
    document.body.classList.add("custom-cursor-active");
    let x = -100;
    let y = -100;
    let currentX = x;
    let currentY = y;
    const render = () => {
      currentX += (x - currentX) * 0.22;
      currentY += (y - currentY) * 0.22;
      cursor.style.transform = `translate3d(${currentX - cursor.offsetWidth / 2}px, ${currentY - cursor.offsetHeight / 2}px, 0)`;
      requestAnimationFrame(render);
    };
    window.addEventListener("pointermove", (event) => {
      x = event.clientX;
      y = event.clientY;
    });
    document.documentElement.addEventListener("pointerleave", () => {
      cursor.style.opacity = "0";
    });
    document.documentElement.addEventListener("pointerenter", () => {
      cursor.style.opacity = "1";
    });
    document.addEventListener("pointerover", (event) => {
      if (event.target instanceof Element && event.target.closest('a, button, [role="button"], input, textarea, select')) {
        cursor.classList.add("is-hovering");
      }
    });
    document.addEventListener("pointerout", (event) => {
      if (event.target instanceof Element && event.target.closest('a, button, [role="button"], input, textarea, select')) {
        cursor.classList.remove("is-hovering");
      }
    });
    render();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeCustomCursor, { once: true });
  } else {
    initializeCustomCursor();
  }
})();
//# sourceMappingURL=main.js.map
