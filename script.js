(() => {
  const C = CONFIG, R = C.copy, P = C.prices;
  const $ = s => document.querySelector(s);
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const li = a => a.map(x => `<li>${x}</li>`).join("");

  /* ---- Copy bindings ---- */
  document.querySelectorAll("[data-t]").forEach(e => {
    e.textContent = e.dataset.t.split(".").reduce((o, k) => o[k], R);
  });
  $("#heroH").innerHTML = R.hero.h.map(l => `<span>${l}</span>`).join("");
  const ig = $("#ig"), mail = $("#mail");
  ig.href = R.footer.instagram; ig.textContent = R.footer.instagramLabel;
  mail.href = "mailto:" + R.footer.email; mail.textContent = R.footer.email;
  const sh = $("#shop");
  sh.href = C.links.store; sh.textContent = R.store.label;
  $("#copy").textContent = `© ${new Date().getFullYear()} QUWA'A. All rights reserved.`;

  /* ---- Photo ---- */
  const img = $("#photo img");
  img.alt = C.photoAlt;
  img.src = C.photo;

  /* ---- Sections ---- */
  $("#grow").innerHTML = `<div class="wrap"><h2>${R.grow.h}</h2><p class="lead">${R.grow.p}</p>
    <div class="cols">${R.grow.items.map(i => `<div><h3>${i.t}</h3><p class="muted">${i.d}</p></div>`).join("")}</div></div>`;

  $("#consistency").innerHTML = `<div class="wrap"><h2>${R.consistency.h}</h2>
    <div class="long">${R.consistency.p.map(p => `<p>${p}</p>`).join("")}</div></div>`;

  $("#routines").innerHTML = `<div class="wrap"><h2>${R.routines.h}</h2><p class="lead">${R.routines.p}</p>
    <div class="grid3">${R.routines.items.map(r => `<article class="card">
      <span class="tag">${r.days}</span><h3>${r.name}</h3><p class="muted">${r.desc}</p>
      <ul>${li(r.bullets)}</ul>
      <div class="sched">${r.sched.map(([d, s]) => `<div class="${s === "REST" ? "muted" : ""}"><span>${d}</span><span>${s}</span></div>`).join("")}</div>
    </article>`).join("")}</div></div>`;

  $("#guides").innerHTML = `<div class="wrap"><h2>${R.guides.h}</h2><p class="lead">${R.guides.p}</p>
    <div class="grid3">${R.guides.items.map(g => `<article class="card">
      <span class="tag">${R.guides.offer}</span><h3>${g.title}</h3><p class="muted">${g.desc}</p>
      <div class="pricing">${P.original ? `<s class="muted">${P.original}</s>` : ""}<div class="price">${P.current}</div></div>
      <p class="free">${R.guides.tracker}</p>
      <a class="btn" href="${C.links[g.key]}" target="_blank" rel="noopener">${g.btn}</a>
    </article>`).join("")}</div></div>`;

  const S = R.store;
  $("#store").innerHTML = `<div class="wrap"><div class="shop">
    <div><span class="tag">${S.tag}</span><h2>${S.h}</h2><p class="lead">${S.p}</p></div>
    <div class="shop-r"><a class="btn" href="${C.links.store}" target="_blank" rel="noopener">${S.btn} <span aria-hidden="true">&#8599;</span></a>
</div>
  </div></div>`;

  $("#final").innerHTML = `<div class="wrap"><h2>${R.final.h}</h2><p class="lead">${R.final.p}</p>
    <a class="btn ghost" href="${R.final.link}" target="_blank" rel="noopener">${R.final.btn}</a></div>`;

  /* ---- Theme toggle (persists in localStorage) ---- */
  const btn = $("#themeBtn");
  const label = () => btn.setAttribute("aria-label", `Switch to ${root.dataset.theme === "dark" ? "cream" : "dark"} theme`);
  label();
  btn.addEventListener("click", () => {
    root.classList.add("theming");
    root.dataset.theme = root.dataset.theme === "dark" ? "cream" : "dark";
    try { localStorage.setItem("quwaa-theme", root.dataset.theme); } catch (e) {}
    label();
    setTimeout(() => root.classList.remove("theming"), 500);
  });

  /* ---- Intro (plays once per visit, not on every navigation) ---- */
  const intro = $("#intro");
  let seen = false;
  try { seen = sessionStorage.getItem("quwaa-intro"); } catch (e) {}
  if (seen) {
    intro.remove();
  } else {
    document.body.classList.add("lock");
    requestAnimationFrame(() => intro.classList.add("in"));
    setTimeout(() => { intro.classList.add("out"); document.body.classList.remove("lock"); }, reduced ? 300 : 950);
    setTimeout(() => intro.remove(), reduced ? 600 : 1500);
    try { sessionStorage.setItem("quwaa-intro", "1"); } catch (e) {}
  }

  /* ---- Fade-in on scroll ---- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".sec .wrap > *").forEach(e => { e.classList.add("rv"); io.observe(e); });
})();
