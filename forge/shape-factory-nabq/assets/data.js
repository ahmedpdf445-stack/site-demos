/* Shape Factory Gym — site data.
   Every fact about the gym below comes from the gym's own published pages
   (Facebook page, Google business listing). Nothing is invented except the
   demo schedule and the seeded members, which are marked as such. */

window.SF = (function () {
  const GYM = {
    slug: "shape-factory-nabq",
    nameAr: "شيب فاكتوري جيم",
    nameEn: "Shape Factory Gym",
    nickAr: "المصنع",
    tagAr: "حديد، لياقة، تخسيس — في قلب نبق",
    tagEn: "Weights, fitness and fat loss in the heart of Nabq",
    cityAr: "شرم الشيخ",
    cityEn: "Sharm El-Sheikh",
    areaAr: "نبق — العرب سات",
    areaEn: "Nabq, Al-Arab Sat",
    addressAr:
      "نبق، العرب سات، بجوار فرن العيش، أعلى شركة سمير عبدالله للزجاج — مدخل الجيم من عند معصرة القب، شرم الشيخ",
    addressEn:
      "Nabq, Al-Arab Sat, next to Al-Aish bakery, above Samir Abdallah Glass Co. — gym entrance by the Al-Qub olive press, Sharm El-Sheikh",
    email: "zazo.zazo57@yahoo.com",
    fbUrl: "https://www.facebook.com/people/Shape-Factory-gym/100064211317610/",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Shape+factory+gym&query_place_id=ChIJbfMw3lJNUxQRcJCCm73cTPU",
    lat: 28.0334375,
    lng: 34.4315625,
    rating: 4.4,
    reviews: 19,
    followers: "2.6K",
    /* صور الجيم نفسها، من صفحة الجيم على فيسبوك: صورة الغلاف وقصص الأعضاء */
    gallery: [
      { src: "assets/img/cover.jpg", capAr: "صالة المصنع في نبق", capEn: "The floor in Nabq" },
      { src: "assets/img/story-1.jpg", capAr: "من قصص الأعضاء", capEn: "A member's story" },
      { src: "assets/img/story-2.jpg", capAr: "من قصص الأعضاء", capEn: "A member's story" },
      { src: "assets/img/story-3.jpg", capAr: "من قصص الأعضاء", capEn: "A member's story" },
      { src: "assets/img/story-4.jpg", capAr: "من قصص الأعضاء", capEn: "A member's story" },
      { src: "assets/img/story-5.jpg", capAr: "من قصص الأعضاء", capEn: "A member's story" },
      { src: "assets/img/story-6.jpg", capAr: "من قصص الأعضاء", capEn: "A member's story" },
      { src: "assets/img/story-7.jpg", capAr: "من قصص الأعضاء", capEn: "A member's story" }
    ],
    coaches: [
      {
        id: "ahmed",
        nameAr: "كابتن أحمد سلامه",
        nameEn: "Coach Ahmed Salama",
        phone: "01004290565",
        wa: "201004290565",
        roleAr: "كمال أجسام وتضخيم",
        roleEn: "Bodybuilding and mass",
        sinceAr: "من أول يوم في المصنع",
        sinceEn: "Here since day one",
        bioAr:
          "بيشتغل على التضخيم ورفع الأوزان الثقيلة، وبيحدد البرنامج والتغذية لكل بطل بيبدأ من الصفر.",
        bioEn:
          "Mass building and heavy lifting. He writes the programme and the nutrition plan for every member starting from zero.",
        programs: ["iron"],
      },
      {
        id: "zizo",
        nameAr: "كابتن زيزو خليفه",
        nameEn: "Coach Zizo Khalifa",
        phone: "01064335492",
        wa: "201064335492",
        roleAr: "لياقة وتخسيس",
        roleEn: "Fitness and fat loss",
        sinceAr: "من أول يوم في المصنع",
        sinceEn: "Here since day one",
        bioAr:
          "مسؤول حصص اللياقة والتخسيس والكارديو، وبيتابع الوزن والتزام الأعضاء أسبوع بأسبوع.",
        bioEn:
          "Runs the fitness, fat-loss and cardio sessions, and tracks members' weight and attendance week by week.",
        programs: ["fit", "cardio"],
      },
    ],
    /* Published opening hours: 10:30 to 12:30 after midnight, every day except
       Friday, which opens at 14:00. The listing shows "12:30" without am/pm. */
    hours: {
      0: { open: "10:30", close: "00:30" }, // Sunday
      1: { open: "10:30", close: "00:30" },
      2: { open: "10:30", close: "00:30" },
      3: { open: "10:30", close: "00:30" },
      4: { open: "10:30", close: "00:30" },
      5: { open: "14:00", close: "00:30" }, // Friday
      6: { open: "10:30", close: "00:30" }, // Saturday
    },
    programs: {
      iron: {
        ar: "حديد وأوزان",
        en: "Weights",
        noteAr: "أوزان حرة وأجهزة، برنامج لكل مستوى",
        noteEn: "Free weights and machines, programmed for every level",
      },
      fit: {
        ar: "لياقة وتخسيس",
        en: "Fitness and fat loss",
        noteAr: "كارديو ودوائر تدريب وشد الجسم",
        noteEn: "Cardio, circuits and toning",
      },
      pt: {
        ar: "تمرين شخصي",
        en: "Personal training",
        noteAr: "كابتن واحد معاك، برنامج وتغذية",
        noteEn: "One coach with you, programme and nutrition",
      },
      cardio: {
        ar: "كارديو",
        en: "Cardio",
        noteAr: "مشاية ودراجة ومنطقة حديد مفتوحة",
        noteEn: "Treadmill, bike and open floor",
      },
    },
    /* Documented offer from the gym's own posts: three months with 20% off,
       a free personal session, a free coach consultation and online follow-up. */
    plans: [
      {
        id: "monthly",
        ar: "اشتراك شهر",
        en: "One month",
        perAr: "شهر",
        perEn: "month",
        badgeAr: "",
        badgeEn: "",
        itemsAr: [
          "دخول حر طول مواعيد العمل",
          "أجهزة وأوزان حرة وكارديو",
          "برنامج تدريب من الكابتن",
        ],
        itemsEn: [
          "Open access during opening hours",
          "Machines, free weights and cardio",
          "A training programme from the coach",
        ],
      },
      {
        id: "quarter",
        ar: "اشتراك ٣ شهور",
        en: "Three months",
        perAr: "٣ شهور",
        perEn: "3 months",
        badgeAr: "عرض المصنع",
        badgeEn: "Factory offer",
        itemsAr: [
          "خصم ٢٠٪ على الاشتراك",
          "حصة تدريب شخصية مجانية",
          "استشارة مجانية مع الكابتن",
          "متابعة أونلاين على الواتساب",
        ],
        itemsEn: [
          "20% off the subscription",
          "One free personal training session",
          "A free consultation with the coach",
          "Online follow-up on WhatsApp",
        ],
      },
      {
        id: "personal",
        ar: "باقة تمرين شخصي",
        en: "Personal training pack",
        perAr: "٨ حصص",
        perEn: "8 sessions",
        badgeAr: "",
        badgeEn: "",
        itemsAr: [
          "٨ حصص فردية مع كابتن",
          "برنامج تغذية مكتوب",
          "قياس ومتابعة كل أسبوع",
        ],
        itemsEn: [
          "Eight one-to-one sessions with a coach",
          "A written nutrition plan",
          "Weekly measurements and follow-up",
        ],
      },
    ],
  };

  /* Demo timetable. The gym does not publish a class timetable, so this is a
     realistic week built from its real hours, its two coaches and the three
     things it actually trains: weights, fitness/fat loss and personal training. */
  const WEEK = {
    6: [ // Saturday
      ["11:00", "12:30", "iron", "ahmed", 18, 13],
      ["17:00", "18:30", "fit", "zizo", 16, 16],
      ["19:00", "20:30", "pt", "ahmed", 4, 3],
      ["22:00", "23:30", "iron", "zizo", 18, 10],
    ],
    0: [ // Sunday
      ["11:00", "12:30", "iron", "zizo", 18, 9],
      ["17:00", "18:30", "fit", "zizo", 16, 14],
      ["19:00", "20:30", "pt", "ahmed", 4, 4],
      ["22:00", "23:30", "iron", "ahmed", 18, 12],
    ],
    1: [ // Monday
      ["11:00", "12:30", "iron", "ahmed", 18, 15],
      ["17:00", "18:30", "fit", "zizo", 16, 11],
      ["19:00", "20:30", "pt", "zizo", 4, 2],
      ["22:00", "23:30", "iron", "zizo", 18, 16],
    ],
    2: [ // Tuesday
      ["11:00", "12:30", "iron", "zizo", 18, 8],
      ["17:00", "18:30", "fit", "zizo", 16, 13],
      ["19:00", "20:30", "pt", "ahmed", 4, 1],
      ["22:00", "23:30", "iron", "ahmed", 18, 14],
    ],
    3: [ // Wednesday
      ["11:00", "12:30", "iron", "ahmed", 18, 11],
      ["17:00", "18:30", "fit", "zizo", 16, 15],
      ["19:00", "20:30", "pt", "ahmed", 4, 3],
      ["22:00", "23:30", "iron", "zizo", 18, 7],
    ],
    4: [ // Thursday
      ["11:00", "12:30", "iron", "zizo", 18, 16],
      ["17:00", "18:30", "fit", "zizo", 16, 12],
      ["19:00", "20:30", "pt", "ahmed", 4, 4],
      ["22:00", "23:30", "iron", "ahmed", 18, 17],
    ],
    5: [ // Friday
      ["15:00", "16:30", "fit", "zizo", 16, 12],
      ["17:30", "19:00", "iron", "ahmed", 18, 15],
      ["20:00", "21:30", "pt", "zizo", 4, 2],
      ["22:00", "23:30", "iron", "ahmed", 18, 8],
    ],
  };

  const NAMES = [
    ["محمد سيد", "01001234567"],
    ["أحمد فتحي", "01122334455"],
    ["مصطفى كامل", "01233445566"],
    ["كريم عبد الله", "01098765432"],
    ["يوسف حسن", "01155667788"],
    ["عمر شريف", "01277889900"],
    ["إسلام رجب", "01066778899"],
    ["هشام منير", "01188990011"],
    ["سيف الدين", "01299001122"],
    ["محمود عبده", "01011223344"],
    ["أدهم طارق", "01133445566"],
    ["زياد فؤاد", "01244556677"],
    ["مروان علي", "01055667788"],
    ["حسن الصياد", "01166778899"],
    ["طارق سليم", "01277889911"],
    ["بلال ماهر", "01088990022"],
    ["رامي نبيل", "01199001133"],
    ["شادي عادل", "01200112233"],
    ["نادر جمال", "01012345678"],
    ["فادي سمير", "01123456789"],
    ["مينا عاطف", "01234567890"],
    ["عمرو دياب", "01045678901"],
    ["سامح رشاد", "01156789012"],
    ["وليد صابر", "01267890123"],
  ];

  function seeded(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function sessionsFor(date) {
    const day = date.getDay();
    const rows = WEEK[day] || [];
    const key = dateKey(date);
    return rows.map(function (r, i) {
      const id = key + "-" + i;
      return {
        id: id,
        day: day,
        date: key,
        start: r[0],
        end: r[1],
        program: r[2],
        coach: r[3],
        cap: r[4],
        booked: r[5],
      };
    });
  }

  function rosterFor(session) {
    const rnd = seeded(
      session.id.split("").reduce(function (a, c) {
        return a + c.charCodeAt(0);
      }, 7) * 31
    );
    const pool = NAMES.slice();
    const out = [];
    for (let i = 0; i < session.booked; i++) {
      const pick = pool.splice(Math.floor(rnd() * pool.length), 1)[0];
      out.push({
        name: pick[0],
        phone: pick[1],
        kind: i === 0 ? "member" : rnd() > 0.72 ? "trial" : "member",
        checked: false,
      });
    }
    return out;
  }

  function dateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function minutes(hhmm) {
    const p = hhmm.split(":");
    return Number(p[0]) * 60 + Number(p[1]);
  }

  /* Opening state right now, in the gym's own timezone. */
  function openState(now) {
    const day = now.getDay();
    const h = GYM.hours[day];
    const cur = now.getHours() * 60 + now.getMinutes();
    const open = minutes(h.open);
    let close = minutes(h.close);
    if (close <= open) close += 24 * 60;
    let cur2 = cur;
    if (cur2 < open && close > 24 * 60) cur2 += 24 * 60;
    return {
      open: cur2 >= open && cur2 < close,
      opensAt: h.open,
      closesAt: h.close,
    };
  }

  return {
    GYM: GYM,
    WEEK: WEEK,
    sessionsFor: sessionsFor,
    rosterFor: rosterFor,
    dateKey: dateKey,
    openState: openState,
    minutes: minutes,
  };
})();
