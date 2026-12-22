(function () {
  var media = window.STILLWELL_MEDIA || {
    PHOTOS: {
      hero: "images/beyond-the-flare/1.png",
      supplement: "images/supplements/circo2.jpg",
      test: "images/supplements/power-foods.png",
      cream: "images/supplements/smoothie-diet.png"
    },
    KEYS: ["veg", "water", "leaf", "cherry", "veg", "leaf"],
    normalizeSrc: function (s) { return String(s || "").trim().replace(/^(\.\/|\/)+/, "").replace(/^(\.\.\/)+/, ""); },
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

  function decodeEntities(str) {
    var el = document.createElement("textarea");
    el.innerHTML = str || "";
    return el.value;
  }

  function renderSlots() {
    var alts = {
      hero: "Featured guide illustration for StillWell",
      supplement: "CircO2 Nitric Oxide Booster",
      test: "The Encyclopedia of Power Foods",
      cream: "The Official Smoothie Diet 21-Day Program"
    };
    document.querySelectorAll("[data-slot]").forEach(function (slot) {
      var key = slot.getAttribute("data-slot");
      var src = media.normalizeSrc(media.PHOTOS[key], "");
      var alt = alts[key] || key;
      if (!src) {
        slot.innerHTML = media.svgFallback(key, alt);
        return;
      }
      var img = document.createElement("img");
      img.src = src;
      img.alt = alt;
      img.decoding = "async";
      img.addEventListener("error", function () {
        slot.innerHTML = media.svgFallback(key, alt);
      }, { once: true });
      slot.innerHTML = "";
      slot.appendChild(img);
    });
  }

  var activeTopic = "All";
  var searchQuery = "";
  var filtersEl = document.getElementById("filters");
  var articlesEl = document.getElementById("articles");
  var emptyEl = document.getElementById("empty");

  function renderFilters() {
    var topics = ["All"];
    data.forEach(function (item) {
      var cat = decodeEntities(item[0]);
      if (cat && topics.indexOf(cat) === -1) topics.push(cat);
    });
    filtersEl.innerHTML = "";
    topics.forEach(function (topic) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = topic;
      btn.setAttribute("aria-pressed", topic === activeTopic ? "true" : "false");
      btn.addEventListener("click", function () {
        activeTopic = topic;
        renderFilters();
        renderArticles();
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderArticles() {
    var q = searchQuery.trim().toLowerCase();
    var filtered = data.filter(function (item) {
      var cat = decodeEntities(item[0]);
      var title = decodeEntities(item[2]);
      var excerpt = decodeEntities(item[3]);
      var okTopic = activeTopic === "All" || cat === activeTopic;
      var okQuery = !q || (title + " " + excerpt + " " + cat).toLowerCase().indexOf(q) !== -1;
      return okTopic && okQuery;
    });

    articlesEl.innerHTML = "";
    filtered.forEach(function (item, idx) {
      var cat = decodeEntities(item[0]);
      var mins = item[1] || 5;
      var title = decodeEntities(item[2]).replace(/\s*\|\s*StillWell$/i, "");
      var url = item[4] || "#";
      var key = media.KEYS[idx % media.KEYS.length];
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

    emptyEl.style.display = filtered.length ? "none" : "block";
  }

  document.getElementById("sform").addEventListener("submit", function (e) {
    e.preventDefault();
    searchQuery = document.getElementById("q").value || "";
    renderArticles();
    document.getElementById("remedies").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("q").addEventListener("input", function (e) {
    searchQuery = e.target.value || "";
    renderArticles();
  });
  document.getElementById("reset").addEventListener("click", function (e) {
    e.preventDefault();
    activeTopic = "All";
    searchQuery = "";
    document.getElementById("q").value = "";
    renderFilters();
    renderArticles();
  });

  var menuBtn = document.getElementById("menu-btn");
  var nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  var yr = document.getElementById("year");
  if (yr) yr.textContent = String(new Date().getFullYear());

  renderSlots();
  renderFilters();
  renderArticles();
})();
