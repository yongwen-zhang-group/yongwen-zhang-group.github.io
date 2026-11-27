const yearNav = document.querySelector(".year-nav");
const yearLinks = Array.from(yearNav.querySelectorAll("a"));

if (yearLinks.length) {
  function showYear() {
    const current = yearLinks.find(link => link.hash === window.location.hash) || yearLinks[0];
    for (const link of yearLinks) {
      const selected = link === current;
      document.getElementById(link.hash.slice(1)).hidden = !selected;
      if (selected) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  yearNav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Keep the year selector in view when switching lists.
    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(null, "", link.hash);
    }
    showYear();
  });

  window.addEventListener("hashchange", showYear);
  showYear();
}
