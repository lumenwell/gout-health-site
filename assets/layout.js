(() => {
  const isPost = location.pathname.includes("/post/");
  const root = isPost ? "../" : "./";

  const hd = document.getElementById("site-header");
  if (hd) {
    hd.innerHTML = `
      <div class="read-progress" id="read-progress"></div>
      <div class="hl-hd-in">
        <a class="hl-logo" href="${root}index.html">StillWell <span class="hl-tag">Calm habits &amp; relief</span></a>
        <nav class="hl-nav" aria-label="Primary">
          <a href="${root}index.html">All Articles</a>
          <a href="${root}index.html#diet">Diet &amp; Nutrition</a>
          <a href="${root}index.html#remedies">Natural Remedies</a>
          <a href="${root}index.html#pain">Pain Relief</a>
          <a href="${root}index.html#sup1">Guides &amp; Support</a>
        </nav>
      </div>`;
  }

  const ft = document.getElementById("site-footer");
  if (ft) {
    ft.innerHTML = `
      <div class="hl-ft-in">
        <div><strong>StillWell</strong> — Calm habits, circulation notes, and evidence-informed joint comfort.</div>
        <div>Educational reference only; not medical advice. Affiliate links may earn a commission at no extra cost.</div>
      </div>`;
  }

  const bar = document.getElementById("read-progress");
  const art = document.querySelector(".hl-art");
  if (bar && art) {
    const update = () => {
      const top = art.offsetTop;
      const h = Math.max(1, art.offsetHeight - window.innerHeight * 0.6);
      const pct = Math.min(100, Math.max(0, ((window.scrollY - top) / h) * 100));
      bar.style.width = pct + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }
})();
