(() => {
  "use strict";

  const navigation = document.querySelector(".c-scrollspy");

  if (!navigation) return;

  const links = Array.from(
    navigation.querySelectorAll("a[href]")
  );

  const sections = links.map(link =>
    document.getElementById(
      link.getAttribute("href").slice(1)
    )
  );

  if (sections.some(section => !section)) return;

  let activeIndex = -1;
  let scheduled = false;

  function setActive(index) {
    if (index === activeIndex) return;

    activeIndex = index;

    links.forEach((link, i) => {
      if (i === index) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function update() {
    scheduled = false;

    const viewportHeight = window.innerHeight;
    const readingLine = viewportHeight * 0.35;

    let current = -1;

    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= readingLine) {
        current = index;
      }
    });

    const pageBottom =
      window.scrollY + viewportHeight >=
      document.documentElement.scrollHeight - 4;

    if (pageBottom) {
      current = sections.length - 1;
    }

    setActive(current);
  }

  function scheduleUpdate() {
    if (scheduled) return;

    scheduled = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener("scroll", scheduleUpdate, {
    passive: true
  });

  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  window.addEventListener("hashchange", scheduleUpdate);

  update();
})();
