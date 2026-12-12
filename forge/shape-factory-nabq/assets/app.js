/* شيب فاكتوري جيم — سلوك الصفحة */
(function () {
  var G = SF.GYM;
  var LANG = localStorage.getItem("sf.lang") || "ar";
  var STORE = "sf.bookings";

  var DAY_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  var DAY_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MON_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  var MON_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function t(ar, en) { return LANG === "ar" ? ar : en; }
  function dayName(d) { return LANG === "ar" ? DAY_AR[d.getDay()] : DAY_EN[d.getDay()]; }
  function dateLabel(d) {
    var m = LANG === "ar" ? MON_AR[d.getMonth()] : MON_EN[d.getMonth()];
    return dayName(d) + " " + d.getDate() + " " + m;
  }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function sameDay(a, b) { return SF.dateKey(a) === SF.dateKey(b); }

  /* 24h "17:30" -> "5:30 م" (نص عربي، والأرقام معزولة عن اتجاه السطر) */
  function clock(hhmm) {
    var p = hhmm.split(":");
    var H = Number(p[0]), M = p[1];
    var h12 = H % 12; if (h12 === 0) h12 = 12;
    var suf = LANG === "ar" ? (H < 12 ? "ص" : "م") : (H < 12 ? "AM" : "PM");
    return h12 + ":" + M + " " + suf;
  }
  function clockHtml(hhmm) { return "<bdi>" + clock(hhmm) + "</bdi>"; }

  function bookings() {
    try { return JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (e) { return []; }
  }
  function saveBooking(b) {
    var all = bookings(); all.push(b);
    localStorage.setItem(STORE, JSON.stringify(all));
  }
  function bookedCount(sessionId) {
    return bookings().filter(function (b) { return b.sessionId === sessionId; }).length;
  }

  /* ---------- اللغة ---------- */
  function applyLang() {
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (!el.dataset.ar) el.dataset.ar = el.innerHTML;
      el.innerHTML = LANG === "ar" ? el.dataset.ar : el.dataset.en;
    });
    document.getElementById("langBtn").textContent = LANG === "ar" ? "EN" : "ع";
    renderAll();
  }
  document.getElementById("langBtn").addEventListener("click", function () {
    LANG = LANG === "ar" ? "en" : "ar";
    localStorage.setItem("sf.lang", LANG);
    applyLang();
  });

  /* ---------- الرسم ---------- */
  function renderTicker() {
    var items = LANG === "ar"
      ? ["حديد وأوزان", "لياقة وتخسيس", "تمرين شخصي", "متابعة أونلاين", "عرض الـ3 شهور — خصم 20%", "نبق · العرب سات"]
      : ["Weights", "Fitness & fat loss", "Personal training", "Online follow-up", "3 months — 20% off", "Nabq · Al-Arab Sat"];
    var html = items.map(function (i) { return "<span>" + i + "</span>"; }).join("");
    document.getElementById("ticker").innerHTML = html + html;
  }

  function renderHero() {
    var st = SF.openState(new Date());
    var box = document.getElementById("heroMeta");
    var chips = [];
    chips.push('<span class="chip ' + (st.open ? "" : "closed") + '"><span class="dot"></span>' +
      (st.open
        ? t("مفتوح دلوقتي — لحد " + clock(st.closesAt), "Open now — until " + clock(st.closesAt))
        : t("مقفول — بيفتح " + clock(st.opensAt), "Closed — opens " + clock(st.opensAt))) + "</span>");
    chips.push('<span class="chip"><b>' + G.rating + " ★</b> " + t("على جوجل", "on Google") + "</span>");
    chips.push('<span class="chip">' + t("كابتن أحمد سلامه · كابتن زيزو خليفه", "Coach Ahmed Salama · Coach Zizo Khalifa") + "</span>");
    box.innerHTML = chips.join("");
  }

  function sessionCard(s) {
    var now = new Date();
    var endMin = SF.minutes(s.end);
    var curMin = now.getHours() * 60 + now.getMinutes();
    var isToday = s.date === SF.dateKey(now);
    var past = isToday && curMin > endMin;
    var extra = bookedCount(s.id);
    var taken = Math.min(s.cap, s.booked + extra);
    var full = taken >= s.cap;
    var pct = Math.round((taken / s.cap) * 100);
    var prog = G.programs[s.program];
    var coach = G.coaches.filter(function (c) { return c.id === s.coach; })[0];
    var coachName = LANG === "ar" ? coach.nameAr : coach.nameEn;
    var initial = coachName.replace(/^كابتن |^Coach /, "").charAt(0);
    var btn = past
      ? '<button class="btn sm ghost" disabled>' + t("خلصت", "Finished") + "</button>"
      : full
        ? '<button class="btn sm ghost" disabled>' + t("الحصة كاملة", "Session full") + "</button>"
        : '<button class="btn sm" data-session="' + s.id + '">' + t("احجز مكانك", "Book your place") + "</button>";
    return '<article class="sess' + (past ? " past" : "") + '">' +
      '<div class="time">' + clockHtml(s.start) + "<small>" + t("لحد ", "to ") + clockHtml(s.end) + "</small></div>" +
      '<div class="spots">' + (full
        ? '<span class="full">' + t("الحصة كاملة", "Full") + "</span>"
        : t("فاضي", "free") + " <b><bdi>" + (s.cap - taken) + "</bdi></b> " + t("من", "of") + " <bdi>" + s.cap + "</bdi>") +
        '<div class="capbar"><i class="' + (full ? "hot" : "") + '" style="width:' + pct + '%"></i></div></div>' +
      '<div class="what"><b>' + prog[LANG] + "</b><span>" + prog["note" + (LANG === "ar" ? "Ar" : "En")] + "</span></div>" +
      '<div class="coach"><span class="av">' + initial + "</span><span>" + coachName + "</span></div>" +
      '<div class="act">' + btn + "</div></article>";
  }

  function renderToday() {
    var now = new Date();
    var list = SF.sessionsFor(now);
    var st = SF.openState(now);
    var h = G.hours[now.getDay()];
    document.getElementById("daybar").innerHTML =
      '<span class="today-date">' + dateLabel(now) + "</span>" +
      '<span class="sep"></span>' +
      '<span class="muted">' + t("الجيم من " + clock(h.open) + " لـ " + clock(h.close), "Open " + clock(h.open) + " to " + clock(h.close)) + "</span>" +
      '<span class="spacer"></span>' +
      '<span class="chip ' + (st.open ? "" : "closed") + '"><span class="dot"></span>' + (st.open ? t("مفتوح", "Open") : t("مقفول", "Closed")) + "</span>";
    document.getElementById("todayList").innerHTML = list.map(sessionCard).join("");
  }

  var weekOffset = 0;
  function renderWeek() {
    var today = new Date();
    var tabs = [], days = [];
    for (var i = 0; i < 7; i++) {
      var d = addDays(today, i);
      days.push(d);
      var cls = "tab" + (i === weekOffset ? " on" : "") + (sameDay(d, today) ? " today" : "");
      tabs.push('<button class="' + cls + '" data-day="' + i + '">' + dayName(d) + "<small>" + d.getDate() + " " + (LANG === "ar" ? MON_AR[d.getMonth()] : MON_EN[d.getMonth()]) + "</small></button>");
    }
    document.getElementById("weekTabs").innerHTML = tabs.join("");
    document.getElementById("weekList").innerHTML = SF.sessionsFor(days[weekOffset]).map(sessionCard).join("");
  }

  function renderPlans() {
    document.getElementById("planList").innerHTML = G.plans.map(function (p) {
      var hot = p.id === "quarter";
      var badge = LANG === "ar" ? p.badgeAr : p.badgeEn;
      var items = (LANG === "ar" ? p.itemsAr : p.itemsEn).map(function (i) { return "<li>" + i + "</li>"; }).join("");
      return '<div class="plan' + (hot ? " hot" : "") + '">' +
        (badge ? '<span class="badge">' + badge + "</span>" : "") +
        "<h3>" + p[LANG] + "</h3>" +
        '<div class="per">' + (LANG === "ar" ? p.perAr : p.perEn) + "</div>" +
        "<ul>" + items + "</ul>" +
        '<button class="btn' + (hot ? "" : " ghost") + '" data-plan="' + p.id + '">' + t("اختار الباقة", "Choose this") + "</button></div>";
    }).join("");
  }

  function renderCoaches() {
    document.getElementById("coachList").innerHTML = G.coaches.map(function (c) {
      var name = LANG === "ar" ? c.nameAr : c.nameEn;
      return '<div class="coach"><div class="ph">' + name.replace(/^كابتن |^Coach /, "").charAt(0) + "</div><div>" +
        "<h3>" + name + "</h3>" +
        '<div class="role">' + (LANG === "ar" ? c.roleAr : c.roleEn) + "</div>" +
        "<p>" + (LANG === "ar" ? c.bioAr : c.bioEn) + "</p>" +
        '<a class="link" target="_blank" rel="noopener" href="https://wa.me/' + c.wa + '">' + t("كلّم الكابتن على الواتساب", "Message the coach") + "</a>" +
        "</div></div>";
    }).join("");
  }

  function renderGallery() {
    var box = document.getElementById("gallery");
    if (!box) return;
    box.innerHTML = (G.gallery || []).map(function (g) {
      return '<figure class="' + (g.wide ? "wide" : "") + '">' +
        '<img src="' + g.src + '" alt="' + (LANG === "ar" ? g.capAr : g.capEn) + '" loading="lazy">' +
        (g.wide ? "<figcaption>" + (LANG === "ar" ? g.capAr : g.capEn) + "</figcaption>" : "") + "</figure>";
    }).join("");
    var fb = document.getElementById("fbLink");
    if (fb) fb.href = G.fbUrl;
  }

  function renderPlace() {
    document.getElementById("addr").textContent = LANG === "ar" ? G.addressAr : G.addressEn;
    document.getElementById("mapsLink").href = G.mapsUrl;
    document.getElementById("contacts").innerHTML = G.coaches.map(function (c) {
      return '<a class="btn ghost sm" target="_blank" rel="noopener" href="https://wa.me/' + c.wa + '">' +
        t("واتساب ", "WhatsApp ") + '<bdi dir="ltr">' + c.phone + "</bdi></a>";
    }).join("") +
      '<a class="btn ghost sm" href="tel:+2' + G.coaches[0].phone + '">' + t("اتصال", "Call") + "</a>" +
      '<a class="btn ghost sm" href="mailto:' + G.email + '">' + t("إيميل", "Email") + "</a>";

    var now = new Date();
    var rows = "";
    for (var i = 0; i < 7; i++) {
      var d = (now.getDay() + i) % 7;
      var h = G.hours[d];
      rows += '<tr class="' + (i === 0 ? "now" : "") + '"><td>' + (LANG === "ar" ? DAY_AR[d] : DAY_EN[d]) + "</td><td>" +
        clockHtml(h.open) + " — " + clockHtml(h.close) + "</td></tr>";
    }
    document.getElementById("hoursTable").innerHTML = rows;
    document.getElementById("waMobile").href = "https://wa.me/" + G.coaches[0].wa;
  }

  function renderAll() {
    renderTicker(); renderHero(); renderToday(); renderWeek(); renderPlans(); renderCoaches(); renderGallery(); renderPlace();
  }

  /* ---------- شيت الحجز ---------- */
  var overlay = document.getElementById("overlay");
  var sheetBody = document.getElementById("sheetBody");
  var sheetTitle = document.getElementById("sheetTitle");
  var stepsEl = document.getElementById("steps");
  var state = { mode: null, session: null, plan: null, step: 1, name: "", phone: "" };

  function openSheet() { overlay.classList.add("open"); document.body.style.overflow = "hidden"; }
  function closeSheet() {
    overlay.classList.remove("open"); document.body.style.overflow = "";
    state = { mode: null, session: null, plan: null, step: 1, name: "", phone: "" };
  }
  document.getElementById("sheetClose").addEventListener("click", closeSheet);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeSheet(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });

  function coachOf(s) {
    return G.coaches.filter(function (c) { return c.id === s.coach; })[0] || G.coaches[0];
  }

  function findSession(id) {
    var now = new Date();
    for (var d = 0; d < 9; d++) {
      var hit = SF.sessionsFor(addDays(now, d)).filter(function (x) { return x.id === id; })[0];
      if (hit) return hit;
    }
    return null;
  }

  function upcomingSessions(count) {
    var out = [], now = new Date(), cur = now.getHours() * 60 + now.getMinutes();
    for (var d = 0; d < 8 && out.length < count; d++) {
      SF.sessionsFor(addDays(now, d)).forEach(function (s) {
        if (d === 0 && SF.minutes(s.end) <= cur) return;
        if (s.booked + bookedCount(s.id) >= s.cap) return;
        out.push(s);
      });
    }
    return out.slice(0, count);
  }

  function stepMarks(n) {
    stepsEl.innerHTML = [1, 2, 3].map(function (i) { return '<i class="' + (i <= n ? "on" : "") + '"></i>'; }).join("");
  }

  function sessionLabel(s) {
    var d = new Date(s.date + "T00:00:00");
    return dateLabel(d) + " · " + clock(s.start) + " — " + clock(s.end);
  }

  function drawStep() {
    stepMarks(state.step);
    if (state.step === 1) {
      sheetTitle.textContent = t("اختار حصتك", "Pick your session");
      var opts = upcomingSessions(8).map(function (s) {
        var prog = G.programs[s.program];
        return '<button data-pick="' + s.id + '"><span><b>' + prog[LANG] + "</b><small>" + sessionLabel(s) + "</small></span>" +
          '<span class="n">' + clock(s.start) + "</span></button>";
      }).join("");
      sheetBody.innerHTML = '<div class="pick">' + opts + "</div>" +
        '<p class="note">' + t("كل الحصص بتبدأ في معادها. لو مش عضو، اختار حصة تجريبية وهنستقبلك.", "Every session starts on time. Not a member yet? Pick a trial session and we will meet you at the door.") + "</p>";
      return;
    }
    if (state.step === 2) {
      sheetTitle.textContent = state.mode === "plan" ? t("بياناتك", "Your details") : t("آخر خطوة", "One last step");
      var summary = "";
      if (state.mode === "plan") {
        var p = G.plans.filter(function (x) { return x.id === state.plan; })[0];
        summary = '<div class="summary"><div><span>' + t("الباقة", "Plan") + "</span><b>" + p[LANG] + "</b></div>" +
          "<div><span>" + t("المدة", "Length") + "</span><b>" + (LANG === "ar" ? p.perAr : p.perEn) + "</b></div></div>";
      } else {
        var s = state.session;
        var prog = G.programs[s.program];
        var coach = G.coaches.filter(function (c) { return c.id === s.coach; })[0];
        summary = '<div class="summary">' +
          "<div><span>" + t("الحصة", "Session") + "</span><b>" + prog[LANG] + "</b></div>" +
          "<div><span>" + t("المعاد", "Time") + "</span><b>" + sessionLabel(s) + "</b></div>" +
          "<div><span>" + t("الكابتن", "Coach") + "</span><b>" + (LANG === "ar" ? coach.nameAr : coach.nameEn) + "</b></div>" +
          "</div>";
      }
      sheetBody.innerHTML = summary +
        '<div class="field"><label>' + t("الاسم", "Name") + '</label><input id="fName" autocomplete="name" placeholder="' + t("اسمك", "Your name") + '" value="' + (state.name || "") + '"></div>' +
        '<div class="field"><label>' + t("الموبايل", "Mobile") + '</label><input id="fPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" value="' + (state.phone || "") + '"><span class="hint">' + t("بعد التأكيد هتبعت الحجز للجيم على الواتساب بضغطة.", "After you confirm, you send the booking to the gym on WhatsApp in one tap.") + "</span></div>" +
        '<div id="err" style="color:var(--red);font-size:13.5px;margin-bottom:10px;display:none"></div>' +
        '<button class="btn" id="confirmBtn">' + t("أكّد الحجز", "Confirm booking") + "</button>";
      document.getElementById("confirmBtn").addEventListener("click", confirmBooking);
      return;
    }
    stepMarks(3);
    sheetTitle.textContent = t("تم", "Done");
    var b = state.result;
    var rows = [];
    if (state.mode === "plan") {
      var pp = G.plans.filter(function (x) { return x.id === state.plan; })[0];
      rows.push([t("الباقة", "Plan"), pp[LANG]]);
    } else {
      var ss = state.session, cc = coachOf(ss);
      rows.push([t("الحصة", "Session"), G.programs[ss.program][LANG]]);
      rows.push([t("المعاد", "When"), b.when]);
      rows.push([t("الكابتن", "Coach"), LANG === "ar" ? cc.nameAr : cc.nameEn]);
    }
    rows.push([t("الاسم", "Name"), b.name]);
    rows.push([t("الموبايل", "Mobile"), b.phone]);
    sheetBody.innerHTML = '<div class="done"><div class="tick">✓</div>' +
      "<h3>" + (state.mode === "plan" ? t("طلبك محفوظ", "Request saved") : t("مكانك محجوز", "Your place is booked")) + "</h3>" +
      "<p>" + (state.mode === "plan"
        ? t("فاضل خطوة واحدة تودّي الطلب للجيم.", "One step left to send the request to the gym.")
        : t("حصتك " + b.when + ". تعالى قبل المعاد بـ10 دقايق.", "Your session is " + b.when + ". Come 10 minutes early.")) + "</p>" +
      '<div class="notice"><span aria-hidden="true">!</span><span>' +
        t("الحجز مش بيوصل الجيم غير لما تدوس الزرار ده. الخطوة دي هي اللي بتبعت الحجز للكابتن على الواتساب — متسيبها.",
          "Your booking only reaches the gym when you tap the button below. This is the step that sends it to the coach on WhatsApp, so do not skip it.") +
      "</span></div>" +
      '<a class="btn wa-big" id="sendWa" target="_blank" rel="noopener" href="' + b.wa + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.09c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.02.24-3.45-.72-2.94-1.16-4.8-4.2-4.94-4.4-.15-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.78-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.45.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .96.29.15.49.22.56.34.07.13.07.75-.17 1.43z"/></svg>' +
        t("ابعت الحجز للجيم على واتساب", "Send the booking to the gym on WhatsApp") +
      "</a>" +
      '<div class="detail">' +
        rows.map(function (r) { return "<div><span>" + r[0] + "</span><b>" + r[1] + "</b></div>"; }).join("") +
        '<div><span>' + t("كود الحجز", "Booking code") + '</span><b class="code-inline">' + b.code + "</b></div>" +
      "</div>" +
      '<p class="done-note">' + t("الكود ده هيتطلب منك على الباب.", "We ask for this code at the door.") + "</p>" +
      '<button class="btn ghost" id="closeDone" style="margin-top:14px;width:100%">' + t("تمام", "Close") + "</button></div>";
    document.getElementById("closeDone").addEventListener("click", closeSheet);
  }

  function confirmBooking() {
    var name = (document.getElementById("fName").value || "").trim();
    var phone = (document.getElementById("fPhone").value || "").replace(/\s|-/g, "");
    var err = document.getElementById("err");
    if (name.length < 2) { err.textContent = t("اكتب اسمك", "Please write your name"); err.style.display = "block"; return; }
    if (!/^01[0-9]{9}$/.test(phone)) { err.textContent = t("رقم الموبايل لازم 11 رقم ويبدأ بـ01", "The mobile number must be 11 digits and start with 01"); err.style.display = "block"; return; }
    var code = "SF-" + String(Math.floor(1000 + Math.random() * 8999));
    var rec = { code: code, name: name, phone: phone, kind: state.mode, at: new Date().toISOString() };
    var when = "", target = G.bookingWa, lines = [];
    if (state.mode === "plan") {
      var p = G.plans.filter(function (x) { return x.id === state.plan; })[0];
      rec.plan = p.id;
      lines.push(t("طلب اشتراك جديد — شيب فاكتوري جيم", "New membership request — Shape Factory Gym"));
      lines.push(t("الباقة: ", "Plan: ") + p[LANG]);
      lines.push(t("المدة: ", "Length: ") + (LANG === "ar" ? p.perAr : p.perEn));
    } else {
      var s = state.session;
      var prog = G.programs[s.program];
      var co = coachOf(s);
      rec.sessionId = s.id;
      rec.session = s;
      rec.coach = co.id;
      when = sessionLabel(s);
      target = co.wa; /* the coach running this session */
      lines.push(t("حجز حصة جديد — شيب فاكتوري جيم", "New session booking — Shape Factory Gym"));
      lines.push(t("الحصة: ", "Session: ") + prog[LANG]);
      lines.push(t("المعاد: ", "When: ") + when);
      lines.push(t("الكابتن: ", "Coach: ") + (LANG === "ar" ? co.nameAr : co.nameEn));
    }
    lines.push(t("الاسم: ", "Name: ") + name);
    lines.push(t("الموبايل: ", "Mobile: ") + phone);
    lines.push(t("كود الحجز: ", "Booking code: ") + code);
    rec.when = when;
    saveBooking(rec);
    state.result = {
      code: code, name: name, phone: phone, when: when,
      wa: "https://wa.me/" + target + "?text=" + encodeURIComponent(lines.join("\n"))
    };
    state.step = 3;
    drawStep();
    renderAll();
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-book],[data-session],[data-plan],[data-pick],[data-day]");
    if (!b) return;
    if (b.dataset.day !== undefined && b.classList.contains("tab")) {
      weekOffset = Number(b.dataset.day); renderWeek(); return;
    }
    if (b.dataset.session) {
      var s = findSession(b.dataset.session);
      if (!s) return;
      state = { mode: "session", session: s, plan: null, step: 2 };
      openSheet(); drawStep(); return;
    }
    if (b.dataset.plan) {
      state = { mode: "plan", session: null, plan: b.dataset.plan, step: 2 };
      openSheet(); drawStep(); return;
    }
    if (b.dataset.pick) {
      var sess = upcomingSessions(40).filter(function (x) { return x.id === b.dataset.pick; })[0];
      if (!sess) return;
      state.session = sess; state.mode = "session"; state.step = 2; drawStep(); return;
    }
    if (b.dataset.book) {
      state = { mode: "trial", session: null, plan: null, step: 1 };
      openSheet(); drawStep(); return;
    }
  });

  applyLang();
  setInterval(function () { renderHero(); renderToday(); }, 60000);
})();
