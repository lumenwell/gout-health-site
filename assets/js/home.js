(function () {
  var media = window.STILLWELL_MEDIA || {
    PHOTOS: {
      hero: "images/beyond-the-flare/1.png",
      supplement: "images/supplements/circo2.jpg",
      test: "images/supplements/power-foods.png",
      cream: "images/supplements/smoothie-diet.png"
    },
    KEYS: ["veg", "water", "leaf", "cherry", "veg", "leaf"],
    normalizeSrc: function (s) {
      return String(s || "").trim().replace(/^(\.\/|\/)+/, "").replace(/^(\.\.\/)+/, "");
    },
    candidatesFor: function (src) {
      var clean = String(src || "").trim().replace(/^(\.\/|\/)+/, "").replace(/^(\.\.\/)+/, "");
      return clean ? [clean] : [];
    },
    svgFallback: function () { return ""; }
  };

  var fallbackPosts = [
    ["Diet & Nutrition", 6, "12 Low-Purine Foods That May Help Lower Uric Acid", "Discover which fruits, vegetables and whole grains are gentle on your joints, and what to limit during a flare.", "post/12-low-purine-foods.html", "images/1.jpg"],
    ["Natural Remedies", 5, "7 Natural Ways to Calm a Gout Flare at Home", "From water and rest to cool compresses, simple steps that can bring comfort while a flare passes.", "post/7-natural-ways-to-calm-a-gout-flare.html", "images/7-natural-ways/1.png"],
    ["Pain Relief", 7, "Gentle Daily Habits to Ease Arthritis Joint Pain", "Moist warmth, synovial fluid movement, pacing rules, and joint-friendly leverage that keep stiff joints moving.", "post/gentle-daily-habits-for-arthritis-joint-pain.html", "images/arthritis-daily-habits/1.png"],
    ["Natural Remedies", 8, "Morning Circulation & Whole-Food Habits When Joints Feel Stiff", "Why blood flow, overnight dehydration, and the smoothie fructose trap matter—plus how to pair calm habits with smart tools.", "post/morning-circulation-whole-food-habits.html", "images/morning-circulation/1.png"],
    ["Diet & Nutrition", 7, "Hidden Gout Triggers: Why “Healthy” Drinks and Sauces Still Spark Flares", "Even after cutting steak and beer, hidden fructose, concentrated broths, and everyday sauces can push uric acid up—here is how to spot them.", "post/hidden-gout-triggers-drinks-sauces.html", "images/hidden-gout-triggers/1.png"],
    ["Pain Relief", 8, "Beyond the Flare: Healing the Physical and Emotional Toll of Gout & Arthritis", "Sleep, nervous-system calm, recovery routines, and where supportive tools fit alongside medical care.", "post/beyond-the-flare.html", "images/beyond-the-flare/1.png"]
  ];

  var data = (Array.isArray(window.__STILLWELL_POSTS__) && window.__STILLWELL_POSTS__.length)
    ? window.__STILLWELL_POSTS__
    : fallbackPosts;

  var DEFAULT_TOPICS = ["All", "Diet & Nutrition", "Natural Remedies", "Pain Relief"];
  var TOPIC_KEYWORDS = {
    "Diet & Nutrition": ["food", "foods", "purine", "uric", "drink", "drinks", "sauce", "sauces", "diet", "fructose"],
    "Natural Remedies": ["remedy", "remedies", "flare", "circulation", "water", "compress", "natural"],
    "Pain Relief": ["pain", "arthritis", "joint", "joints", "stiff", "beyond the flare", "relief"]
  };

  function decodeEntities(str) {
    var el = document.createElement("textarea");
    el.innerHTML = str == null ? "" : String(str);
    return el.value;
  }

  function renderSlots() {
    var alts = {
      hero: "Featured guide illustration for StillWell",
      supplement: "CircO2 Nitric Oxide Booster",
      test: "The Encyclopedia of Power Foods",
      cream: "The Official Smoothie Diet 21-Day Program"
    };

    var latest = Array.isArray(data) && Array.isArray(data[0]) ? data[0] : null;
    var latestTitle = latest ? decodeEntities(latest[2]).replace(/\s*\|\s*StillWell$/i, "") : "";
    var latestUrl = latest && latest[4] ? latest[4] : "";
    var latestCandidates = (latest && typeof media.candidatesFor === "function")
      ? media.candidatesFor(latest[5], latestUrl)
      : (latest && latest[5] ? [media.normalizeSrc(latest[5], latestUrl)].filter(Boolean) : []);

    var heroLinkEl = document.querySelector("[data-hero-link]");
    if (heroLinkEl && latestUrl) heroLinkEl.setAttribute("href", latestUrl);

    var heroTitleEl = document.querySelector("[data-hero-title]");
    if (heroTitleEl && latestTitle) heroTitleEl.textContent = latestTitle;

    document.querySelectorAll("[data-slot]").forEach(function (slot) {
      var key = slot.getAttribute("data-slot");
      var alt = (key === "hero" && latestTitle) ? latestTitle : (alts[key] || key);

      var queue = [];
      if (key === "hero") {
        queue = latestCandidates.slice();
        var fallbackHero = media.normalizeSrc((media.PHOTOS && media.PHOTOS.hero) || "", "");
        if (fallbackHero && queue.indexOf(fallbackHero) === -1) queue.push(fallbackHero);
      } else {
        var src = media.normalizeSrc((media.PHOTOS && media.PHOTOS[key]) || "", "");
        if (src) queue = [src];
      }

      if (!queue.length) {
        slot.innerHTML = media.svgFallback(key, alt);
        return;
      }

      var img = document.createElement("img");
      var idx = 0;
      img.alt = alt;
      img.decoding = "async";
      img.addEventListener("error", function () {
        idx += 1;
        if (idx < queue.length) {
          img.src = queue[idx];
        } else {
          slot.innerHTML = media.svgFallback(key, alt);
        }
      });
      img.src = queue[0];
      slot.innerHTML = "";
      slot.appendChild(img);
    });
  }

  var activeTopic = "All";
  var searchQuery = "";
  var filtersOpen = false;
  var PER_PAGE = 8;
  var currentPage = 1;
  var filterToggleEl = document.getElementById("filter-toggle");
  var filtersEl = document.getElementById("filters");
  var articlesEl = document.getElementById("articles");
  var emptyEl = document.getElementById("empty");
  var paginationEl = document.getElementById("pagination");

  function renderFilters() {
    if (!filtersEl) return;
    var topics = DEFAULT_TOPICS.slice();
    data.forEach(function (item) {
      if (!Array.isArray(item)) return;
      var cat = decodeEntities(item[0]).trim();
      if (cat && topics.indexOf(cat) === -1) topics.push(cat);
    });

    filtersEl.hidden = !filtersOpen;
    if (filterToggleEl) {
      filterToggleEl.setAttribute("aria-expanded", filtersOpen ? "true" : "false");
    }

    filtersEl.innerHTML = "";
    topics.forEach(function (topic) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = topic;
      btn.setAttribute("aria-pressed", topic === activeTopic ? "true" : "false");
      btn.addEventListener("click", function () {
        activeTopic = topic;
        currentPage = 1;
        renderFilters();
        renderArticles();
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderPagination(totalPages) {
    if (!paginationEl && articlesEl && articlesEl.parentNode) {
      paginationEl = document.createElement("nav");
      paginationEl.id = "pagination";
      paginationEl.className = "pagination";
      paginationEl.setAttribute("aria-label", "Article pages");
      articlesEl.parentNode.insertBefore(paginationEl, emptyEl || articlesEl.nextSibling);
    }
    if (!paginationEl) return;
    if (totalPages <= 1) {
      paginationEl.hidden = true;
      paginationEl.innerHTML = "";
      return;
    }
    paginationEl.hidden = false;
    paginationEl.innerHTML = "";

    function goTo(page) {
      currentPage = page;
      renderArticles();
      var rem = document.getElementById("remedies");
      if (rem) rem.scrollIntoView({ behavior: "smooth" });
    }

    var prev = document.createElement("button");
    prev.type = "button";
    prev.textContent = "Prev";
    prev.disabled = currentPage === 1;
    prev.addEventListener("click", function () { goTo(currentPage - 1); });
    paginationEl.appendChild(prev);

    for (var p = 1; p <= totalPages; p++) {
      (function (pageNum) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = String(pageNum);
        if (pageNum === currentPage) btn.setAttribute("aria-current", "page");
        btn.addEventListener("click", function () { goTo(pageNum); });
        paginationEl.appendChild(btn);
      })(p);
    }

    var next = document.createElement("button");
    next.type = "button";
    next.textContent = "Next";
    next.disabled = currentPage === totalPages;
    next.addEventListener("click", function () { goTo(currentPage + 1); });
    paginationEl.appendChild(next);
  }

  function renderArticles() {
    if (!articlesEl) return;
    var q = searchQuery.trim().toLowerCase();
    var filtered = data.filter(function (item) {
      if (!Array.isArray(item)) return false;
      var cat = decodeEntities(item[0]).trim();
      var title = decodeEntities(item[2]);
      var excerpt = decodeEntities(item[3]);
      var hay = (title + " " + excerpt + " " + cat).toLowerCase();
      var kw = TOPIC_KEYWORDS[activeTopic] || [];
      var okTopic =
        activeTopic === "All" ||
        cat.toLowerCase() === activeTopic.toLowerCase() ||
        kw.some(function (k) { return hay.indexOf(k) !== -1; });
      var okQuery = !q || hay.indexOf(q) !== -1;
      return okTopic && okQuery;
    });

    var totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;
    var start = (currentPage - 1) * PER_PAGE;
    var pageItems = filtered.slice(start, start + PER_PAGE);

    var keys = (Array.isArray(media.KEYS) && media.KEYS.length)
      ? media.KEYS
      : ["veg", "water", "leaf", "cherry"];

    articlesEl.innerHTML = "";
    pageItems.forEach(function (item, idx) {
      var cat = decodeEntities(item[0]).trim();
      var mins = item[1] || 5;
      var title = decodeEntities(item[2]).replace(/\s*\|\s*StillWell$/i, "");
      var url = item[4] || "#";
      var key = keys[idx % keys.length];
      var candidates = typeof media.candidatesFor === "function"
        ? media.candidatesFor(item[5], url)
        : [media.normalizeSrc(item[5], url)].filter(Boolean);

      var article = document.createElement("article");
      article.className = "read-item";

      var a = document.createElement("a");
      a.href = url;

      var thumb = document.createElement("span");
      thumb.className = "read-thumb";
      if (candidates.length) {
        var img = document.createElement("img");
        var i = 0;
        img.alt = title;
        img.decoding = "async";
        if (idx >= 4) img.loading = "lazy";
        img.addEventListener("error", function () {
          i += 1;
          if (i < candidates.length) {
            img.src = candidates[i];
          } else {
            thumb.innerHTML = media.svgFallback(key, title);
          }
        });
        img.src = candidates[0];
        thumb.appendChild(img);
      } else {
        thumb.innerHTML = media.svgFallback(key, title);
      }

      var body = document.createElement("span");
      body.className = "read-body";
      body.innerHTML =
        '<span class="read-meta"><span class="read-cat">' + cat + '</span><span>· ' + mins + ' min read</span></span>' +
        '<span class="read-title">' + title + '</span>';

      a.appendChild(thumb);
      a.appendChild(body);
      article.appendChild(a);
      articlesEl.appendChild(article);
    });

    if (emptyEl) emptyEl.style.display = filtered.length ? "none" : "block";
    renderPagination(totalPages);
  }

  var sform = document.getElementById("sform");
  var qEl = document.getElementById("q");
  var resetEl = document.getElementById("reset");

  if (sform) {
    sform.addEventListener("submit", function (e) {
      e.preventDefault();
      searchQuery = qEl ? qEl.value || "" : "";
      currentPage = 1;
      renderArticles();
      var rem = document.getElementById("remedies");
      if (rem) rem.scrollIntoView({ behavior: "smooth" });
    });
  }
  if (qEl) {
    qEl.addEventListener("input", function (e) {
      searchQuery = e.target.value || "";
      currentPage = 1;
      renderArticles();
    });
  }
  if (resetEl) {
    resetEl.addEventListener("click", function (e) {
      e.preventDefault();
      activeTopic = "All";
      searchQuery = "";
      currentPage = 1;
      if (qEl) qEl.value = "";
      renderFilters();
      renderArticles();
    });
  }

  if (filterToggleEl) {
    filterToggleEl.addEventListener("click", function () {
      filtersOpen = !filtersOpen;
      renderFilters();
    });
  }

  var menuBtn = document.getElementById("menu-btn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var yr = document.getElementById("year");
  if (yr) yr.textContent = String(new Date().getFullYear());

  var navTopicMap = {
    "#diet": "Diet & Nutrition",
    "#pain": "Pain Relief",
    "#remedies": "All"
  };

  document.querySelectorAll('header nav a[href^="#"]').forEach(function (link) {
    var href = link.getAttribute("href");
    if (!Object.prototype.hasOwnProperty.call(navTopicMap, href)) return;
    link.addEventListener("click", function (e) {
      e.preventDefault();
      activeTopic = navTopicMap[href];
      filtersOpen = true;
      searchQuery = "";
      currentPage = 1;
      if (qEl) qEl.value = "";
      renderFilters();
      renderArticles();
      if (nav) nav.classList.remove("open");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      var rem = document.getElementById("remedies");
      if (rem) rem.scrollIntoView({ behavior: "smooth" });
    });
  });

  renderSlots();
  renderFilters();
  renderArticles();
})();
