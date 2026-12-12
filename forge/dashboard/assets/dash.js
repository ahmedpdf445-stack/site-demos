/* Shape Factory — staff dashboard */
(function () {
  var LANG = localStorage.getItem("sf.dashlang") || "ar";
  var CHECK_KEY = "sf.checkins";
  var BOOK_KEY = "sf.bookings";
  var DAY_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  var DAY_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MON_AR = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  var MON_EN = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var SHORT_AR = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
  var SHORT_EN = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  var G, selected = null;

  function t(ar, en) { return LANG === "ar" ? ar : en; }
  function clock(hhmm) {
    var p = String(hhmm).split(":");
    var H = Number(p[0]), M = p[1] || "00";
    var h12 = H % 12; if (h12 === 0) h12 = 12;
    var suf = LANG === "ar" ? (H < 12 ? "ص" : "م") : (H < 12 ? "AM" : "PM");
    return h12 + ":" + M + " " + suf;
  }
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch (e) { return fallback; }
  }
  function write(key, v) { localStorage.setItem(key, JSON.stringify(v)); }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }

  /* seeded demo records: memberships running out, and today's walk-in signups */
  var SEED_SIGNUPS = [
    { name: "أحمد فتحي", type: "trial", ar: "حصة تجريبية", en: "Trial session", time: "11:20" },
    { name: "محمود عبده", type: "plan", ar: "اشتراك ٣ شهور", en: "3-month plan", time: "13:05" },
    { name: "سيف الدين", type: "plan", ar: "اشتراك شهر", en: "One month", time: "16:40" }
  ];
  var SEED_EXPIRING = [
    { name: "كريم عبد الله", planAr: "اشتراك شهر", planEn: "One month", days: 2, phone: "01098765432" },
    { name: "يوسف حسن", planAr: "اشتراك ٣ شهور", planEn: "Three months", days: 4, phone: "01155667788" },
    { name: "عمر شريف", planAr: "اشتراك شهر", planEn: "One month", days: 6, phone: "01277889900" },
    { name: "إسلام رجب", planAr: "باقة تمرين شخصي", planEn: "PT pack", days: 8, phone: "01066778899" },
    { name: "هشام منير", planAr: "اشتراك شهر", planEn: "One month", days: 9, phone: "01188990011" }
  ];

  function boot() {
    G = window.SF.GYM;
    document.getElementById("gymName").textContent = LANG === "ar" ? G.nameAr : G.nameEn;
    document.getElementById("sideSub").textContent = t("لوحة إدارة الجيم", "Gym operations");
    document.title = t("لوحة الإدارة — ", "Dashboard — ") + (LANG === "ar" ? G.nameAr : G.nameEn);
    applyLang();
    document.getElementById("langBtn").addEventListener("click", function () {
      LANG = LANG === "ar" ? "en" : "ar";
      localStorage.setItem("sf.dashlang", LANG);
      boot();
    });
    setInterval(render, 45000);
  }

  function applyLang() {
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (!el.dataset.ar) el.dataset.ar = el.innerHTML;
      el.innerHTML = LANG === "ar" ? el.dataset.ar : el.dataset.en;
    });
    document.getElementById("langBtn").textContent = LANG === "ar" ? "EN" : "ع";
    render();
  }

  function localBookings() { return read(BOOK_KEY, []); }
  function checkins() { return read(CHECK_KEY, []); }
  function isChecked(sessionId, name) { return checkins().indexOf(sessionId + "|" + name) > -1; }
  function toggleCheck(sessionId, name) {
    var all = checkins(), k = sessionId + "|" + name, i = all.indexOf(k);
    if (i > -1) all.splice(i, 1); else all.push(k);
    write(CHECK_KEY, all);
    render();
  }

  function todaySessions() { return SF.sessionsFor(new Date()); }
  function bookedFor(s) {
    var local = localBookings().filter(function (b) { return b.sessionId === s.id; }).length;
    return Math.min(s.cap, s.booked + local);
  }

  function render() {
    var now = new Date();
    document.getElementById("todayLabel").textContent =
      (LANG === "ar" ? DAY_AR[now.getDay()] : DAY_EN[now.getDay()]) + " " + now.getDate() + " " +
      (LANG === "ar" ? MON_AR[now.getMonth()] : MON_EN[now.getMonth()]) + " · " +
      now.toLocaleTimeString(LANG === "ar" ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit" });

    var st = SF.openState(now);
    var pill = document.getElementById("openPill");
    pill.textContent = st.open ? t("مفتوح دلوقتي", "Open now") : t("مقفول", "Closed");
    pill.style.background = st.open ? "var(--ok)" : "var(--red)";
    pill.style.color = st.open ? "#04150b" : "#fff";

    var list = todaySessions();
    var booked = list.reduce(function (a, s) { return a + bookedFor(s); }, 0);
    var capacity = list.reduce(function (a, s) { return a + s.cap; }, 0);
    var attended = checkins().filter(function (k) { return k.indexOf(SF.dateKey(now)) === 0; }).length;
    var signups = SEED_SIGNUPS.length + localBookings().filter(function (b) {
      return b.at && b.at.slice(0, 10) === SF.dateKey(now);
    }).length;

    document.getElementById("kpis").innerHTML = [
      kpi(t("حصص النهاردة", "Sessions today"), list.length, t("من " + clock(list[0].start) + " لـ " + clock(list[list.length - 1].end), clock(list[0].start) + " to " + clock(list[list.length - 1].end))),
      kpi(t("محجوزين", "Booked"), booked, t("من " + capacity + " مكان", "of " + capacity + " places")),
      kpi(t("حضروا", "Checked in"), attended, t("مسجل على الباب", "logged at the door")),
      kpi(t("تسجيلات جديدة", "New signups"), signups, t("النهاردة", "today")),
      kpi(t("اشتراكات بتخلص", "Expiring"), SEED_EXPIRING.length, t("خلال ١٠ أيام", "within 10 days"))
    ].join("");
    document.getElementById("sessCount").textContent = t(list.length + " حصص", list.length + " sessions");

    /* sessions */
    document.getElementById("sessList").innerHTML = list.map(function (s) {
      var n = bookedFor(s), pct = Math.round((n / s.cap) * 100);
      var coach = G.coaches.filter(function (c) { return c.id === s.coach; })[0];
      var prog = G.programs[s.program];
      return '<div class="srow' + (selected === s.id ? " sel" : "") + '" data-sess="' + s.id + '">' +
        '<div class="t">' + clock(s.start) + "</div>" +
        '<div class="p"><b>' + prog[LANG] + "</b><span>" + (LANG === "ar" ? coach.nameAr : coach.nameEn) + "</span></div>" +
        '<div class="c">' + clock(s.start) + " — " + clock(s.end) + "</div>" +
        '<div class="fill"><div class="bar"><i class="' + (pct >= 100 ? "hot" : "") + '" style="width:' + Math.min(100, pct) + '%"></i></div><small><bdi dir="ltr">' + n + " / " + s.cap + "</bdi></small></div>" +
        '<div><span class="tag ' + (pct >= 100 ? "warn" : "") + '">' + (pct >= 100 ? t("كامل", "Full") : pct + "%") + "</span></div>" +
        "</div>";
    }).join("");

    /* roster */
    var sel = list.filter(function (s) { return s.id === selected; })[0];
    if (!sel) { sel = list.filter(function (s) { return SF.minutes(s.end) > now.getHours() * 60 + now.getMinutes(); })[0] || list[0]; }
    selected = sel.id;
    var roster = SF.rosterFor(sel);
    var extras = localBookings().filter(function (b) { return b.sessionId === sel.id; }).map(function (b) {
      return { name: b.name, phone: b.phone, kind: "trial", checked: false, code: b.code };
    });
    roster = extras.concat(roster);
    var progSel = G.programs[sel.program];
    document.getElementById("rosterTitle").textContent = t("كشف الحضور", "Attendance");
    document.getElementById("rosterSub").textContent = clock(sel.start) + " · " + progSel[LANG];
    document.getElementById("rosterBody").innerHTML = roster.length
      ? roster.map(function (m) {
          var on = isChecked(sel.id, m.name);
          return '<div class="mrow"><span class="check' + (on ? " on" : "") + '" data-check="' + m.name + '" title="' + t("تسجيل حضور", "Check in") + '">✓</span>' +
            '<span class="nm"><b>' + m.name + "</b><small>" + m.phone + (m.code ? " · " + m.code : "") + "</small></span>" +
            '<span class="tag ' + (m.kind === "trial" ? "trial" : "member") + '">' + (m.kind === "trial" ? t("تجريبي", "Trial") : t("عضو", "Member")) + "</span>" +
            '<a class="wa" target="_blank" rel="noopener" href="https://wa.me/2' + m.phone.replace(/^0/, "") + '">✆</a></div>';
        }).join("")
      : '<div class="empty">' + t("مفيش حجوزات في الحصة دي لسه", "No bookings in this session yet") + "</div>";

    /* signups */
    var localToday = localBookings().filter(function (b) { return b.at && b.at.slice(0, 10) === SF.dateKey(now); }).map(function (b) {
      return { name: b.name, type: b.kind === "plan" ? "plan" : "trial", ar: b.kind === "plan" ? "اشتراك" : "حصة", en: b.kind === "plan" ? "Membership" : "Session", time: b.at.slice(11, 16) };
    });
    var all = localToday.concat(SEED_SIGNUPS);
    document.getElementById("signupBody").innerHTML = all.map(function (s) {
      return '<div class="mrow"><span class="tag ' + (s.type === "plan" ? "member" : "trial") + '">' + (LANG === "ar" ? s.ar : s.en) + "</span>" +
        '<span class="nm"><b>' + s.name + "</b><small>" + t("الساعة ", "at ") + clock(s.time) + "</small></span></div>";
    }).join("") || '<div class="empty">' + t("مفيش تسجيلات النهاردة", "No signups today") + "</div>";

    /* expiring memberships */
    document.getElementById("expBody").innerHTML = SEED_EXPIRING.map(function (m) {
      return '<div class="mrow"><span class="nm"><b>' + m.name + "</b><small>" + (LANG === "ar" ? m.planAr : m.planEn) + "</small></span>" +
        '<span class="tag ' + (m.days <= 3 ? "warn" : "") + '">' + (LANG === "ar" ? "باقي " + m.days + " يوم" : m.days + " days") + "</span>" +
        '<a class="wa" target="_blank" rel="noopener" href="https://wa.me/2' + m.phone.replace(/^0/, "") + '">✆</a></div>';
    }).join("");

    /* week chart */
    var days = [];
    for (var i = 0; i < 7; i++) {
      var d = addDays(now, i);
      var total = SF.sessionsFor(d).reduce(function (a, s) { return a + bookedFor(s); }, 0);
      days.push({ label: LANG === "ar" ? SHORT_AR[d.getDay()] : SHORT_EN[d.getDay()], n: total });
    }
    var max = Math.max.apply(null, days.map(function (x) { return x.n; }));
    document.getElementById("chart").innerHTML = days.map(function (x) {
      return '<div class="col"><span>' + x.n + '</span><i style="height:' + Math.max(6, Math.round((x.n / max) * 104)) + 'px"></i><b>' + x.label + "</b></div>";
    }).join("");

    /* coaches */
    document.getElementById("coachDay").textContent = LANG === "ar" ? DAY_AR[now.getDay()] : DAY_EN[now.getDay()];
    document.getElementById("coachGrid").innerHTML = G.coaches.map(function (c) {
      var mine = list.filter(function (s) { return s.coach === c.id; });
      return '<div class="coachcol"><h4><span>' + (LANG === "ar" ? c.nameAr : c.nameEn) + "</span><small>" + mine.length + " " + t("حصص", "sessions") + "</small></h4><ul>" +
        mine.map(function (s) {
          return "<li><span>" + clock(s.start) + " — " + G.programs[s.program][LANG] + '</span><span><bdi dir="ltr">' + bookedFor(s) + "/" + s.cap + "</bdi></span></li>";
        }).join("") + "</ul></div>";
    }).join("");
  }

  function kpi(label, value, sub) {
    return '<div class="kpi"><div class="lbl">' + label + '</div><div class="val">' + value + '</div><div class="sub">' + sub + "</div></div>";
  }

  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-check]");
    if (c) { toggleCheck(selected, c.dataset.check); return; }
    var r = e.target.closest("[data-sess]");
    if (r) { selected = r.dataset.sess; render(); }
  });

  window.__boot = boot;
  if (window.SF) boot();
})();
