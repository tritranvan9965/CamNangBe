/* Cẩm nang bé: app một trang, JavaScript thuần, không build.
   Đọc content/manifest.json và các file bài, tính ngày tuổi của bé, hiện bài theo ngày.
   Ngày sinh chỉ lưu trong localStorage của trình duyệt. */
(function () {
  "use strict";

  var KEY_BABIES = "cam-nang-be-babies";
  var KEY_CURRENT = "cam-nang-be-current";
  // APP_VERSION: phải giống VERSION trong sw.js và số kiểm tra trong index.html.
  window.CAM_NANG_BE_APP = "v2";
  var THEME_KEY = document.documentElement.getAttribute("data-theme-key") || "cam-nang-be-theme";
  var MAX_DAY = 1094;
  var UPCOMING_DAYS = 14;
  var KIND_LABEL = { tip: "Nên làm", info: "Kiến thức", activity: "Trò chơi, bài tập", warning: "Dấu hiệu nguy hiểm" };

  var $app = document.getElementById("app");
  var S = {
    man: null, articles: [], byId: {}, sample: false, missing: [], errors: [],
    babies: [], current: null, q: "", lastHome: "#/"
  };

  /* ---------- tiện ích ---------- */
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* chế độ riêng tư */ } }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function fold(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
  }
  function safeUrl(u) { return typeof u === "string" && /^https?:\/\/[^\s]+$/i.test(u) ? u : null; }

  /* ---------- ngày tháng (tính theo lịch, không phụ thuộc múi giờ) ---------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function todayStr() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parseYMD(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    if (!m) return null;
    var y = +m[1], mo = +m[2], d = +m[3];
    var t = new Date(Date.UTC(y, mo - 1, d));
    if (t.getUTCFullYear() !== y || t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) return null;
    return { y: y, m: mo, d: d };
  }
  function dayNum(s) { var p = parseYMD(s); return p ? Math.round(Date.UTC(p.y, p.m - 1, p.d) / 86400000) : NaN; }
  function fromDayNum(n) { var t = new Date(n * 86400000); return t.getUTCFullYear() + "-" + pad(t.getUTCMonth() + 1) + "-" + pad(t.getUTCDate()); }
  function viDate(s) { var p = parseYMD(s); return p ? pad(p.d) + "/" + pad(p.m) + "/" + p.y : String(s || ""); }
  function ageDays(dob) { return dayNum(todayStr()) - dayNum(dob); }

  // "X tháng Y tuần" tính theo tháng lịch từ ngày sinh; dưới 1 tháng thì "X tuần Y ngày".
  function ageText(days, dob) {
    if (!dob) {
      var mm = Math.floor(days / 30.4375), ww = Math.floor((days - mm * 30.4375) / 7);
      return mm ? "khoảng " + mm + " tháng" + (ww ? " " + ww + " tuần" : "") : weeksText(days);
    }
    var b = parseYMD(dob), t = parseYMD(fromDayNum(dayNum(dob) + days));
    var months = (t.y - b.y) * 12 + (t.m - b.m);
    if (t.d < b.d) months--;
    if (months <= 0) return weeksText(days);
    var ay = b.y + Math.floor((b.m - 1 + months) / 12), am = (b.m - 1 + months) % 12;
    var last = new Date(Date.UTC(ay, am + 1, 0)).getUTCDate();
    var anchor = Math.round(Date.UTC(ay, am, Math.min(b.d, last)) / 86400000);
    var weeks = Math.floor((dayNum(dob) + days - anchor) / 7);
    return months + " tháng" + (weeks ? " " + weeks + " tuần" : "");
  }
  function weeksText(days) {
    if (days < 7) return days + " ngày";
    var w = Math.floor(days / 7), d = days % 7;
    return w + " tuần" + (d ? " " + d + " ngày" : "");
  }
  function rangeText(a, b) { return a === b ? "Ngày " + a : "Ngày " + a + "–" + b; }

  /* ---------- dữ liệu ---------- */
  function stageOf(day) {
    var st = S.man ? S.man.stages : [];
    for (var i = 0; i < st.length; i++) if (day >= st[i].from && day <= st[i].to) return st[i];
    return null;
  }
  function catName(id) {
    var c = S.man ? S.man.categories : [];
    for (var i = 0; i < c.length; i++) if (c[i].id === id) return c[i].name;
    return id;
  }

  function fetchJson(path) {
    return fetch(path, { cache: "no-cache" }).then(function (r) {
      if (r.status === 404) return { missing: true };
      if (!r.ok) throw new Error(path + ": HTTP " + r.status);
      return r.json().then(function (data) { return { data: data }; });
    });
  }

  function loadFiles(files) {
    return Promise.all(files.map(function (f) {
      return fetchJson("content/" + f).then(function (res) {
        if (res.missing) { S.missing.push(f); return []; }
        if (!Array.isArray(res.data)) { S.errors.push(f + " không phải mảng bài"); return []; }
        return res.data;
      }, function (err) { S.errors.push(f + ": " + err.message); return []; });
    })).then(function (lists) { return [].concat.apply([], lists); });
  }

  function addArticles(list) {
    list.forEach(function (a) {
      if (!a || typeof a.id !== "string" || typeof a.title !== "string" ||
          typeof a.day_from !== "number" || typeof a.day_to !== "number") {
        S.errors.push("Bỏ qua một bài thiếu id, tên hoặc khoảng ngày");
        return;
      }
      if (S.byId[a.id]) { S.errors.push("Trùng id: " + a.id); return; }
      a.points = Array.isArray(a.points) ? a.points : [];
      a.sources = Array.isArray(a.sources) ? a.sources : [];
      a._text = fold([a.title, a.summary, a.points.map(function (p) { return p && p.text; }).join(" ")].join(" "));
      S.byId[a.id] = a;
      S.articles.push(a);
    });
  }

  function loadContent() {
    var mau = /[?&]mau=(1|0)/.exec(location.search);
    return fetchJson("content/manifest.json").then(function (res) {
      if (res.missing || !res.data) throw new Error("Không tìm thấy content/manifest.json");
      S.man = res.data;
      var wantSample = mau && mau[1] === "1";
      return (wantSample ? Promise.resolve([]) : loadFiles(S.man.files || [])).then(function (real) {
        addArticles(real);
        if (wantSample || (!S.articles.length && !(mau && mau[1] === "0"))) {
          var before = S.missing.length;
          return loadFiles(S.man.sample_files || []).then(function (samples) {
            S.missing.length = before; // file mẫu thiếu thì không báo
            if (samples.length) { S.sample = true; addArticles(samples); }
          });
        }
      });
    });
  }

  /* ---------- bé ---------- */
  function loadBabies() {
    var raw = load(KEY_BABIES), list = [];
    try { list = JSON.parse(raw || "[]"); } catch (e) { list = []; }
    S.babies = (Array.isArray(list) ? list : []).filter(function (b) { return b && b.id && parseYMD(b.dob); });
    var cur = load(KEY_CURRENT);
    S.current = S.babies.some(function (b) { return b.id === cur; }) ? cur : (S.babies[0] ? S.babies[0].id : null);
  }
  function saveBabies() {
    store(KEY_BABIES, JSON.stringify(S.babies));
    store(KEY_CURRENT, S.current);
  }
  function currentBaby() {
    for (var i = 0; i < S.babies.length; i++) if (S.babies[i].id === S.current) return S.babies[i];
    return null;
  }
  function babyName(b) { return (b && b.name && b.name.trim()) || "Bé"; }

  /* ---------- tab ---------- */
  // 5 tab. Các tab nội dung gom nhóm bài (category) khi hiển thị, dữ liệu giữ nguyên 6 nhóm.
  // Nhóm nào chưa thuộc tab nào vẫn hiện ở Trang chủ.
  var TABS = [
    { id: "", name: "Trang chủ", cats: null, icon: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>' },
    { id: "cham-soc", name: "Chăm sóc", cats: ["cham-soc", "suc-khoe", "an-toan"], icon: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>' },
    { id: "dinh-duong", name: "Dinh dưỡng", cats: ["dinh-duong"], icon: '<path d="M10 3h4v3h-4zM8.5 6h7l1 3v10a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V9zM8 12h8"/>' },
    { id: "giao-duc", name: "Giáo dục", cats: ["phat-trien", "day-con"], icon: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>' }
  ];
  var SETTINGS_ICON = '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>';
  function tabById(id) {
    for (var i = 0; i < TABS.length; i++) if (TABS[i].id === id) return TABS[i];
    return null;
  }
  function tabOfCat(cat) {
    for (var i = 1; i < TABS.length; i++) if (TABS[i].cats.indexOf(cat) >= 0) return TABS[i];
    return TABS[0];
  }
  function inTab(tab, a) { return !tab.cats || tab.cats.indexOf(a.category) >= 0; }
  function tabHash(id, day) {
    if (!id) return day != null ? "#/ngay/" + day : "#/";
    return "#/" + id + (day != null ? "/ngay/" + day : "");
  }

  /* ---------- định tuyến ---------- */
  // #/ và #/ngay/N: Trang chủ. #/<tab> và #/<tab>/ngay/N: tab Chăm sóc, Dinh dưỡng, Giáo dục.
  // #/cai-dat: Cài đặt. #/bai/<id>: một bài. #/ve-nguon: trang Về nguồn.
  function parseRoute() {
    var h = location.hash || "#/";
    var m;
    if ((m = /^#\/bai\/(.+)$/.exec(h))) return { name: "bai", id: decodeURIComponent(m[1]) };
    if (h === "#/ve-nguon") return { name: "nguon" };
    if (h === "#/cai-dat") return { name: "caidat" };
    if ((m = /^#\/ngay\/(\d{1,4})$/.exec(h))) return { name: "home", tab: "", day: clamp(+m[1], 0, MAX_DAY) };
    if ((m = /^#\/([a-z-]+?)(?:\/ngay\/(\d{1,4}))?$/.exec(h)) && m[1] && tabById(m[1]))
      return { name: "home", tab: m[1], day: m[2] != null ? clamp(+m[2], 0, MAX_DAY) : null };
    return { name: "home", tab: "", day: null };
  }

  function svg(paths) {
    return '<svg class="ico" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + "</svg>";
  }
  function renderTabs(r) {
    var active = r.name === "home" ? r.tab : r.name === "bai" ? (S.byId[r.id] ? tabOfCat(S.byId[r.id].category).id : "") : "cai-dat";
    var keepDay = r.name === "home" ? r.day : null;
    function link(id, href, name, icon) {
      var on = id === active;
      return '<a class="tab' + (on ? " on" : "") + '" href="' + href + '" data-tab="' + (id || "trang-chu") + '"' +
        (on ? ' aria-current="page"' : "") + ">" + svg(icon) + "<span>" + esc(name) + "</span></a>";
    }
    document.getElementById("tabs").innerHTML = TABS.map(function (t) {
      return link(t.id, tabHash(t.id, keepDay), t.name, t.icon);
    }).join("") + link("cai-dat", "#/cai-dat", "Cài đặt", SETTINGS_ICON);
  }

  function render(isNav) {
    var r = parseRoute();
    renderTabs(r);
    if (r.name === "bai") renderArticle(r.id);
    else if (r.name === "nguon") renderAbout();
    else if (r.name === "caidat") renderSettings();
    else { S.lastHome = tabHash(r.tab, r.day); renderHome(tabById(r.tab), r.day); }
    if (isNav) { window.scrollTo(0, 0); try { $app.focus({ preventScroll: true }); } catch (e) { $app.focus(); } }
  }

  /* ---------- trang chính ---------- */
  function notices() {
    var h = "";
    if (S.sample) h += '<div class="banner warn"><b>Đang hiện bài MẪU</b>Nội dung chỉ là chữ giữ chỗ để thử giao diện, không phải thông tin nuôi con thật.</div>';
    if (!S.articles.length) h += '<div class="banner"><b>Chưa có bài</b>Thư mục content chưa có bài nào. Để thử giao diện, chạy <code>node tools/tao-mau.mjs</code> rồi tải lại trang.</div>';
    if (S.errors.length) h += '<div class="banner no"><b>Có lỗi khi đọc dữ liệu</b>' + S.errors.slice(0, 5).map(esc).join("<br>") + (S.errors.length > 5 ? "<br>…" : "") + "</div>";
    return h;
  }

  function renderWelcome(tab) {
    var stages = (S.man ? S.man.stages : []).map(function (s) {
      return '<a class="chip" href="' + tabHash(tab.id, s.from) + '">' + esc(s.name) + "</a>";
    }).join("");
    $app.innerHTML =
      '<div class="stack">' + notices() +
      '<div class="card empty" style="width:100%">' +
      '<span class="kick">Chào bố mẹ</span>' +
      "<h1>Bé hôm nay bao nhiêu ngày tuổi?</h1>" +
      '<p class="muted">Nhập ngày sinh để xem các bài hợp với ngày tuổi của bé. Ngày sinh chỉ lưu trên máy này.</p>' +
      '<button class="btn btn-primary" type="button" data-act="add-baby">Thêm bé</button>' +
      "</div>" +
      '<h2 class="sec-h">Hoặc xem ' + (tab.cats ? "mục " + esc(tab.name) + " " : "") + "theo giai đoạn</h2><div class=\"stages\">" + stages + "</div>" +
      "</div>";
  }

  function renderHome(tab, explicitDay) {
    var baby = currentBaby();
    if (!baby && explicitDay == null) return renderWelcome(tab);
    var todayAge = baby ? ageDays(baby.dob) : null;
    var day = explicitDay != null ? explicitDay : clamp(todayAge, 0, MAX_DAY);
    var inRange = baby && todayAge >= 0 && todayAge <= MAX_DAY;
    var isToday = inRange && (explicitDay == null || explicitDay === todayAge);
    var st = stageOf(day);

    var sel = "";
    if (S.babies.length > 1) {
      sel = '<label class="sr-only" for="babySel">Chọn bé</label><select id="babySel">' + S.babies.map(function (b) {
        return '<option value="' + esc(b.id) + '"' + (b.id === S.current ? " selected" : "") + ">" + esc(babyName(b)) + "</option>";
      }).join("") + "</select>";
    }
    var title, sub;
    if (isToday) {
      title = esc(babyName(baby)) + " hôm nay " + day + " ngày tuổi";
      sub = ageText(day, baby.dob);
    } else {
      title = "Đang xem " + day + " ngày tuổi";
      sub = ageText(day, baby && baby.dob) + (baby ? " · " + viDate(fromDayNum(dayNum(baby.dob) + day)) : "");
    }
    var extra = "";
    if (baby && todayAge < 0) extra = '<span class="viewing">Ngày sinh sau hôm nay, đang xem từ ngày 0.</span>';
    else if (baby && todayAge > MAX_DAY) extra = '<span class="viewing">' + esc(babyName(baby)) + " đã hơn 3 tuổi (" + todayAge + " ngày). Cẩm nang chỉ có đến 3 tuổi.</span>";
    var where = tab.cats ? "trong " + tab.name : "mọi bài";

    $app.innerHTML =
      '<div class="stack">' +
      '<section class="hero" aria-label="Ngày tuổi">' +
      '<div class="hero-card">' +
      (sel ? '<div class="hero-top">' + sel + "</div>" : "") +
      '<div class="hero-day">' + title + "<small>(" + esc(sub) + ")</small></div>" +
      (st ? '<span class="hero-stage">' + esc(st.name) + "</span>" : "") + extra +
      '<div class="hero-tools">' +
      '<button class="tbtn" type="button" data-act="week" data-d="-7"' + (day <= 0 ? " disabled" : "") + ">‹ Tuần trước</button>" +
      '<button class="tbtn" type="button" data-act="week" data-d="7"' + (day >= MAX_DAY ? " disabled" : "") + ">Tuần sau ›</button>" +
      '<span class="sep"></span>' +
      (inRange && !isToday ? '<button class="tbtn" type="button" data-act="today">Về hôm nay</button>' : "") +
      "</div></div></section>" +
      notices() +
      '<div class="search"><label class="sr-only" for="q">Tìm ' + esc(where) + "</label>" +
      '<input id="q" type="search" placeholder="Tìm ' + esc(where) + '" autocomplete="off" value="' + esc(S.q) + '">' +
      '<button class="clear" type="button" data-act="clear-q" aria-label="Xoá tìm kiếm"' + (S.q ? "" : " hidden") + ">×</button></div>" +
      '<div id="listArea" class="stack" style="width:100%"></div>' +
      "</div>";
    renderList(tab, day);
  }

  var HOME_PER_TAB = 3, HOME_UPCOMING = 6;
  function byLen(a, b) { return (a.day_to - a.day_from) - (b.day_to - b.day_from) || a.title.localeCompare(b.title, "vi"); }
  function arts(list, whenFn) {
    return '<div class="arts">' + list.map(function (a) { return card(a, whenFn ? whenFn(a) : null); }).join("") + "</div>";
  }

  function renderList(tab, day) {
    var area = document.getElementById("listArea");
    if (!area) return;
    var words = fold(S.q).split(/\s+/).filter(Boolean);
    function dist(a) { return day < a.day_from ? a.day_from - day : day > a.day_to ? day - a.day_to : 0; }
    function range(a) { return rangeText(a.day_from, a.day_to); }
    var h = "";

    if (words.length) {
      var hits = S.articles.filter(function (a) { return words.every(function (w) { return a._text.indexOf(w) >= 0; }); });
      var pool = hits.filter(function (a) { return inTab(tab, a); });
      pool.sort(function (a, b) { return dist(a) - dist(b) || a.title.localeCompare(b.title, "vi"); });
      // Ở tab nội dung: bài khớp ở tab khác thì gợi ý chuyển tab (giữ nguyên từ đang tìm).
      var links = !tab.cats ? "" : TABS.filter(function (t) { return t.cats && t !== tab; }).map(function (t) {
        var n = hits.filter(function (a) { return inTab(t, a); }).length;
        return n ? '<a class="chip" href="' + tabHash(t.id, parseRoute().day) + '">' + esc(t.name) + ' <span class="n">' + n + "</span></a>" : "";
      }).join("");
      h += '<div class="sec-h"><h2>Kết quả tìm “' + esc(S.q.trim()) + '”</h2><span class="note">' + pool.length + " bài</span></div>" +
        (pool.length ? arts(pool, range) : '<p class="muted">Không thấy bài nào khớp' + (tab.cats ? " trong " + esc(tab.name) : "") + ".</p>") +
        (links ? '<div class="stack other-hits" style="width:100%;gap:8px"><span class="note">Cũng có ở tab khác:</span><div class="chips">' + links + "</div></div>" : "");
      area.innerHTML = h;
      return;
    }

    var today = S.articles.filter(function (a) { return inTab(tab, a) && a.day_from <= day && day <= a.day_to; });
    if (!tab.cats) {
      // Trang chủ: mỗi tab nội dung vài bài cho ngày này, kèm link xem hết trong tab đó.
      TABS.forEach(function (t) {
        if (!t.cats) return;
        var list = today.filter(function (a) { return inTab(t, a); }).sort(byLen);
        h += '<section class="home-sec stack" style="width:100%"><div class="sec-h"><h2>' + esc(t.name) + "</h2>" +
          '<a class="linkbtn" href="' + tabHash(t.id, parseRoute().day) + '">' + (list.length ? "Xem cả " + list.length + " bài ›" : "Mở ›") + "</a></div>" +
          (list.length ? arts(list.slice(0, HOME_PER_TAB)) : '<p class="muted">Chưa có bài cho ngày này.</p>') + "</section>";
      });
      var rest = today.filter(function (a) { return tabOfCat(a.category) === TABS[0]; }).sort(byLen);
      if (rest.length) h += '<section class="home-sec stack" style="width:100%"><div class="sec-h"><h2>Bài khác</h2></div>' + arts(rest) + "</section>";
    } else if (tab.cats.length > 1) {
      // Tab gom nhiều nhóm: chia theo nhóm, có tiêu đề nhỏ.
      h += '<div class="sec-h"><h2>' + esc(tab.name) + " · ngày " + day + '</h2><span class="note">' + today.length + " bài</span></div>";
      tab.cats.forEach(function (c) {
        var list = today.filter(function (a) { return a.category === c; }).sort(byLen);
        if (list.length) h += '<h3 class="sub-h">' + esc(catName(c)) + ' <span class="note">' + list.length + "</span></h3>" + arts(list);
      });
      if (!today.length) h += '<p class="muted">Chưa có bài ' + esc(tab.name.toLowerCase()) + " cho ngày này.</p>";
    } else {
      today.sort(byLen);
      h += '<div class="sec-h"><h2>' + esc(tab.name) + " · ngày " + day + '</h2><span class="note">' + today.length + " bài</span></div>" +
        (today.length ? arts(today) : '<p class="muted">Chưa có bài ' + esc(tab.name.toLowerCase()) + " cho ngày này.</p>");
    }

    var up = S.articles.filter(function (a) {
      return inTab(tab, a) && a.day_from > day && a.day_from <= day + UPCOMING_DAYS;
    }).sort(function (a, b) { return a.day_from - b.day_from || a.title.localeCompare(b.title, "vi"); });
    if (!tab.cats) up = up.slice(0, HOME_UPCOMING);
    if (up.length) {
      h += '<section class="upcoming stack" style="width:100%"><div class="sec-h"><h2>Sắp tới</h2><span class="note">' + UPCOMING_DAYS / 7 + " tuần tới</span></div>" +
        arts(up, function (a) { return "Từ ngày " + a.day_from + " (còn " + (a.day_from - day) + " ngày)"; }) + "</section>";
    }
    area.innerHTML = h;
  }

  function statusPill(a) {
    if (a.status === "needs-review") return '<span class="pill warn">Cần xem lại</span>';
    if (a.status === "draft") return '<span class="pill">Bản nháp, chưa duyệt</span>';
    return "";
  }
  function card(a, when) {
    return '<a class="card card-link art-card" href="#/bai/' + encodeURIComponent(a.id) + '">' +
      '<div class="art-meta"><span class="pill cat cat-' + esc(a.category) + '">' + esc(catName(a.category)) + "</span>" + statusPill(a) +
      '<span class="when">' + esc(when || rangeText(a.day_from, a.day_to)) + "</span></div>" +
      "<h3>" + esc(a.title) + "</h3>" + (a.summary ? "<p>" + esc(a.summary) + "</p>" : "") + "</a>";
  }

  /* ---------- trang bài ---------- */
  function renderArticle(id) {
    var a = S.byId[id];
    if (!a) {
      $app.innerHTML = '<div class="stack"><a class="linkbtn back" href="' + esc(S.lastHome) + '">‹ Quay lại</a>' +
        '<div class="card empty" style="width:100%"><h1>Không tìm thấy bài</h1><p class="muted">Bài này có thể đã đổi tên hoặc bị xoá.</p></div></div>';
      return;
    }
    var srcIndex = {};
    a.sources.forEach(function (s, i) { if (s && s.id) srcIndex[s.id] = i + 1; });

    var pts = a.points.map(function (p, pi) {
      if (!p) return "";
      var kind = p.warning ? "warning" : (KIND_LABEL[p.kind] ? p.kind : "info");
      var cites = (Array.isArray(p.sources) ? p.sources : []).map(function (sid) {
        var n = srcIndex[sid];
        if (!n) return "";
        return '<button class="cite" type="button" data-act="cite" data-p="' + pi + '" data-n="' + n + '" aria-expanded="false" aria-controls="sc-' + pi + '" aria-label="Nguồn ' + n + '">' + n + "</button>";
      }).join("");
      return '<li class="pt k-' + kind + (kind === "warning" ? " warn" : "") + '">' +
        '<span class="kind">' + esc(KIND_LABEL[kind]) + "</span>" +
        '<p class="pt-text">' + esc(p.text) + ' <span class="cites">' + (cites || '<span class="pill warn">Thiếu nguồn</span>') + "</span></p>" +
        '<div class="src-card" id="sc-' + pi + '" hidden></div></li>';
    }).join("");

    var srcs = a.sources.map(function (s, i) {
      var url = safeUrl(s.url);
      return '<li id="nguon-' + (i + 1) + '"><span class="idx">' + (i + 1) + "</span>" +
        '<div class="body"><b>' + esc(s.publisher) + "</b>" + esc(s.title) +
        (s.locator ? "<span>Vị trí: " + esc(s.locator) + "</span>" : "") +
        (s.accessed ? "<span>Truy cập: " + esc(viDate(s.accessed)) + "</span>" : "") +
        (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(url) + " ↗</a>" : "<span>Thiếu link hợp lệ</span>") +
        "</div></li>";
    }).join("");

    $app.innerHTML =
      '<article class="stack">' +
      '<a class="linkbtn back" href="' + esc(S.lastHome) + '">‹ Quay lại</a>' +
      '<header class="art-head">' +
      '<div class="art-meta"><span class="pill cat cat-' + esc(a.category) + '">' + esc(catName(a.category)) + "</span>" +
      '<span class="when">' + esc(rangeText(a.day_from, a.day_to)) + " · " + esc(ageText(a.day_from)) + (a.day_to !== a.day_from ? " đến " + esc(ageText(a.day_to).replace(/^khoảng /, "")) : "") + "</span></div>" +
      "<h1>" + esc(a.title) + "</h1>" + (a.summary ? '<p class="lede">' + esc(a.summary) + "</p>" : "") + "</header>" +
      (S.sample && /^mau-/.test(a.id) ? '<div class="banner warn"><b>Bài MẪU</b>Chữ giữ chỗ để thử giao diện, không phải thông tin thật.</div>' : "") +
      (a.status === "draft" ? '<div class="banner warn"><b>Bản nháp, chưa duyệt</b>Bài chưa được duyệt nên có thể còn sai. Bấm số nguồn bên cạnh mỗi ý để kiểm tra.</div>' : "") +
      (a.status === "needs-review" ? '<div class="banner no"><b>Cần xem lại</b>Bài này có chỗ sai hoặc nguồn không mở được, đang chờ sửa.</div>' : "") +
      '<ol class="points">' + pts + "</ol>" +
      (a.note ? '<div class="banner"><b>Lưu ý về nguồn</b>' + esc(a.note) + "</div>" : "") +
      "<h2>Nguồn</h2>" +
      (srcs ? '<ol class="srcs">' + srcs + "</ol>" : '<p class="muted">Bài chưa có nguồn.</p>') +
      '<p class="note disclaimer">Nội dung chỉ mang tính tham khảo, không thay bác sĩ. Bé có dấu hiệu bất thường: đưa bé đi khám ngay.</p>' +
      "</article>";
    $app._article = a;
  }

  function toggleCite(btn) {
    var a = $app._article; if (!a) return;
    var pi = btn.getAttribute("data-p"), n = +btn.getAttribute("data-n");
    var box = document.getElementById("sc-" + pi);
    var wasOpen = btn.getAttribute("aria-expanded") === "true";
    [].forEach.call(btn.parentNode.querySelectorAll(".cite"), function (b) { b.setAttribute("aria-expanded", "false"); });
    if (wasOpen) { box.hidden = true; box.innerHTML = ""; return; }
    var s = a.sources[n - 1] || {}, url = safeUrl(s.url);
    box.innerHTML = '<span class="pub">[' + n + "] " + esc(s.publisher) + "</span><dl>" +
      "<dt>Tên</dt><dd>" + esc(s.title) + "</dd>" +
      (s.locator ? "<dt>Vị trí</dt><dd>" + esc(s.locator) + "</dd>" : "") +
      (s.accessed ? "<dt>Truy cập</dt><dd>" + esc(viDate(s.accessed)) + "</dd>" : "") +
      (s.language ? "<dt>Ngôn ngữ</dt><dd>" + (s.language === "en" ? "Tiếng Anh" : s.language === "vi" ? "Tiếng Việt" : esc(s.language)) + "</dd>" : "") +
      "</dl>" +
      '<div class="row">' + (url ? '<a class="btn btn-sm btn-primary open" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">Mở nguồn ↗</a>' : "<span class=\"note\">Thiếu link hợp lệ</span>") +
      '<button class="linkbtn" type="button" data-act="goto-src" data-n="' + n + '">Xem trong danh sách nguồn</button></div>';
    box.hidden = false;
    btn.setAttribute("aria-expanded", "true");
  }

  /* ---------- trang Về nguồn ---------- */
  function renderAbout() {
    var stages = (S.man ? S.man.stages : []).map(function (s) {
      return '<a class="chip" href="' + tabHash("", s.from) + '">' + esc(s.name) + ' <span class="n">' + s.from + "–" + s.to + "</span></a>";
    }).join("");
    $app.innerHTML =
      '<div class="prose">' +
      "<h1>Về nguồn</h1>" +
      '<p class="lede">Mỗi ý trong cẩm nang đều có nguồn bấm vào kiểm tra được. Không tìm được nguồn thì không viết ý đó.</p>' +
      '<div class="banner no"><b>Không thay bác sĩ</b>Nội dung chỉ mang tính tham khảo. Khi bé có dấu hiệu nguy hiểm hoặc bố mẹ lo lắng, hãy đưa bé đi khám ngay.</div>' +
      "<h2>Nguyên tắc</h2><ol>" +
      "<li>Mỗi ý gắn ít nhất một nguồn. Người viết phải mở và đọc trang nguồn rồi mới viết, bằng lời của mình.</li>" +
      "<li>Khi các nguồn nói khác nhau (ví dụ hướng dẫn Việt Nam và WHO), bài ghi cả hai và nói rõ khác chỗ nào.</li>" +
      "<li>Bài sai hoặc nguồn không mở được thì gắn nhãn “Cần xem lại”, không giấu.</li>" +
      "<li>Bài chưa được duyệt mang nhãn “Bản nháp, chưa duyệt”.</li></ol>" +
      "<h2>Nguồn được dùng</h2><ul>" +
      "<li>Bộ Y tế Việt Nam, Viện Dinh dưỡng Quốc gia, Chương trình Tiêm chủng mở rộng quốc gia, Bệnh viện Nhi Trung ương, Bệnh viện Nhi đồng 1 và 2, Hội Nhi khoa Việt Nam.</li>" +
      "<li>WHO, UNICEF.</li>" +
      "<li>CDC, AAP (HealthyChildren.org), NHS, Mayo Clinic, Raising Children Network, Zero to Three.</li>" +
      "<li>Sách chỉ dùng làm nguồn bổ trợ, ghi đủ tên sách, tác giả, năm và trang.</li></ul>" +
      "<p>Không dùng blog cá nhân, diễn đàn, bài quảng cáo sữa hay thực phẩm, bài không rõ tác giả hoặc cơ quan.</p>" +
      "<h2>Giai đoạn</h2><p class=\"note\">Ngày tuổi tính từ ngày sinh là ngày 0.</p><div class=\"stages\">" + stages + "</div>" +
      "<h2>Quyền riêng tư</h2><p>Ngày sinh và tên bé chỉ lưu trong trình duyệt trên máy này, không gửi đi đâu. Xoá bé trong ô “Sửa” sẽ xoá khỏi máy.</p>" +
      "</div>";
  }

  /* ---------- tab Cài đặt ---------- */
  function renderSettings() {
    var babies = S.babies.map(function (b) {
      var age = ageDays(b.dob), on = b.id === S.current;
      var ageTxt = age < 0 ? "chưa sinh" : age + " ngày tuổi (" + ageText(Math.min(age, 100000), b.dob) + ")";
      return '<li class="set-baby' + (on ? " on" : "") + '">' +
        '<div class="body"><b>' + esc(babyName(b)) + "</b><span>Sinh " + esc(viDate(b.dob)) + " · " + esc(ageTxt) + "</span></div>" +
        '<div class="acts">' +
        (on ? '<span class="pill cat">Đang xem</span>'
          : '<button class="tbtn" type="button" data-act="pick-baby" data-id="' + esc(b.id) + '">Xem bé này</button>') +
        '<button class="tbtn" type="button" data-act="edit-baby-id" data-id="' + esc(b.id) + '" aria-label="Sửa hoặc xoá ' + esc(babyName(b)) + '">Sửa</button>' +
        "</div></li>";
    }).join("");
    var th = getTheme();
    function themeBtn(v, label) {
      return '<button class="chip' + (th === v ? " on" : "") + '" type="button" data-act="theme" data-theme="' + v + '" aria-pressed="' + (th === v) + '">' + label + "</button>";
    }
    $app.innerHTML =
      '<div class="stack settings">' +
      "<h1>Cài đặt</h1>" +
      '<section class="card set-sec" aria-labelledby="setBaby"><h2 id="setBaby">Bé</h2>' +
      (babies ? '<ul class="set-babies">' + babies + "</ul>" : '<p class="muted">Chưa có bé nào. Thêm bé để app tính ngày tuổi và hiện bài hợp với bé.</p>') +
      '<button class="btn btn-primary" type="button" data-act="add-baby">+ Thêm bé</button>' +
      '<p class="note">Tên và ngày sinh chỉ lưu trong trình duyệt trên máy này, không gửi đi đâu. Muốn xoá bé, bấm “Sửa” rồi “Xoá bé này”.</p>' +
      "</section>" +
      '<section class="card set-sec" aria-labelledby="setTheme"><h2 id="setTheme">Giao diện</h2>' +
      '<div class="chips" role="group" aria-label="Màu nền">' + themeBtn("light", "☀ Nền sáng") + themeBtn("dark", "☾ Nền tối") + "</div>" +
      "</section>" +
      '<section class="card set-sec" aria-labelledby="setInfo"><h2 id="setInfo">Thông tin</h2>' +
      '<p>Cẩm nang hiện có ' + S.articles.length + " bài" + (S.sample ? " (bài MẪU để thử giao diện)" : "") + ".</p>" +
      '<a class="linkbtn" href="#/ve-nguon">Về nguồn và nguyên tắc viết bài ›</a>' +
      "</section>" +
      "</div>";
  }

  /* ---------- hộp thoại thêm / sửa bé ---------- */
  var modal = document.getElementById("babyModal");
  var form = document.getElementById("babyForm");
  var nameIn = document.getElementById("babyName");
  var dateIn = document.getElementById("babyDate");
  var msg = document.getElementById("babyMsg");
  var delBtn = document.getElementById("babyDelete");
  var editing = null, lastFocus = null;

  function openModal(id) {
    editing = id || null;
    var b = null;
    for (var i = 0; i < S.babies.length; i++) if (S.babies[i].id === editing) b = S.babies[i];
    document.getElementById("babyModalTitle").textContent = b ? "Sửa thông tin bé" : "Thêm bé";
    nameIn.value = b ? b.name || "" : "";
    dateIn.value = b ? b.dob : "";
    dateIn.max = todayStr();
    msg.textContent = "";
    document.getElementById("babyDateField").classList.remove("err");
    delBtn.hidden = !b;
    lastFocus = document.activeElement;
    modal.classList.add("open");
    setTimeout(function () { nameIn.focus(); }, 0);
  }
  function closeModal() {
    modal.classList.remove("open");
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) { /* bỏ qua */ }
  }
  function fieldError(t) {
    msg.textContent = t;
    document.getElementById("babyDateField").classList.add("err");
    dateIn.focus();
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var dob = dateIn.value;
    if (!dob) return fieldError("Nhập ngày sinh của bé.");
    if (!parseYMD(dob)) return fieldError("Ngày sinh không hợp lệ.");
    if (dayNum(dob) > dayNum(todayStr())) return fieldError("Ngày sinh không được sau hôm nay.");
    var name = nameIn.value.trim().slice(0, 40);
    if (editing) {
      S.babies.forEach(function (b) { if (b.id === editing) { b.name = name; b.dob = dob; } });
    } else {
      editing = "b" + Date.now().toString(36);
      S.babies.push({ id: editing, name: name, dob: dob });
      S.current = editing; // bé mới thêm thành bé đang xem
    }
    if (!S.current) S.current = editing;
    saveBabies();
    closeModal();
    afterBabyChange();
  });
  delBtn.addEventListener("click", function () {
    var b = currentBabyById(editing);
    if (!b) return;
    if (!window.confirm("Xoá " + babyName(b) + " khỏi máy này?")) return;
    S.babies = S.babies.filter(function (x) { return x.id !== editing; });
    if (S.current === editing) S.current = S.babies[0] ? S.babies[0].id : null;
    saveBabies();
    closeModal();
    afterBabyChange();
  });
  // Đang ở Cài đặt thì ở lại Cài đặt; ở chỗ khác thì về bài hôm nay của nhóm đang chọn.
  function afterBabyChange() {
    var r = parseRoute();
    if (r.name === "caidat") return render(false);
    var h = tabHash(r.name === "home" ? r.tab : "", null);
    if (location.hash !== h) location.hash = h; else render(false);
  }
  function currentBabyById(id) { for (var i = 0; i < S.babies.length; i++) if (S.babies[i].id === id) return S.babies[i]; return null; }
  modal.addEventListener("click", function (e) {
    if (e.target === modal || (e.target.closest && e.target.closest("[data-close]"))) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  /* ---------- sự kiện trong trang ---------- */
  $app.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!t) return;
    var act = t.getAttribute("data-act"), r = parseRoute();
    if (act === "add-baby") openModal(null);
    else if (act === "edit-baby") openModal(S.current);
    else if (act === "week") {
      var baby = currentBaby();
      var base = r.day != null ? r.day : (baby ? clamp(ageDays(baby.dob), 0, MAX_DAY) : 0);
      location.hash = tabHash(r.tab, clamp(base + +t.getAttribute("data-d"), 0, MAX_DAY));
    } else if (act === "today") location.hash = tabHash(r.tab, null);
    else if (act === "clear-q") { S.q = ""; var q = document.getElementById("q"); q.value = ""; t.hidden = true; q.focus(); renderList(curTab(), currentDay()); }
    else if (act === "pick-baby") { S.current = t.getAttribute("data-id"); saveBabies(); render(false); }
    else if (act === "edit-baby-id") openModal(t.getAttribute("data-id"));
    else if (act === "theme") { setTheme(t.getAttribute("data-theme")); render(false); }
    else if (act === "cite") toggleCite(t);
    else if (act === "goto-src") {
      var li = document.getElementById("nguon-" + t.getAttribute("data-n"));
      if (li) {
        li.scrollIntoView({ behavior: "smooth", block: "center" });
        li.classList.add("flash");
        setTimeout(function () { li.classList.remove("flash"); }, 1600);
      }
    }
  });
  $app.addEventListener("input", function (e) {
    if (e.target.id !== "q") return;
    S.q = e.target.value;
    var clr = $app.querySelector("[data-act=clear-q]");
    if (clr) clr.hidden = !S.q;
    renderList(curTab(), currentDay());
  });
  $app.addEventListener("change", function (e) {
    if (e.target.id !== "babySel") return;
    S.current = e.target.value;
    saveBabies();
    afterBabyChange();
  });
  function curTab() { var r = parseRoute(); return tabById(r.name === "home" ? r.tab : "") || TABS[0]; }
  function currentDay() {
    var r = parseRoute(), b = currentBaby();
    return r.day != null ? r.day : (b ? clamp(ageDays(b.dob), 0, MAX_DAY) : 0);
  }

  /* ---------- giao diện sáng / tối (chọn trong tab Cài đặt) ---------- */
  function getTheme() { return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
  function setTheme(t) {
    t = t === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    store(THEME_KEY, t);
  }

  /* ---------- khởi động ---------- */
  window.addEventListener("hashchange", function () { render(true); });
  loadBabies();
  loadContent().then(function () { render(false); }, function (err) {
    var fileHint = location.protocol === "file:" ? " Hãy mở app qua một máy chủ web (ví dụ <code>npx http-server</code>) vì trình duyệt không cho đọc file khi mở thẳng index.html." : "";
    $app.innerHTML = '<div class="banner no"><b>Không tải được dữ liệu</b>' + esc(err.message) + "." + fileHint + "</div>";
  });

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function (e) { console.warn("Không đăng ký được service worker:", e); });
    });
  }
})();
