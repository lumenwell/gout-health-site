window.STILLWELL_MEDIA = (function () {
  var PHOTOS = {
    hero: "images/beyond-the-flare/1.png",
    supplement: "images/supplements/circo2.jpg",
    test: "images/supplements/power-foods.png",
    cream: "images/supplements/smoothie-diet.png"
  };

  var SLUG_PHOTOS = {
    "12-low-purine-foods": ["images/12-low-purine-foods/1.png", "images/1.jpg"],
    "7-natural-ways-to-calm-a-gout-flare": ["images/7-natural-ways/1.png", "images/7-natural-ways-to-calm-a-gout-flare/1.png"],
    "beyond-the-flare": ["images/beyond-the-flare/1.png"],
    "gentle-daily-habits-for-arthritis-joint-pain": ["images/arthritis-daily-habits/1.png", "images/gentle-daily-habits-for-arthritis-joint-pain/1.png"],
    "hidden-gout-triggers-drinks-sauces": ["images/hidden-gout-triggers/1.png"],
    "morning-circulation-whole-food-habits": ["images/morning-circulation/1.png"]
  };

  var KEYS = ["veg", "water", "leaf", "cherry", "veg", "leaf"];

  var BG = {
    cherry: ["#fde1e3", "#fff4e0"],
    veg: ["#d9efd8", "#f3fbe9"],
    water: ["#dff2f0", "#fffbe0"],
    leaf: ["#e3f1e5", "#fff6d6"],
    hero: ["#dcefdc", "#fff6d6"],
    supplement: ["#f3f7e8", "#e0efe4"],
    test: ["#e6f0f4", "#eef7ef"],
    cream: ["#fdf3dc", "#e3f2e6"]
  };

  var S = {
    cherry: '<path d="M165 40C150 70 130 100 118 128M165 40C175 75 190 100 198 125" stroke="#3f7d4f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M165 40q38-26 66-6q-30 26-66 6z" fill="#3f8f5b"/><circle cx="118" cy="146" r="30" fill="#b3202f"/><circle cx="200" cy="144" r="30" fill="#c2283a"/><circle cx="108" cy="136" r="7" fill="#fff" opacity=".45"/><circle cx="190" cy="134" r="7" fill="#fff" opacity=".45"/>',
    veg: '<path d="M52 168L118 98L138 118Z" fill="#f08a24"/><path d="M118 98q-8-26 6-34M118 98q4-28 26-30" stroke="#3f7d4f" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="156" y="112" width="18" height="46" rx="6" fill="#8fc58f"/><circle cx="165" cy="92" r="22" fill="#3f8f5b"/><circle cx="142" cy="106" r="17" fill="#4aa06a"/><circle cx="188" cy="106" r="17" fill="#4aa06a"/><circle cx="238" cy="130" r="32" fill="#d94b3d"/><path d="M226 100q12 10 24 0q-6 14-12 14q-6 0-12-14z" fill="#3f8f5b"/>',
    water: '<path d="M108 52h104l-10 112q-1 10-11 10h-62q-10 0-11-10z" fill="#fff" fill-opacity=".7" stroke="#8cc7bc" stroke-width="4"/><path d="M112 82h96l-6 80q-1 8-10 8h-64q-9 0-10-8z" fill="#bfe6df" fill-opacity=".8"/><circle cx="206" cy="58" r="28" fill="#f6d44d" stroke="#e7b81c" stroke-width="4"/><path d="M206 30v56M178 58h56M186 38l40 40M226 38l-40 40" stroke="#fff3a8" stroke-width="3"/><ellipse cx="138" cy="66" rx="16" ry="8" fill="#4aa06a" transform="rotate(-25 138 66)"/><ellipse cx="156" cy="58" rx="14" ry="7" fill="#3f8f5b" transform="rotate(20 156 58)"/>',
    leaf: '<path d="M70 160C60 90 110 40 190 36c4 80-40 128-120 124z" fill="#4aa06a"/><path d="M70 160C100 110 140 78 180 50" stroke="#e9f5ea" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M190 170c-6-50 20-90 70-104c10 52-14 92-70 104z" fill="#7cc496"/>',
    hero: '<path d="M62 118h196q-8 62-98 62t-98-62z" fill="#c58b52"/><rect x="56" y="110" width="208" height="14" rx="7" fill="#d9a066"/><circle cx="112" cy="98" r="24" fill="#e8553d"/><circle cx="160" cy="84" r="28" fill="#f6c445"/><circle cx="210" cy="100" r="22" fill="#6bb36f"/><circle cx="136" cy="102" r="18" fill="#b3202f"/><path d="M160 56q22-24 46-14q-16 22-46 14z" fill="#3f8f5b"/><path d="M96 74q-18-18-4-34q16 16 4 34z" fill="#4aa06a"/>',
    supplement: '<rect x="124" y="70" width="72" height="104" rx="14" fill="#1e5a3c"/><rect x="130" y="46" width="60" height="28" rx="7" fill="#f2c94c"/><rect x="136" y="96" width="48" height="50" rx="6" fill="#fff6d6"/>',
    test: '<rect x="96" y="44" width="128" height="148" rx="12" fill="#ffffff" stroke="#1e5a3c" stroke-width="4"/><rect x="114" y="70" width="70" height="10" rx="5" fill="#1e5a3c"/><rect x="114" y="96" width="92" height="8" rx="4" fill="#8fb89f"/><rect x="114" y="116" width="84" height="8" rx="4" fill="#8fb89f"/><circle cx="196" cy="158" r="22" fill="#f2c94c"/>',
    cream: '<rect x="108" y="64" width="104" height="122" rx="18" fill="#4aa06a"/><circle cx="160" cy="122" r="30" fill="#fff6d6"/><circle cx="150" cy="116" r="8" fill="#f2c94c"/><circle cx="172" cy="128" r="6" fill="#d94b3d"/>'
  };

  function normalizeSrc(src, url) {
    var clean = String(src || "").trim().replace(/^(\.\/|\/)+/, "").replace(/^(\.\.\/)+/, "");
    if (clean) return clean;
    if (url && url.indexOf("12-low-purine-foods") !== -1) return "images/1.jpg";
    return "";
  }

  function candidatesFor(src, url) {
    var list = [];
    var primary = normalizeSrc(src, "");
    if (primary) list.push(primary);
    var match = String(url || "").match(/post\/([^/.]+)\.html/i);
    var slug = match ? match[1] : "";
    if (slug && SLUG_PHOTOS[slug]) {
      SLUG_PHOTOS[slug].forEach(function (p) {
        var cp = normalizeSrc(p, "");
        if (cp && list.indexOf(cp) === -1) list.push(cp);
      });
    }
    return list;
  }

  function svgFallback(key, alt) {
    var k = S[key] ? key : "hero";
    var c = BG[k] || ["#dcefdc", "#fff6d6"];
    var safeAlt = String(alt || k).replace(/"/g, "&quot;");
    return '<svg viewBox="0 0 320 200" role="img" aria-label="' + safeAlt + '"><defs><linearGradient id="g-' + k + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + c[0] + '"/><stop offset="100%" stop-color="' + c[1] + '"/></linearGradient></defs><rect width="320" height="200" fill="url(#g-' + k + ')"/>' + S[k] + "</svg>";
  }

  return {
    PHOTOS: PHOTOS,
    KEYS: KEYS,
    normalizeSrc: normalizeSrc,
    candidatesFor: candidatesFor,
    svgFallback: svgFallback
  };
})();
