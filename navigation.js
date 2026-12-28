(() => {
  const nav = document.querySelector(".main-nav");
  if (!nav) return;
  const path = location.pathname.split("/").pop() || "index.html";
  const links = [...nav.querySelectorAll("a")];
  const setActive = link => {
    links.forEach(a => { a.classList.remove("is-current"); a.removeAttribute("aria-current"); });
    nav.querySelectorAll(".nav-group").forEach(g => g.classList.remove("has-current"));
    if (link) {
      link.classList.add("is-current");
      link.setAttribute("aria-current","page");
      link.closest(".nav-group")?.classList.add("has-current");
    }
  };
  const pathOf = a => new URL(a.href, location.href).pathname.split("/").pop();
  const hashOf = a => new URL(a.href, location.href).hash;
  const pageGroups = {
    "ghid.html":"ghid.html", "obiective.html":"obiective.html",
    "comunitate.html":"comunitate.html", "calendar.html":"calendar.html",
    "arhiva.html":"arhiva.html", "producatori.html":"producatori.html",
    "personalitati.html":"personalitati.html", "monografie.html":"monografie.html",
    "contribuie.html":"comunitate.html", "despre.html":"index.html",
    "surse.html":"index.html", "confidentialitate.html":"index.html"
  };

  if (path === "cazare-masa.html") {
    const target = location.hash || "#cazare";
    setActive(links.find(a => pathOf(a) === "cazare-masa.html" && hashOf(a) === target)
      || links.find(a => pathOf(a) === "cazare-masa.html" && hashOf(a) === "#cazare"));
  } else if (path !== "index.html") {
    const target = pageGroups[path] || path;
    setActive(links.find(a => pathOf(a) === target && !hashOf(a)));
  } else {
    const updateSection = () => {
      const hash = location.hash || "#acasa";
      const link = links.find(a => hashOf(a) === hash);
      if (link) setActive(link);
      else if (hash === "#acasa") setActive(nav.querySelector(".nav-home"));
    };
    updateSection();
    const sectionLinks = links.filter(a => pathOf(a)==="index.html" || pathOf(a)==="");
    const sections = sectionLinks.map(a => hashOf(a) ? document.querySelector(hashOf(a)) : null).filter(Boolean);
    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(entries => {
        const current = entries.filter(e => e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
        if (!current) return;
        const link = links.find(a => hashOf(a) === "#" + current.target.id);
        if (link) setActive(link);
      }, {rootMargin:"-20% 0px -65% 0px",threshold:[0,.2,.4,.6]});
      sections.forEach(section => observer.observe(section));
    }
    window.addEventListener("hashchange", updateSection);
  }

  nav.querySelectorAll(".nav-group-trigger").forEach(button => {
    button.addEventListener("click", () => {
      const group = button.closest(".nav-group");
      const open = group.classList.toggle("open-group");
      button.setAttribute("aria-expanded", String(open));
      nav.querySelectorAll(".nav-group").forEach(other => {
        if (other !== group) {
          other.classList.remove("open-group");
          other.querySelector(".nav-group-trigger")?.setAttribute("aria-expanded","false");
        }
      });
    });
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target)) nav.querySelectorAll(".nav-group").forEach(g => {
      g.classList.remove("open-group");
      g.querySelector(".nav-group-trigger")?.setAttribute("aria-expanded","false");
    });
  });
})();