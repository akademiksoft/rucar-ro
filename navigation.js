(() => {
  const nav = document.querySelector(".main-nav");
  if (!nav) return;
  const links = [...nav.querySelectorAll("a")];
  const path = location.pathname.split("/").pop() || "index.html";
  const pageGroups = {
    "ghid.html":"ghid.html", "obiective.html":"ghid.html", "monografie.html":"ghid.html", "personalitati.html":"ghid.html", "producatori.html":"ghid.html",
    "comunitate.html":"comunitate.html", "contribuie.html":"comunitate.html", "arhiva.html":"arhiva.html", "calendar.html":"calendar.html", "cazare-masa.html":"cazare-masa.html",
    "despre.html":"index.html", "surse.html":"index.html", "confidentialitate.html":"index.html"
  };
  const setActive = link => {
    links.forEach(a => { a.classList.remove("is-current"); a.removeAttribute("aria-current"); });
    if (link) { link.classList.add("is-current"); link.setAttribute("aria-current","page"); }
  };
  if (path !== "index.html") {
    const target = pageGroups[path] || path;
    setActive(links.find(a => { const u=new URL(a.href,location.href); return u.pathname.split("/").pop()===target && !u.hash; }));
    return;
  }
  const sectionLinks=links.filter(a=>{const u=new URL(a.href,location.href);return u.pathname.split("/").pop()==="index.html"&&u.hash;});
  const activateHash=()=>{const id=location.hash||"#despre";const link=sectionLinks.find(a=>new URL(a.href,location.href).hash===id);if(link)setActive(link);};
  activateHash();
  const sections=sectionLinks.map(a=>document.querySelector(new URL(a.href,location.href).hash)).filter(Boolean);
  if("IntersectionObserver" in window&&sections.length){
    const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(!visible)return;const link=sectionLinks.find(a=>new URL(a.href,location.href).hash==="#"+visible.target.id);if(link)setActive(link);},{rootMargin:"-25% 0px -60% 0px",threshold:[0,.15,.35,.6]});
    sections.forEach(section=>observer.observe(section));
  }
  window.addEventListener("hashchange",activateHash);
})();