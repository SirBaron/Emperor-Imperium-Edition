// Emperor: Imperium Edition — Docs Hub interactivity
(function () {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function copyText(text, btn, labelIdle) {
    const done = () => {
      btn.textContent = "Copied";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = labelIdle;
        btn.classList.remove("copied");
      }, 1300);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    done();
  }

  // Add copy buttons to pre code blocks
  document.querySelectorAll(".code-wrap").forEach((wrap) => {
    const pre = wrap.querySelector("pre");
    if (!pre || wrap.querySelector(".copy-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", () => copyText(pre.innerText.trim(), btn, "Copy"));
    wrap.appendChild(btn);
  });

  // Inline key copy buttons on reference page
  document.querySelectorAll(".key-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-copy") || "";
      copyText(val, btn, "copy");
    });
  });

  // Search & category filter on reference.html
  const searchInput = document.getElementById("ref-search");
  const countEl = document.getElementById("ref-count");
  const chips = Array.from(document.querySelectorAll(".chip[data-cat]"));
  const rows = Array.from(document.querySelectorAll("tr[data-cat]"));
  if (searchInput && rows.length > 0) {
    let activeCat = "all";
    const applyFilter = () => {
      const q = (searchInput.value || "").trim().toLowerCase();
      let shown = 0;
      rows.forEach((tr) => {
        const cat = tr.getAttribute("data-cat") || "";
        const txt = tr.innerText.toLowerCase();
        const catOk = activeCat === "all" || cat === activeCat;
        const qOk = !q || txt.includes(q);
        const vis = catOk && qOk;
        tr.style.display = vis ? "" : "none";
        if (vis) shown++;
      });
      if (countEl) countEl.textContent = `${shown} of ${rows.length} entries shown`;
      document.querySelectorAll(".ref-section").forEach((sec) => {
        const anyVis = Array.from(sec.querySelectorAll("tr[data-cat]")).some((r) => r.style.display !== "none");
        sec.style.display = anyVis ? "" : "none";
      });
    };
    chips.forEach((ch) => {
      ch.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        ch.classList.add("active");
        activeCat = ch.getAttribute("data-cat") || "all";
        applyFilter();
      });
    });
    searchInput.addEventListener("input", applyFilter);
    applyFilter();
  }
})();
