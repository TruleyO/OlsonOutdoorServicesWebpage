
/* =========================================================
   OLSON OUTDOOR SERVICES LLC
   AUTOMATIC RECURRING HOLIDAY SYSTEM

   Shared JavaScript — holidays.js
   VERSION 2.1 — SITEWIDE CHRISTMAS

   All 11 approved holidays retained.
   Minnesota time zone.
   Automatic annual scheduling.
   Enhanced Christmas artwork.
   Moderate snowfall across all four pages.
   Shared animation accessibility preferences.
========================================================= */

(function () {

  "use strict";

  const TIME_ZONE = "America/Chicago";
  const DAY = 86400000;

  /* =====================================================
     APPROVED HOLIDAY GREETINGS
  ===================================================== */

  const holidays = {

    "new-year": {
      kicker: "Celebrating a New Year",
      title: "Happy New Year!",
      message: "Wishing you a wonderful year ahead.",
      symbols: ["star", "sparkle", "confetti", "star"],
      particle: "sparkle",
      effect: "sparkle"
    },

    "valentines": {
      kicker: "Spreading a Little Kindness",
      title: "Happy Valentine's Day!",
      message: "Wishing our neighbors a day filled with happiness.",
      symbols: ["heart", "heart", "heart", "sparkle"],
      particle: "heart",
      effect: "drift"
    },

    "st-patricks": {
      kicker: "A Little Luck and a Lot of Green",
      title: "Happy St. Patrick's Day!",
      message: "Wishing you good luck and greener days ahead.",
      symbols: ["shamrock", "shamrock", "star", "shamrock"],
      particle: "shamrock",
      effect: "drift"
    },

    "easter": {
      kicker: "A Season of New Beginnings",
      title: "Happy Easter!",
      message: "Wishing you and your family a beautiful Easter and a wonderful spring season.",
      symbols: ["egg", "flower", "branch", "egg"],
      particle: "petal",
      effect: "drift"
    },

    "memorial": {
      kicker: "In Honor and Remembrance",
      title: "Remember & Honor",
      message: "Remembering those who made the ultimate sacrifice in service to our country.",
      symbols: ["flag", "star", "ribbon", "flag"],
      particle: "star",
      effect: "wave"
    },

    "independence": {
      kicker: "Celebrating Our Freedom",
      title: "Happy Fourth of July!",
      message: "Wishing you and your family a safe, joyful Independence Day.",
      symbols: ["flag", "firework", "star", "firework"],
      particle: "firework",
      effect: "fireworks"
    },

    "labor": {
      kicker: "Celebrating American Workers",
      title: "Happy Labor Day!",
      message: "Celebrating the hardworking people who keep our communities going.",
      symbols: ["flag", "star", "ribbon", "flag"],
      particle: "star",
      effect: "sparkle"
    },

    "halloween": {
      kicker: "It's Spooky Season",
      title: "Happy Halloween!",
      message: "Wishing you and your family a safe, fun-filled spooky season.",
      symbols: ["jack", "bat", "web", "moon", "leaf", "jack"],
      particle: "leaf",
      effect: "drift"
    },

    "thanksgiving": {
      kicker: "A Season of Gratitude",
      title: "Happy Thanksgiving!",
      message: "We are grateful for our customers, neighbors and the communities we serve. Wishing you and your family a wonderful Thanksgiving.",
      symbols: ["pumpkin", "leaf", "wheat", "acorn", "pumpkin"],
      particle: "leaf",
      effect: "drift"
    },

    "veterans": {
      kicker: "Honoring All Who Served",
      title: "Thank You, Veterans",
      message: "With gratitude and respect for your service, courage and dedication.",
      symbols: ["flag", "star", "ribbon", "flag"],
      particle: "star",
      effect: "wave"
    },

    "christmas": {
      kicker: "The Most Wonderful Time of Year",
      title: "Merry Christmas!",
      message: "May your home be filled with warmth, your heart with joy, and your holiday with peace.",
      symbols: [
        "tree", "ornament", "branch", "wreath",
        "star", "tree", "lights"
      ],
      particle: "snow",
      effect: "drift"
    }

  };

  /* =====================================================
     MINNESOTA DATE
  ===================================================== */

  function getMinnesotaDate() {

    const now = new Date();

    try {

      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: TIME_ZONE,
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }).formatToParts(now);

      function part(type) {
        return Number(
          parts.find(function (item) {
            return item.type === type;
          }).value
        );
      }

      return {
        year: part("year"),
        month: part("month"),
        day: part("day")
      };

    } catch (error) {

      return {
        year: now.getFullYear(),
        month: now.getMonth() + 1,
        day: now.getDate()
      };

    }

  }

  /* =====================================================
     DATE CALCULATION UTILITIES
  ===================================================== */

  function dateValue(year, month, day) {
    return Date.UTC(year, month - 1, day);
  }

  function isWithin(today, start, end) {
    return today >= start && today <= end;
  }

  function nthWeekday(year, month, weekday, occurrence) {

    const first = new Date(
      dateValue(year, month, 1)
    ).getUTCDay();

    const offset = (weekday - first + 7) % 7;

    return dateValue(
      year,
      month,
      1 + offset + (occurrence - 1) * 7
    );

  }

  function lastWeekday(year, month, weekday) {

    const last = new Date(Date.UTC(year, month, 0));

    const offset =
      (last.getUTCDay() - weekday + 7) % 7;

    return last.getTime() - offset * DAY;

  }

  /* =====================================================
     AUTOMATIC EASTER CALCULATION
     Gregorian Easter Sunday
  ===================================================== */

  function getEaster(year) {

    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);

    const month =
      Math.floor((h + l - 7 * m + 114) / 31);

    const day =
      ((h + l - 7 * m + 114) % 31) + 1;

    return dateValue(year, month, day);

  }

  /* =====================================================
     AUTOMATIC HOLIDAY SCHEDULE
     All date ranges are inclusive.
  ===================================================== */

  function getActiveHoliday() {

    const current = getMinnesotaDate();

    const year = current.year;
    const month = current.month;
    const day = current.day;

    const today = dateValue(year, month, day);

    const easter = getEaster(year);
    const memorial = lastWeekday(year, 5, 1);
    const labor = nthWeekday(year, 9, 1, 1);
    const thanksgiving = nthWeekday(year, 11, 4, 4);

    /* CHRISTMAS: DECEMBER 1–25 */

    if (month === 12 && day <= 25) {
      return "christmas";
    }

    /* NEW YEAR'S: DECEMBER 26–JANUARY 7 */

    if (
      (month === 12 && day >= 26) ||
      (month === 1 && day <= 7)
    ) {
      return "new-year";
    }

    /* VALENTINE'S DAY: FEBRUARY 7–14 */

    if (month === 2 && day >= 7 && day <= 14) {
      return "valentines";
    }

    /* ST. PATRICK'S DAY: MARCH 10–17 */

    if (month === 3 && day >= 10 && day <= 17) {
      return "st-patricks";
    }

    /* EASTER: 14 DAYS BEFORE THROUGH EASTER */

    if (isWithin(today, easter - 14 * DAY, easter)) {
      return "easter";
    }

    /* MEMORIAL DAY */

    if (isWithin(today, memorial - 7 * DAY, memorial)) {
      return "memorial";
    }

    /* INDEPENDENCE DAY: JUNE 27–JULY 4 */

    if (
      (month === 6 && day >= 27) ||
      (month === 7 && day <= 4)
    ) {
      return "independence";
    }

    /* LABOR DAY */

    if (isWithin(today, labor - 7 * DAY, labor)) {
      return "labor";
    }

    /* HALLOWEEN: OCTOBER 1–31 */

    if (month === 10) {
      return "halloween";
    }

    /* VETERANS DAY: NOVEMBER 5–11
       Takes priority over Thanksgiving. */

    if (month === 11 && day >= 5 && day <= 11) {
      return "veterans";
    }

    /* THANKSGIVING */

    if (
      isWithin(
        today,
        dateValue(year, 11, 1),
        thanksgiving
      )
    ) {
      return "thanksgiving";
    }

    return null;

  }

  /* =====================================================
     BUILT-IN AMERICAN FLAG GRAPHIC
  ===================================================== */

  function americanFlag() {

    let stripes = "";

    for (let row = 0; row < 13; row += 2) {

      stripes +=
        '<rect x="2" y="' + (9 + row * 2.3) +
        '" width="44" height="2.3" fill="#B63E48"/>';

    }

    let stars = "";

    for (let row = 0; row < 9; row++) {

      const count = row % 2 === 0 ? 6 : 5;

      for (let col = 0; col < count; col++) {

        const x = 4 + col * 2.55 +
          (count === 5 ? 1.275 : 0);

        const y = 10.5 + row * 1.65;

        stars +=
          '<circle cx="' + x +
          '" cy="' + y +
          '" r=".48" fill="#FFFFFF"/>';

      }

    }

    return (
      '<rect x="2" y="9" width="44" height="29.9" fill="#F7F3E9"/>' +
      stripes +
      '<rect x="2" y="9" width="17.8" height="16.1" fill="#24466F"/>' +
      stars
    );

  }

  /* =====================================================
     ORIGINAL HOLIDAY GRAPHICS
  ===================================================== */

  const graphics = {

    star:
      '<path fill="#E8C475" d="M24 2 30 17 46 18 34 29 38 45 24 36 10 45 14 29 2 18 18 17Z"/>',

    sparkle:
      '<path fill="#E8C475" d="M24 1 Q25 22 47 24 Q25 26 24 47 Q22 26 1 24 Q22 22 24 1Z"/>',

    confetti:
      '<path d="M8 6 15 11 M31 4 35 12 M5 29 13 24 M32 32 40 39 M22 19 25 25" stroke="#E8C475" stroke-width="4" stroke-linecap="round"/>',

    heart:
      '<path fill="#BA687E" d="M24 42 C18 36 3 27 3 15 C3 3 17 1 24 12 C31 1 45 3 45 15 C45 27 30 36 24 42Z"/>',

    shamrock:
      '<g fill="#8CBD83"><circle cx="24" cy="13" r="11"/><circle cx="12" cy="26" r="11"/><circle cx="36" cy="26" r="11"/></g><path d="M24 27 Q27 38 16 46" stroke="#8CBD83" stroke-width="4" fill="none"/>',

    egg:
      '<path fill="#B6A1D0" d="M24 3 C12 3 5 23 5 31 C5 49 43 49 43 31 C43 23 36 3 24 3Z"/><path d="M8 23 16 18 24 24 32 18 40 23 M8 33 Q24 25 40 33" fill="none" stroke="#F7F3E9" stroke-width="3"/>',

    flower:
      '<g fill="#DFA9BD"><ellipse cx="24" cy="12" rx="7" ry="11"/><ellipse cx="36" cy="23" rx="11" ry="7"/><ellipse cx="24" cy="36" rx="7" ry="11"/><ellipse cx="12" cy="23" rx="11" ry="7"/></g><circle cx="24" cy="24" r="6" fill="#D8B465"/>',

    petal:
      '<path fill="#DFA9BD" d="M24 3 C3 6 2 32 24 44 C46 32 45 6 24 3Z"/>',

    branch:
      '<path d="M6 43 Q20 21 43 5" stroke="#65855E" stroke-width="3" fill="none"/><g fill="#72926D"><ellipse cx="13" cy="30" rx="5" ry="10" transform="rotate(-40 13 30)"/><ellipse cx="23" cy="30" rx="5" ry="10" transform="rotate(50 23 30)"/><ellipse cx="27" cy="15" rx="5" ry="10" transform="rotate(-40 27 15)"/><ellipse cx="36" cy="15" rx="5" ry="10" transform="rotate(50 36 15)"/></g>',

    flag: americanFlag(),

    ribbon:
      '<path d="M3 11 Q24 2 45 11 V21 Q24 12 3 21Z" fill="#A63D45"/><path d="M3 21 Q24 12 45 21 V29 Q24 20 3 29Z" fill="#F7F3E9"/><path d="M3 29 Q24 20 45 29 V39 Q24 30 3 39Z" fill="#426B9C"/>',

    firework:
      '<g stroke="#E8C475" stroke-width="2" stroke-linecap="round"><path d="M24 4V17 M24 31V44 M4 24H17 M31 24H44 M10 10 19 19 M29 29 38 38 M38 10 29 19 M19 29 10 38"/></g><circle cx="24" cy="24" r="3" fill="#D96A6A"/>',

    leaf:
      '<path fill="#C58B43" d="M24 2 30 14 39 10 36 23 46 28 33 33 35 40 25 37 14 43 14 34 3 29 12 22 9 12 19 15Z"/><path d="M24 8 24 47" stroke="#805333" stroke-width="2"/>',

    pumpkin:
      '<path d="M24 12 Q22 5 30 3" stroke="#72865E" stroke-width="5" fill="none"/><ellipse cx="24" cy="29" rx="23" ry="17" fill="#B96B35"/><ellipse cx="24" cy="29" rx="16" ry="17" fill="#D38B42"/><ellipse cx="24" cy="29" rx="8" ry="17" fill="#E1A057"/>',

    jack:
      '<path d="M24 12 Q22 5 30 3" stroke="#72865E" stroke-width="5" fill="none"/><ellipse cx="24" cy="29" rx="23" ry="17" fill="#BD6227"/><ellipse cx="24" cy="29" rx="16" ry="17" fill="#DF8437"/><ellipse cx="24" cy="29" rx="8" ry="17" fill="#E89A45"/><path d="M9 26 16 17 22 26Z M27 26 33 17 40 26Z M11 32 Q24 46 37 32 L29 35 24 32 19 35Z" fill="#6D361B"/>',

    bat:
      '<path fill="#8591A5" d="M2 11 Q14 8 20 22 L20 13 24 18 28 13 28 22 Q34 8 46 11 Q39 19 40 32 Q34 26 30 36 Q24 31 18 36 Q14 26 8 32 Q9 19 2 11Z"/>',

    web:
      '<g stroke="#B6BEC9" stroke-width="1.2" fill="none"><path d="M2 2 46 46 M2 2 46 2 M2 2 2 46 M2 2 46 19 M2 2 19 46"/><path d="M2 15 Q8 10 15 15 Q10 8 15 2 M2 27 Q12 21 27 27 Q21 12 27 2 M2 40 Q19 32 40 40 Q32 19 40 2"/></g>',

    moon:
      '<circle cx="24" cy="24" r="21" fill="#EED9AC"/><circle cx="15" cy="16" r="4" fill="#DCC69C" opacity=".6"/><circle cx="31" cy="29" r="5" fill="#DCC69C" opacity=".6"/>',

    wheat:
      '<path d="M24 46V5" stroke="#AD7A35" stroke-width="2"/><g fill="#C69A4E"><ellipse cx="18" cy="12" rx="4" ry="7" transform="rotate(-35 18 12)"/><ellipse cx="30" cy="17" rx="4" ry="7" transform="rotate(35 30 17)"/><ellipse cx="18" cy="24" rx="4" ry="7" transform="rotate(-35 18 24)"/><ellipse cx="30" cy="29" rx="4" ry="7" transform="rotate(35 30 29)"/></g>',

    acorn:
      '<path d="M10 20 Q5 35 24 46 Q43 35 38 20Z" fill="#C49255"/><path d="M6 22 Q4 7 24 7 Q44 7 42 22Z" fill="#805333"/><path d="M24 8 28 2" stroke="#805333" stroke-width="4"/>',

    tree:
      '<rect x="21" y="37" width="6" height="10" fill="#89674D"/><path d="M24 3 10 20H17L5 33H14L1 43H47L34 33H43L31 20H38Z" fill="#527B5A"/><g fill="#E8C475"><circle cx="24" cy="15" r="2"/><circle cx="16" cy="29" r="2.5"/><circle cx="31" cy="35" r="2.5"/></g><g fill="#C95B53"><circle cx="30" cy="23" r="2.5"/><circle cx="11" cy="38" r="2.5"/></g>',

    ornament:
      '<rect x="20" y="5" width="8" height="7" rx="2" fill="#E8C475"/><circle cx="24" cy="28" r="17" fill="#B94E49"/><path d="M9 24 Q24 32 39 24 M10 31 Q24 39 38 31" stroke="#E8C475" stroke-width="2" fill="none"/>',

    wreath:
      '<circle cx="24" cy="24" r="16" fill="none" stroke="#527B5A" stroke-width="10"/><g fill="#C95B53"><circle cx="12" cy="13" r="3"/><circle cx="35" cy="14" r="3"/><circle cx="38" cy="30" r="3"/><circle cx="9" cy="30" r="3"/></g><path d="M24 35 10 30 12 44 24 39 36 44 38 30Z" fill="#C95B53"/>',

    lights:
      '<path d="M2 8 Q24 36 46 8" stroke="#527B5A" stroke-width="2" fill="none"/><circle cx="9" cy="17" r="4" fill="#E8C475"/><circle cx="19" cy="24" r="4" fill="#C95B53"/><circle cx="29" cy="24" r="4" fill="#E8C475"/><circle cx="39" cy="17" r="4" fill="#C95B53"/>',

    snow:
      '<g stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M24 3V45 M6 13 42 35 M6 35 42 13 M18 9 24 15 30 9 M18 39 24 33 30 39 M7 20 15 18 13 10 M35 38 33 30 41 28 M7 28 15 30 13 38 M35 10 33 18 41 20"/></g>'

  };

  function graphic(name) {

    return (
      '<svg viewBox="0 0 48 48" ' +
      'xmlns="http://www.w3.org/2000/svg" ' +
      'aria-hidden="true" focusable="false">' +
      (graphics[name] || graphics.star) +
      '</svg>'
    );

  }

  /* =====================================================
     ORIGINAL STATIC HOLIDAY DECORATIONS
  ===================================================== */

  function createDecorations(config, accentOnly) {

    const layer = document.createElement("div");

    layer.className = "oos-holiday-static";
    layer.setAttribute("aria-hidden", "true");

    const positions = [
      [4, 30, 62, -12],
      [10, 76, 37, 12],
      [96, 30, 62, 12],
      [90, 76, 37, -12],
      [3, 83, 40, -8],
      [97, 83, 40, 8],
      [10, 18, 26, 15],
      [90, 18, 26, -15]
    ];

    const count = accentOnly ? 12 : positions.length;

    for (let i = 0; i < count; i++) {

      const icon = document.createElement("span");
      const symbol = config.symbols[i % config.symbols.length];
      const position = positions[i % positions.length];

      icon.className = "oos-holiday-symbol";
      icon.dataset.symbol = symbol;

      icon.style.setProperty(
        "--symbol-x",
        accentOnly
          ? ((i + 1) / (count + 1) * 100) + "%"
          : position[0] + "%"
      );

      icon.style.setProperty("--symbol-y", position[1] + "%");
      icon.style.setProperty("--symbol-size", position[2] + "px");
      icon.style.setProperty("--symbol-rotation", position[3] + "deg");

      icon.innerHTML = graphic(symbol);

      layer.appendChild(icon);

    }

    return layer;

  }

  /* =====================================================
     ORIGINAL HOLIDAY PARTICLE ANIMATIONS
  ===================================================== */

  function createParticles(config) {

    const layer = document.createElement("div");

    layer.className = "oos-holiday-particles";
    layer.setAttribute("aria-hidden", "true");

    if (config.effect === "wave") {
      return layer;
    }

    const count = 16;

    for (let i = 0; i < count; i++) {

      const particle = document.createElement("span");

      particle.className = "oos-holiday-particle";

      const x = i % 2 === 0
        ? 2 + Math.random() * 10
        : 88 + Math.random() * 10;

      particle.style.setProperty("--particle-x", x + "%");

      particle.style.setProperty(
        "--particle-y",
        (8 + Math.random() * 76) + "%"
      );

      particle.style.setProperty(
        "--particle-size",
        (8 + Math.random() * 16) + "px"
      );

      particle.style.setProperty(
        "--particle-duration",
        (7 + Math.random() * 7) + "s"
      );

      particle.style.setProperty(
        "--particle-delay",
        (-Math.random() * 12) + "s"
      );

      particle.style.setProperty(
        "--particle-drift",
        (-35 + Math.random() * 70) + "px"
      );

      particle.innerHTML = graphic(config.particle);

      layer.appendChild(particle);

    }

    return layer;

  }

  /* =====================================================
     ENHANCED CHRISTMAS SYSTEM

     Approved design:
     Balanced, elegant and festive.
     Naturally draped evergreen garland.
     Warm white and gold Christmas lights.
     Occasional red and green lights.
     Red and gold hanging ornaments.
     Natural evergreen tree groupings on homepage.
     Moderate snowfall across all four pages.
  ===================================================== */

  /* CREATE REPEATABLE NATURAL ARTWORK */

  function seededRandom(seed) {

    let state = seed >>> 0;

    return function () {

      state = (
        Math.imul(1664525, state) +
        1013904223
      ) >>> 0;

      return state / 4294967296;

    };

  }

  function rounded(value) {
    return Number(value.toFixed(2));
  }

  /* =====================================================
     CHRISTMAS LIGHTS

     Most remain illuminated.
     Selected lights twinkle independently.
  ===================================================== */

  function christmasLight(x, y, size, index, random) {

    const colors = [
      "#FFF4D0",
      "#FFE5A2",
      "#F3C56B",
      "#FFF0BF",
      "#D95D59",
      "#FFF4D0",
      "#FFE5A2",
      "#8ED3A4",
      "#FFF0BF"
    ];

    const color = colors[index % colors.length];

    const twinkle =
      index % 4 === 0 ||
      index % 9 === 0;

    const className = twinkle
      ? "oos-christmas-bulb oos-christmas-twinkle"
      : "oos-christmas-bulb";

    const duration = rounded(3.8 + random() * 4);
    const delay = rounded(-random() * 7);

    return `
      <g
        class="${className}"
        style="--light-duration:${duration}s;
               --light-delay:${delay}s">

        <circle
          cx="${rounded(x)}"
          cy="${rounded(y)}"
          r="${rounded(size * 3.8)}"
          fill="${color}"
          opacity=".08"/>

        <circle
          cx="${rounded(x)}"
          cy="${rounded(y)}"
          r="${rounded(size * 2.3)}"
          fill="${color}"
          opacity=".16"/>

        <circle
          cx="${rounded(x)}"
          cy="${rounded(y)}"
          r="${rounded(size * 1.35)}"
          fill="${color}"
          opacity=".4"/>

        <circle
          cx="${rounded(x)}"
          cy="${rounded(y)}"
          r="${rounded(size)}"
          fill="${color}"/>

        <circle
          cx="${rounded(x - size * .2)}"
          cy="${rounded(y - size * .2)}"
          r="${rounded(size * .35)}"
          fill="#FFFFFF"
          opacity=".85"/>

      </g>
    `;

  }

  /* =====================================================
     DETAILED EVERGREEN SPRIGS
  ===================================================== */

  function evergreenSprig(length, random) {

    let artwork = "";

    const greens = [
      "#173D2C",
      "#254C35",
      "#315C40",
      "#3D6C48",
      "#517D51",
      "#70966B",
      "#284D38"
    ];

    artwork += `
      <path
        d="M0 0 Q${length * .48} -3 ${length} 2"
        stroke="#594F36"
        stroke-width="1.8"
        fill="none"
        stroke-linecap="round"/>
    `;

    for (let i = 0; i < 15; i++) {

      const t = (i + 1) / 16;
      const x = length * t;

      const needle =
        (5 + random() * 10) *
        (1 - t * .5);

      const sweep = 5 + random() * 8;

      const colorA =
        greens[Math.floor(random() * greens.length)];

      const colorB =
        greens[Math.floor(random() * greens.length)];

      artwork += `
        <path
          d="M${rounded(x)} 0
             Q${rounded(x + sweep * .4)}
              ${rounded(-needle * .6)}
              ${rounded(x + sweep)}
              ${rounded(-needle)}"
          stroke="${colorA}"
          stroke-width="${rounded(1 + random() * .65)}"
          stroke-linecap="round"
          fill="none"/>

        <path
          d="M${rounded(x)} 1
             Q${rounded(x + sweep * .3)}
              ${rounded(needle * .6)}
              ${rounded(x + sweep * .85)}
              ${rounded(needle)}"
          stroke="${colorB}"
          stroke-width="${rounded(1 + random() * .65)}"
          stroke-linecap="round"
          fill="none"/>
      `;

    }

    return artwork;

  }

  /* =====================================================
     RED AND GOLD CHRISTMAS ORNAMENTS
  ===================================================== */

  function christmasOrnament(
    x,
    y,
    size,
    color,
    gradientId,
    hangerTop
  ) {

    const highlight =
      color === "red" ? "#FFD1B5" : "#FFF5CE";

    return `
      <g>

        <path
          d="M${x} ${hangerTop}
             V${y - size - 5}"
          stroke="#DCC58A"
          stroke-width=".8"
          fill="none"
          opacity=".85"/>

        <rect
          x="${x - size * .28}"
          y="${y - size - 5}"
          width="${size * .56}"
          height="5"
          rx="1.2"
          fill="#D8BC79"/>

        <circle
          cx="${x}"
          cy="${y}"
          r="${size}"
          fill="url(#${gradientId})"
          stroke="#D1B77A"
          stroke-width=".45"/>

        <ellipse
          cx="${x - size * .34}"
          cy="${y - size * .37}"
          rx="${size * .17}"
          ry="${size * .34}"
          fill="${highlight}"
          opacity=".5"
          transform="rotate(28 ${x} ${y})"/>

        <path
          d="M${x - size * .77} ${y + size * .18}
             Q${x} ${y + size * .57}
              ${x + size * .77} ${y + size * .18}"
          stroke="#F3D398"
          stroke-width=".7"
          fill="none"
          opacity=".65"/>

      </g>
    `;

  }

  /* =====================================================
     FULL-WIDTH DRAPED EVERGREEN GARLAND

     Used on all four website pages.
  ===================================================== */

  function createChristmasGarland() {

    const container = document.createElement("div");

    container.className = "oos-christmas-garland";

    container.setAttribute("aria-hidden", "true");

    const random = seededRandom(120626);
    const width = 1200;

    function garlandY(x) {

      return (
        6 +
        Math.pow(
          Math.sin((x / width) * Math.PI * 3),
          2
        ) * 25
      );

    }

    let svg = `
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false">

        <defs>

          <radialGradient
            id="oosGarlandRed"
            cx="32%" cy="25%" r="80%">

            <stop offset="0%" stop-color="#E68A78"/>
            <stop offset="40%" stop-color="#B74542"/>
            <stop offset="100%" stop-color="#69252C"/>

          </radialGradient>

          <radialGradient
            id="oosGarlandGold"
            cx="30%" cy="25%" r="85%">

            <stop offset="0%" stop-color="#FFF0BA"/>
            <stop offset="45%" stop-color="#D3AA58"/>
            <stop offset="100%" stop-color="#8D682F"/>

          </radialGradient>

        </defs>
    `;

    /* DARK EVERGREEN FOUNDATION */

    let foundation = "M0 " + garlandY(0);

    for (let x = 0; x <= width; x += 6) {

      foundation +=
        " L" + x + " " + rounded(garlandY(x));

    }

    svg += `
      <path
        d="${foundation}"
        stroke="#193B2B"
        stroke-width="22"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"/>

      <path
        d="${foundation}"
        stroke="#38573A"
        stroke-width="9"
        stroke-linecap="round"
        fill="none"/>
    `;

    /* LAYERED EVERGREEN FOLIAGE */

    for (let x = -12; x <= width + 12; x += 9) {

      const y = garlandY(x);

      const length = 20 + random() * 18;

      const angleA = 12 + random() * 42;
      const angleB = 140 + random() * 32;

      svg += `
        <g transform="translate(
          ${rounded(x)}
          ${rounded(y)}
        ) rotate(${rounded(angleA)})">

          ${evergreenSprig(length, random)}

        </g>

        <g transform="translate(
          ${rounded(x)}
          ${rounded(y - 3)}
        ) rotate(${rounded(angleB)})">

          ${evergreenSprig(length * .85, random)}

        </g>
      `;

    }

    /* ADD SELECTED SNOW-DUSTED BRANCHES */

    for (let x = 10; x < width; x += 37) {

      if (random() > .65) {

        const y = garlandY(x) - 4;

        svg += `
          <path
            d="M${x - 7} ${rounded(y)}
               Q${x} ${rounded(y - 5)}
                ${x + 10} ${rounded(y - 1)}"
            stroke="#DDE8E6"
            stroke-width="1.8"
            stroke-linecap="round"
            fill="none"
            opacity=".42"/>
        `;

      }

    }

    /* CHRISTMAS LIGHT STRING */

    svg += `
      <path
        d="${foundation}"
        stroke="#8D7947"
        stroke-width=".9"
        fill="none"
        opacity=".65"/>
    `;

    let lightIndex = 0;

    for (let x = 8; x <= width; x += 18) {

      const y =
        garlandY(x) +
        (random() * 12 - 1);

      svg += christmasLight(
        x,
        y,
        1.8 + random() * .65,
        lightIndex,
        random
      );

      lightIndex++;

    }

    /* BALANCED RED AND GOLD HANGING ORNAMENTS */

    const ornaments = [
      [65,   "red",  10],
      [145,  "gold",  8],
      [260,  "red",   9],
      [345,  "gold", 10],
      [455,  "red",   8],
      [550,  "gold", 10],
      [650,  "red",  10],
      [745,  "gold",  8],
      [855,  "red",  10],
      [940,  "gold",  9],
      [1055, "red",   8],
      [1135, "gold", 10]
    ];

    ornaments.forEach(function (item) {

      const x = item[0];
      const color = item[1];
      const size = item[2];

      const startY = garlandY(x) + 3;

      const y = Math.min(
        79,
        startY + 19 + random() * 8
      );

      svg += christmasOrnament(
        x,
        rounded(y),
        size,
        color,
        color === "red"
          ? "oosGarlandRed"
          : "oosGarlandGold",
        rounded(startY)
      );

    });

    svg += "</svg>";

    container.innerHTML = svg;

    return container;

  }

  /* =====================================================
     CHRISTMAS TREE STAR
  ===================================================== */

  function christmasStar(x, y, radius) {

    let points = "";

    for (let i = 0; i < 10; i++) {

      const angle =
        -Math.PI / 2 + i * Math.PI / 5;

      const r =
        i % 2 === 0 ? radius : radius * .43;

      points +=
        rounded(x + Math.cos(angle) * r) +
        "," +
        rounded(y + Math.sin(angle) * r) +
        " ";

    }

    return `
      <g class="oos-christmas-tree-star">

        <circle
          cx="${x}"
          cy="${y}"
          r="${radius * 2}"
          fill="#E8C475"
          opacity=".08"/>

        <polygon
          points="${points}"
          fill="#F4D48A"
          stroke="#FFF0BF"
          stroke-width=".5"/>

      </g>
    `;

  }

  /* =====================================================
     DETAILED EVERGREEN TREE ARTWORK

     Homepage only.
  ===================================================== */

  function evergreenTree(
    x,
    baseline,
    height,
    decorated,
    snowCovered,
    seed
  ) {

    const random = seededRandom(seed);

    const halfWidth = height * .32;

    const top = baseline - height;

    let tree = `
      <g>

        <ellipse
          cx="${x}"
          cy="${baseline + 1}"
          rx="${halfWidth * .82}"
          ry="7"
          fill="#071A2D"
          opacity=".35"/>

        <rect
          x="${x - height * .021}"
          y="${baseline - height * .13}"
          width="${height * .042}"
          height="${height * .16}"
          fill="#71523D"/>
    `;

    const layers = 20;

    /* BUILD NATURAL, OVERLAPPING TREE BRANCHES */

    for (let row = layers - 1; row >= 0; row--) {

      const t = (row + 1) / layers;

      const y = top + height * t * .91;

      const spread =
        halfWidth *
        Math.pow(t, .87) *
        (.86 + random() * .14);

      const tierHeight =
        height * (.12 + random() * .035);

      const dark =
        row % 2 === 0
          ? "#214B38"
          : "#2C5940";

      tree += `
        <path
          d="M${rounded(x)}
              ${rounded(y - tierHeight)}

             Q${rounded(x - spread * .42)}
              ${rounded(y - tierHeight * .25)}
              ${rounded(x - spread)}
              ${rounded(y + tierHeight * .45)}

             Q${rounded(x - spread * .58)}
              ${rounded(y + tierHeight * .25)}
              ${rounded(x - spread * .32)}
              ${rounded(y + tierHeight * .5)}

             Q${rounded(x)}
              ${rounded(y + tierHeight * .68)}
              ${rounded(x + spread * .32)}
              ${rounded(y + tierHeight * .5)}

             Q${rounded(x + spread * .58)}
              ${rounded(y + tierHeight * .25)}
              ${rounded(x + spread)}
              ${rounded(y + tierHeight * .45)}

             Q${rounded(x + spread * .42)}
              ${rounded(y - tierHeight * .25)}
              ${rounded(x)}
              ${rounded(y - tierHeight)} Z"

          fill="${dark}"/>
      `;

      /* INDIVIDUAL NEEDLE AND BRANCH TEXTURES */

      for (let branch = 0; branch < 12; branch++) {

        const direction =
          branch % 2 === 0 ? -1 : 1;

        const position =
          random() * .72 + .15;

        const startX =
          x + direction * spread * position * .4;

        const startY =
          y - tierHeight * random() * .45;

        const endX =
          x + direction * spread * position;

        const endY =
          y + tierHeight * (.13 + random() * .3);

        const branchColor = [
          "#315D43",
          "#4C7550",
          "#638760",
          "#7B9870",
          "#244C39"
        ][Math.floor(random() * 5)];

        tree += `
          <path
            d="M${rounded(startX)} ${rounded(startY)}
               Q${rounded((startX + endX) / 2)}
                ${rounded(startY + tierHeight * .24)}
                ${rounded(endX)}
                ${rounded(endY)}"

            stroke="${branchColor}"
            stroke-width="${rounded(1 + random())}"
            stroke-linecap="round"
            fill="none"/>
        `;

        /* SMALL EVERGREEN NEEDLES */

        for (let n = 0; n < 4; n++) {

          const f = (n + 1) / 5;

          const nx =
            startX + (endX - startX) * f;

          const ny =
            startY + (endY - startY) * f;

          const needle =
            Math.max(
              2,
              height * .025 * (1 - f * .5)
            );

          tree += `
            <path
              d="M${rounded(nx)} ${rounded(ny)}
                 l${rounded(direction * needle)}
                  ${rounded(-needle * .45)}

                 M${rounded(nx)} ${rounded(ny)}
                 l${rounded(direction * needle)}
                  ${rounded(needle * .65)}"

              stroke="${branchColor}"
              stroke-width=".8"
              stroke-linecap="round"
              fill="none"/>
          `;

        }

      }

      /* LIGHT SNOW RESTING ON SELECTED BRANCHES */

      if (snowCovered && row % 3 === 0) {

        const snowWidth =
          spread * (.58 + random() * .15);

        tree += `
          <path
            d="M${rounded(x - snowWidth)}
                ${rounded(y + tierHeight * .08)}

               Q${rounded(x - snowWidth * .3)}
                ${rounded(y - tierHeight * .12)}
                ${rounded(x)}
                ${rounded(y + tierHeight * .03)}

               Q${rounded(x + snowWidth * .3)}
                ${rounded(y - tierHeight * .12)}
                ${rounded(x + snowWidth)}
                ${rounded(y + tierHeight * .08)}"

            stroke="#DAE7E8"
            stroke-width="${rounded(height * .012)}"
            stroke-linecap="round"
            opacity=".68"
            fill="none"/>
        `;

      }

    }

    /* DECORATE THE MAIN CHRISTMAS TREE */

    if (decorated) {

      let lightIndex = 0;

      const lightRows = 12;

      for (let row = 0; row < lightRows; row++) {

        const t =
          (row + 2) / (lightRows + 2);

        const y =
          top + height * t * .94;

        const spread =
          halfWidth * t * .83;

        const lightsInRow =
          Math.max(2, Math.round(t * 7));

        for (let i = 0; i < lightsInRow; i++) {

          const fraction =
            lightsInRow === 1
              ? 0
              : i / (lightsInRow - 1);

          const lx =
            x - spread +
            fraction * spread * 2 +
            (random() - .5) * 6;

          const ly =
            y + (random() - .5) * 8;

          tree += christmasLight(
            lx,
            ly,
            1.4 + random() * .65,
            lightIndex,
            random
          );

          lightIndex++;

        }

      }

      /* RED AND GOLD TREE ORNAMENTS */

      for (let i = 0; i < 19; i++) {

        const t = .24 + random() * .64;

        const spread = halfWidth * t * .74;

        const ox =
          x + (random() * 2 - 1) * spread;

        const oy =
          top + height * t;

        const size =
          2.6 + random() * 2;

        const color =
          i % 3 === 0
            ? "#D8B56B"
            : "#B84743";

        tree += `
          <g>

            <rect
              x="${rounded(ox - 1)}"
              y="${rounded(oy - size - 1)}"
              width="2"
              height="2.5"
              fill="#DDC58B"/>

            <circle
              cx="${rounded(ox)}"
              cy="${rounded(oy)}"
              r="${rounded(size)}"
              fill="${color}"
              stroke="#E5C78B"
              stroke-width=".35"/>

            <circle
              cx="${rounded(ox - size * .3)}"
              cy="${rounded(oy - size * .3)}"
              r="${rounded(size * .24)}"
              fill="#FFF0C9"
              opacity=".55"/>

          </g>
        `;

      }

      tree += christmasStar(
        x,
        top - 2,
        height * .045
      );

    }

    tree += "</g>";

    return tree;

  }

  /* =====================================================
     NATURAL EVERGREEN TREE GROUPINGS

     One decorated tree with smaller snowy evergreens.
     Homepage only.
  ===================================================== */

  function createChristmasTrees(side) {

    const container = document.createElement("div");

    container.className =
      "oos-christmas-trees " +
      "oos-christmas-trees-" + side;

    container.setAttribute("aria-hidden", "true");

    const isLeft = side === "left";

    let svg = `
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 330 260"
        preserveAspectRatio="${isLeft ? "xMinYMax" : "xMaxYMax"} meet"
        aria-hidden="true"
        focusable="false">

        <ellipse
          cx="165"
          cy="254"
          rx="157"
          ry="8"
          fill="#AFC9D9"
          opacity=".09"/>
    `;

    if (!isLeft) {

      svg += '<g transform="translate(330 0) scale(-1 1)">';

    }

    /* BACKGROUND EVERGREENS */

    svg += evergreenTree(
      29,
      249,
      135,
      false,
      true,
      1201
    );

    svg += evergreenTree(
      229,
      249,
      155,
      false,
      true,
      1202
    );

    /* MAIN DECORATED CHRISTMAS TREE */

    svg += evergreenTree(
      117,
      253,
      220,
      true,
      false,
      isLeft ? 2026 : 2027
    );

    /* SMALL FOREGROUND EVERGREEN */

    svg += evergreenTree(
      268,
      255,
      91,
      false,
      true,
      1204
    );

    if (!isLeft) {

      svg += "</g>";

    }

    svg += "</svg>";

    container.innerHTML = svg;

    return container;

  }

  /* =====================================================
     ASSEMBLE ENHANCED CHRISTMAS ARTWORK

     FULL MODE:
     Garland, trees and snowy ground.

     ACCENT MODE:
     Illuminated garland and ornaments.
  ===================================================== */

  function createEnhancedChristmasArt(accentOnly) {

    const artwork = document.createElement("div");

    artwork.className = "oos-christmas-art";

    artwork.setAttribute("aria-hidden", "true");

    /* HOMEPAGE EXCLUSIVE DECORATIONS */

    if (!accentOnly) {

      const ground = document.createElement("div");

      ground.className = "oos-christmas-ground";

      artwork.appendChild(ground);

      artwork.appendChild(
        createChristmasTrees("left")
      );

      artwork.appendChild(
        createChristmasTrees("right")
      );

    }

    /* GARLAND APPEARS ON EVERY PAGE */

    artwork.appendChild(
      createChristmasGarland()
    );

    return artwork;

  }

  /* =====================================================
     SITEWIDE CHRISTMAS SNOWFALL

     Approved Option A:
     Moderate snowfall on all four pages.

     Homepage
     About OOS
     Services
     Request an Estimate

     Different sizes, speeds and transparency.
     Natural sideways movement.
     No interference with links or form controls.
  ===================================================== */

  function createChristmasSnowfall() {

    const existing = document.getElementById(
      "oosChristmasSnowfall"
    );

    if (existing) {
      return existing;
    }

    const layer = document.createElement("div");

    layer.id = "oosChristmasSnowfall";

    layer.className = "oos-christmas-snowfall";

    layer.setAttribute("aria-hidden", "true");

    layer.dataset.motion =
      motionPaused() ? "off" : "on";

    const fragment =
      document.createDocumentFragment();

    /* CONSISTENT MODERATE SNOWFALL DENSITY */

    const count = 85;

    for (let i = 0; i < count; i++) {

      const flake = document.createElement("span");

      flake.className = "oos-christmas-snowflake";

      const depth = Math.random();

      let size;
      let opacity;
      let duration;

      /* DISTANT SMALL SNOWFLAKES */

      if (depth < .4) {

        flake.dataset.depth = "far";

        size = 1.3 + Math.random() * 1.8;

        opacity = .3 + Math.random() * .27;

        duration = 17 + Math.random() * 10;

      /* MIDDLE-DISTANCE SNOWFLAKES */

      } else if (depth < .86) {

        flake.dataset.depth = "middle";

        size = 2.3 + Math.random() * 2.7;

        opacity = .42 + Math.random() * .32;

        duration = 12 + Math.random() * 9;

      /* LARGER FOREGROUND SNOWFLAKES */

      } else {

        flake.dataset.depth = "near";

        size = 4.5 + Math.random() * 2.5;

        opacity = .45 + Math.random() * .3;

        duration = 9 + Math.random() * 7;

      }

      const drift =
        (Math.random() * 2 - 1) * 90;

      flake.style.setProperty(
        "--snow-x",
        (Math.random() * 100) + "%"
      );

      flake.style.setProperty(
        "--snow-size",
        rounded(size) + "px"
      );

      flake.style.setProperty(
        "--snow-opacity",
        rounded(opacity)
      );

      flake.style.setProperty(
        "--snow-duration",
        rounded(duration) + "s"
      );

      flake.style.setProperty(
        "--snow-delay",
        rounded(-Math.random() * duration) + "s"
      );

      flake.style.setProperty(
        "--snow-drift",
        rounded(drift) + "px"
      );

      fragment.appendChild(flake);

    }

    layer.appendChild(fragment);

    document.body.appendChild(layer);

    return layer;

  }

  /* REMOVE SNOW WHEN CHRISTMAS IS NOT ACTIVE */

  function removeChristmasSnowfall() {

    const snowfall = document.getElementById(
      "oosChristmasSnowfall"
    );

    if (snowfall) {
      snowfall.remove();
    }

    document.body.removeAttribute(
      "data-oos-holiday-motion"
    );

  }

  /* =====================================================
     ANIMATION ACCESSIBILITY PREFERENCES

     Preferences are shared across all website pages.
  ===================================================== */

  function motionPaused() {

    try {

      return localStorage.getItem(
        "oos-holiday-motion"
      ) === "off";

    } catch (error) {

      return false;

    }

  }

  /* SYNCHRONIZE ALL CHRISTMAS ANIMATIONS */

  function applyMotionPreference(banner, paused) {

    const state = paused ? "off" : "on";

    banner.dataset.motion = state;

    const snowfall = document.getElementById(
      "oosChristmasSnowfall"
    );

    if (snowfall) {

      snowfall.dataset.motion = state;

      document.body.dataset.oosHolidayMotion =
        state;

    }

  }

  /* =====================================================
     PAUSE OR ENABLE ANIMATION BUTTON
  ===================================================== */

  function createMotionControl(banner) {

    const button = document.createElement("button");

    button.type = "button";

    button.className = "oos-holiday-motion";

    function setMotion(paused) {

      applyMotionPreference(banner, paused);

      button.textContent =
        paused
          ? "Enable animation"
          : "Pause animation";

      button.setAttribute(
        "aria-label",
        paused
          ? "Enable holiday animations"
          : "Pause holiday animations"
      );

    }

    setMotion(motionPaused());

    /* RESPECT OPERATING SYSTEM MOTION PREFERENCES */

    if (typeof window.matchMedia === "function") {

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

      const updateMotionControlVisibility = function () {

        button.style.display =
          reducedMotion.matches ? "none" : "";

      };

      updateMotionControlVisibility();

      if (
        typeof reducedMotion.addEventListener === "function"
      ) {

        reducedMotion.addEventListener(
          "change",
          updateMotionControlVisibility
        );

      } else if (
        typeof reducedMotion.addListener === "function"
      ) {

        reducedMotion.addListener(
          updateMotionControlVisibility
        );

      }

    }

    /* SAVE VISITOR ANIMATION PREFERENCE */

    button.addEventListener("click", function () {

      const pause =
        banner.dataset.motion !== "off";

      setMotion(pause);

      try {

        localStorage.setItem(
          "oos-holiday-motion",
          pause ? "off" : "on"
        );

      } catch (error) {

        // Animation control still works.

      }

    });

    return button;

  }

  /* =====================================================
     BUILD HOLIDAY BANNER
  ===================================================== */

  function buildBanner(key, mode) {

    const config = holidays[key];

    const accentOnly = mode === "accent";

    const enhancedChristmas =
      key === "christmas";

    const banner = document.createElement(
      accentOnly ? "div" : "section"
    );

    banner.id = "oosHolidayBanner";

    banner.className = "oos-holiday " +
      (accentOnly
        ? "oos-holiday-accent-only"
        : "oos-holiday-full");

    banner.dataset.holiday = key;

    banner.dataset.effect = config.effect;

    banner.dataset.motion =
      motionPaused() ? "off" : "on";

    /* ===================================================
       SECONDARY PAGE DECORATIONS

       Christmas receives the enhanced illuminated
       garland, ornaments and animation controls.

       All other holiday accents remain unchanged.
    =================================================== */

    if (accentOnly) {

      if (enhancedChristmas) {

        banner.dataset.enhanced = "true";

        banner.setAttribute("role", "group");

        banner.setAttribute(
          "aria-label",
          "Christmas decorations"
        );

        banner.appendChild(
          createEnhancedChristmasArt(true)
        );

        banner.appendChild(
          createMotionControl(banner)
        );

      } else {

        banner.setAttribute("aria-hidden", "true");

        banner.appendChild(
          createDecorations(config, true)
        );

      }

      return banner;

    }

    /* ===================================================
       FULL HOMEPAGE HOLIDAY BANNER
    =================================================== */

    banner.setAttribute(
      "aria-label",
      config.title
    );

    /* ENHANCED CHRISTMAS OR ORIGINAL HOLIDAY ART */

    if (enhancedChristmas) {

      banner.dataset.enhanced = "true";

      banner.appendChild(
        createEnhancedChristmasArt(false)
      );

    } else {

      banner.appendChild(
        createDecorations(config, false)
      );

      banner.appendChild(
        createParticles(config)
      );

    }

    /* HOLIDAY GREETING CONTENT */

    const content = document.createElement("div");

    content.className = "oos-holiday-content";

    const kicker = document.createElement("p");

    kicker.className = "oos-holiday-kicker";

    kicker.textContent = config.kicker;

    const title = document.createElement("h2");

    title.className = "oos-holiday-title";

    title.textContent = config.title;

    const message = document.createElement("p");

    message.className = "oos-holiday-message";

    message.textContent = config.message;

    const signature = document.createElement("span");

    signature.className = "oos-holiday-signature";

    signature.textContent =
      "— Olson Outdoor Services LLC —";

    content.appendChild(kicker);

    content.appendChild(title);

    content.appendChild(message);

    content.appendChild(signature);

    banner.appendChild(content);

    banner.appendChild(
      createMotionControl(banner)
    );

    return banner;

  }

  /* =====================================================
     OPTIONAL HOLIDAY PREVIEW SYSTEM

     ?previewHoliday=new-year
     ?previewHoliday=valentines
     ?previewHoliday=st-patricks
     ?previewHoliday=easter
     ?previewHoliday=memorial
     ?previewHoliday=independence
     ?previewHoliday=labor
     ?previewHoliday=halloween
     ?previewHoliday=thanksgiving
     ?previewHoliday=veterans
     ?previewHoliday=christmas
     ?previewHoliday=none

     Normal visitors use automatic holiday dates.
  ===================================================== */

  function selectedHoliday() {

    const params =
      new URLSearchParams(window.location.search);

    const preview =
      params.get("previewHoliday");

    if (preview === "none") {
      return null;
    }

    if (
      preview &&
      Object.prototype.hasOwnProperty.call(
        holidays,
        preview
      )
    ) {
      return preview;
    }

    return getActiveHoliday();

  }

  /* =====================================================
     ACTIVATE THE AUTOMATIC HOLIDAY SYSTEM
  ===================================================== */

  function updateHoliday() {

    const mode =
      document.body.dataset.oosHolidays;

    if (mode !== "full" && mode !== "accent") {

      removeChristmasSnowfall();

      return;

    }

    const key = selectedHoliday();

    const existing =
      document.getElementById("oosHolidayBanner");

    const enhancedChristmas =
      key === "christmas";

    /* NO ACTIVE HOLIDAY */

    if (!key) {

      if (existing) {
        existing.remove();
      }

      removeChristmasSnowfall();

      return;

    }

    /* DO NOT REBUILD AN ALREADY ACTIVE BANNER */

    if (
      existing &&
      existing.dataset.holiday === key
    ) {

      if (enhancedChristmas) {

        createChristmasSnowfall();

        /* RESTORE SAVED ANIMATION PREFERENCES */

        let paused =
          existing.dataset.motion === "off";

        try {

          const saved = localStorage.getItem(
            "oos-holiday-motion"
          );

          if (saved === "on" || saved === "off") {

            paused = saved === "off";

          }

        } catch (error) {

          // Retain current page preference if storage
          // is unavailable.

        }

        applyMotionPreference(existing, paused);

        const control = existing.querySelector(
          ".oos-holiday-motion"
        );

        if (control) {

          control.textContent =
            paused
              ? "Enable animation"
              : "Pause animation";

          control.setAttribute(
            "aria-label",
            paused
              ? "Enable holiday animations"
              : "Pause holiday animations"
          );

        }

      } else {

        removeChristmasSnowfall();

      }

      return;

    }

    /* REMOVE THE PREVIOUS HOLIDAY */

    if (existing) {
      existing.remove();
    }

    removeChristmasSnowfall();

    /* LOCATE THE WEBSITE HEADER */

    const header =
      document.querySelector(".site-header") ||
      document.querySelector("header");

    if (!header) {
      return;
    }

    /* INSERT THE CURRENT HOLIDAY BANNER */

    const banner = buildBanner(key, mode);

    header.insertAdjacentElement(
      "afterend",
      banner
    );

    /* ===================================================
       ACTIVATE SITEWIDE CHRISTMAS SNOW

       Both full and accent page modes receive
       the same moderate snowfall.
    =================================================== */

    if (enhancedChristmas) {

      createChristmasSnowfall();

      applyMotionPreference(
        banner,
        banner.dataset.motion === "off"
      );

    }

  }

  /* =====================================================
     INITIALIZE AUTOMATIC HOLIDAYS
  ===================================================== */

  function initialize() {

    updateHoliday();

    /* RECHECK DATE EVERY MINUTE */

    window.setInterval(
      updateHoliday,
      60000
    );

    /* RECHECK WHEN RETURNING TO AN OPEN TAB */

    document.addEventListener(
      "visibilitychange",
      function () {

        if (!document.hidden) {

          updateHoliday();

        }

      }
    );

    /* RECHECK WHEN A CACHED PAGE IS RESTORED */

    window.addEventListener(
      "pageshow",
      updateHoliday
    );

    /* SYNCHRONIZE ANIMATION PREFERENCES BETWEEN TABS */

    window.addEventListener(
      "storage",
      function (event) {

        if (event.key === "oos-holiday-motion") {

          updateHoliday();

        }

      }
    );

    /* HANDLE BROWSER HISTORY NAVIGATION */

    window.addEventListener(
      "popstate",
      updateHoliday
    );

  }

  /* =====================================================
     START WHEN THE WEBSITE IS READY
  ===================================================== */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initialize
    );

  } else {

    initialize();

  }

})();

/* =========================================================
   END OF OOS AUTOMATIC HOLIDAY SYSTEM

   VERSION 2.1 — SITEWIDE CHRISTMAS

   All 11 automatic holiday schedules retained.
   Homepage Christmas artwork retained.
   Illuminated garlands on all four pages.
   Moderate sitewide Christmas snowfall.
   Shared animation accessibility preferences.
========================================================= */
