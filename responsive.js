// Phone and tablet behaviour for the visual models. Added by build-site.py; the originals in ../doughnut are untouched.
(() => {
  const phone = matchMedia("(max-width:699px)"), stacked = matchMedia("(max-width:1050px)"), touch = matchMedia("(hover:none)");
  const svg = document.getElementById("svg"), list = document.getElementById("grid") || document.getElementById("ethics");
  const set = (e, a) => { for (const k in a) e.setAttribute(k, a[k]); };
  const lines = (t, words, size, gap) => { const x = t.getAttribute("x"), y = +t.dataset.y; t.textContent = ""; t.style.fontSize = size + "px"; t.setAttribute("y", y - (words.length-1)*gap/2);
    words.forEach((w, k) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "tspan"); set(s, {x, dy: k ? gap : 0}); s.textContent = w; t.appendChild(s); }); };
  const text = t => t.children.length ? [...t.children].map(s => s.textContent).join(" ") : t.textContent;
  function fit() {
    if (!svg) return;
    const small = phone.matches, tree = !!svg.querySelector(".leaf");
    svg.setAttribute("viewBox", tree ? (small ? "90 0 820 830" : "0 0 1000 830") : "-70 0 840 700");
    if (touch.matches) svg.querySelectorAll(".leaf,.cell").forEach(c => { c.onmouseenter = c.onmouseleave = null; }); // so the first tap counts
    list.querySelectorAll("li[data-k]").forEach(li => { const i = IND.find(x => x.code === li.dataset.k || x.name.en === li.dataset.k); if (i) li.dataset.code = i.code; });
    if (!small) return;
    svg.querySelectorAll(".ltext,.clabel").forEach(t => { // short codes instead of tiny names
      const shape = t.previousElementSibling, i = IND.find(x => x.short[lang] === text(t));
      const [x, y] = tree ? [+shape.getAttribute("cx"), +shape.getAttribute("cy")] : [+t.getAttribute("x"), +t.getAttribute("y") + (t.children.length-1)*6.5];
      if (tree) shape.setAttribute("r", 42);
      set(t, {x}); t.dataset.y = y; lines(t, [i ? i.code : "–"], 28, 0);
    });
    if (tree) {
      svg.querySelectorAll(".hub").forEach(t => { const c = t.previousElementSibling, w = text(t).split(" "); c.setAttribute("r", 52); t.dataset.y = c.getAttribute("cy");
        const size = Math.min(w.length > 2 ? 21 : 27, 84/(Math.max(...w.map(s => s.length))*.56)); lines(t, w, size, size*1.05); });
      svg.querySelectorAll(".cap").forEach(t => t.setAttribute("x", 102));
      const purpose = svg.querySelector('circle[cx="500"][cy="400"]'); purpose.setAttribute("r", 72);
      let t = purpose.nextElementSibling; const p = []; while (t && t.tagName === "text" && !t.classList.contains("cap")) { p.push(t); t = t.nextElementSibling; }
      p.forEach((t, k) => set(t, {"font-size":20, y:400 + (k-(p.length-1)/2)*24}));
      const last = svg.lastElementChild; set(last, {"font-size":22}); set(last.previousElementSibling, {rx:62, ry:20});
    } else {
      svg.querySelectorAll('text[font-size="15"]').forEach((t, k) => set(t, {"font-size":24, y:350 + (k ? 22 : -6)}));
      svg.querySelectorAll(".elabel").forEach(t => { const a = t.getAttribute("text-anchor");
        if (a === "middle") { t.setAttribute("y", 22); return; }
        set(t, {x: a === "start" ? 766 : -66, "text-anchor": a === "start" ? "end" : "start"}); t.dataset.y = +t.getAttribute("y") + 14; lines(t, wrap(text(t)), 26, 27); });
    }
  }
  if (svg) { const draw0 = window.render; window.render = () => { draw0(); fit(); }; }
  const redraw = () => svg ? window.render() : window.draw();
  phone.addEventListener("change", redraw);
  if (!svg) { let w = innerWidth, t; addEventListener("resize", () => { if (innerWidth !== w) { w = innerWidth; clearTimeout(t); t = setTimeout(redraw, 200); } }); }
  // stacked layout: after choosing from the lists, bring the details into view
  list.addEventListener("click", e => { if (stacked.matches && e.target.closest("li[data-k]")) document.getElementById("panel").scrollIntoView({behavior:"smooth", block:"start"}); });
  redraw();
})();
