/* Cẩm nang bé: app một trang, JavaScript thuần, không build.
   Đọc content/manifest.json và các file bài, tính ngày tuổi của bé, hiện bài theo ngày.
   Ngày sinh chỉ lưu trong localStorage của trình duyệt. */
(function () {
  "use strict";

  var KEY_BABIES = "cam-nang-be-babies";
  var KEY_CURRENT = "cam-nang-be-current";
  // APP_VERSION: phải giống VERSION trong sw.js và số kiểm tra trong index.html.
  window.CAM_NANG_BE_APP = "v4";
  var THEME_KEY = document.documentElement.getAttribute("data-theme-key") || "cam-nang-be-theme";
  var MAX_DAY = 1094;
  var UPCOMING_DAYS = 14;
  var KIND_LABEL = { tip: "Nên làm", info: "Kiến thức", activity: "Trò chơi, bài tập", warning: "Dấu hiệu nguy hiểm" };

  var $app = document.getElementById("app");
  var S = {
    man: null, articles: [], byId: {}, sample: false, missing: [], errors: [],
    babies: [], current: null, q: "", lastHome: "#/",
    kh: null, items: {}, itemList: [], srcList: [], srcById: {}, les: {}, refLes: {}, src: ""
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
  // #/hoc/<id>: một bài học trong lộ trình. #/khoa/<nguồn> và #/<tab>/khoa/<nguồn>: trọn khóa của một nguồn.
  function parseRoute() {
    var h = location.hash || "#/";
    var m;
    if ((m = /^#\/bai\/(.+)$/.exec(h))) return { name: "bai", id: decodeURIComponent(m[1]) };
    if ((m = /^#\/hoc\/(.+)$/.exec(h))) return { name: "hoc", id: decodeURIComponent(m[1]) };
    if ((m = /^#\/(?:([a-z-]+)\/)?khoa\/([a-z0-9-]+)$/.exec(h)) && (!m[1] || tabById(m[1])))
      return { name: "khoa", tab: m[1] || "", src: m[2] };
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
    var active = r.name === "home" ? r.tab : r.name === "bai" ? (S.byId[r.id] ? tabOfCat(S.byId[r.id].category).id : "") :
      r.name === "hoc" ? (S.les[r.id] ? S.les[r.id].t : "") : r.name === "khoa" ? (r.tab || "cai-dat") : "cai-dat";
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
    else if (r.name === "hoc") renderLesson(r.id);
    else if (r.name === "khoa") { S.lastHome = location.hash; renderCourse(r.src, r.tab); }
    else if (r.name === "nguon") renderAbout();
    else if (r.name === "caidat") renderSettings();
    else { S.lastHome = tabHash(r.tab, r.day); renderHome(tabById(r.tab), r.day); }
    if (isNav) { window.scrollTo(0, 0); try { $app.focus({ preventScroll: true }); } catch (e) { $app.focus(); } }
  }

  /* ---------- trang chính ---------- */
  // inTab: ở tab nội dung không hiện khung báo bài mẫu hay chưa có bài (đã ghi gọn ở phần bài theo ngày tuổi).
  function notices(inTab) {
    var h = "";
    if (S.sample && !inTab) h += '<div class="banner warn"><b>Đang hiện bài MẪU</b>Nội dung chỉ là chữ giữ chỗ để thử giao diện, không phải thông tin nuôi con thật.</div>';
    if (!S.articles.length && !inTab) h += '<div class="banner"><b>Chưa có bài</b>Thư mục content chưa có bài nào. Để thử giao diện, chạy <code>node tools/tao-mau.mjs</code> rồi tải lại trang.</div>';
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
    if (!baby && explicitDay == null && !tab.cats) return renderWelcome(tab);
    var todayAge = baby ? ageDays(baby.dob) : null;
    var day = explicitDay != null ? explicitDay : baby ? clamp(todayAge, 0, MAX_DAY) : null;
    var inRange = baby && todayAge >= 0 && todayAge <= MAX_DAY;
    var isToday = inRange && (explicitDay == null || explicitDay === todayAge);
    var st = day != null ? stageOf(day) : null;

    var sel = "";
    if (S.babies.length > 1) {
      sel = '<label class="sr-only" for="babySel">Chọn bé</label><select id="babySel">' + S.babies.map(function (b) {
        return '<option value="' + esc(b.id) + '"' + (b.id === S.current ? " selected" : "") + ">" + esc(babyName(b)) + "</option>";
      }).join("") + "</select>";
    }
    var title, sub;
    if (day == null) { title = ""; sub = ""; }
    else if (isToday) {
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

    var top;
    if (tab.cats) {
      // Tab nội dung: chỉ một dải ngắn thay cho khung lớn ở Trang chủ.
      top = '<section class="strip" aria-label="Ngày tuổi">' + (sel ? '<span class="strip-sel">' + sel + "</span>" : "") +
        (day == null
          ? '<span class="strip-day">Chưa có ngày sinh của bé</span><button class="tbtn" type="button" data-act="add-baby">Thêm bé</button>'
          : '<span class="strip-day"><b>' + (isToday ? esc(babyName(baby)) + " · " : "Đang xem ") + day + " ngày tuổi</b> <span>" + esc(ageText(day, baby && baby.dob)) + "</span></span>" +
            '<span class="strip-tools">' +
            (inRange && !isToday ? '<button class="tbtn" type="button" data-act="today">Hôm nay</button>' : "") +
            '<button class="tbtn" type="button" data-act="week" data-d="-7" aria-label="Tuần trước"' + (day <= 0 ? " disabled" : "") + ">‹</button>" +
            '<button class="tbtn" type="button" data-act="week" data-d="7" aria-label="Tuần sau"' + (day >= MAX_DAY ? " disabled" : "") + ">›</button></span>") +
        "</section>";
    } else top =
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
      "</div></div></section>";
    $app.innerHTML =
      '<div class="stack">' + top +
      notices(!!tab.cats) +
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
    var d0 = day == null ? 0 : day;
    function dist(a) { var day = d0; return day < a.day_from ? a.day_from - day : day > a.day_to ? day - a.day_to : 0; }
    function range(a) { return rangeText(a.day_from, a.day_to); }
    var h = "";

    if (words.length) {
      var lh = lessonHits(tab, words, d0);
      if (lh.length) h += '<div class="sec-h"><h2>Bài học khớp “' + esc(S.q.trim()) + '”</h2><span class="note">' + lh.length + " bài học</span></div>" +
        '<ol class="les-list card">' + lh.map(function (l) { return lessonRow(l, day, l._refs.length); }).join("") + "</ol>";
      var hits = S.articles.filter(function (a) { return words.every(function (w) { return a._text.indexOf(w) >= 0; }); });
      var pool = hits.filter(function (a) { return inTab(tab, a); });
      pool.sort(function (a, b) { return dist(a) - dist(b) || a.title.localeCompare(b.title, "vi"); });
      // Ở tab nội dung: bài khớp ở tab khác thì gợi ý chuyển tab (giữ nguyên từ đang tìm).
      var links = !tab.cats ? "" : TABS.filter(function (t) { return t.cats && t !== tab; }).map(function (t) {
        var n = hits.filter(function (a) { return inTab(t, a); }).length;
        return n ? '<a class="chip" href="' + tabHash(t.id, parseRoute().day) + '">' + esc(t.name) + ' <span class="n">' + n + "</span></a>" : "";
      }).join("");
      if (pool.length || !lh.length) h += '<div class="sec-h"><h2>' + (lh.length ? "Bài theo ngày tuổi" : "Kết quả tìm “" + esc(S.q.trim()) + "”") + '</h2><span class="note">' + pool.length + " bài</span></div>" +
        (pool.length ? arts(pool, range) : '<p class="muted">Không thấy bài nào khớp' + (tab.cats ? " trong " + esc(tab.name) : "") + ".</p>");
      h +=
        (links ? '<div class="stack other-hits" style="width:100%;gap:8px"><span class="note">Cũng có ở tab khác:</span><div class="chips">' + links + "</div></div>" : "");
      area.innerHTML = h;
      return;
    }

    if (tab.cats) h += pathHtml(tab, day);
    if (day == null) { area.innerHTML = h; return; }
    var today = S.articles.filter(function (a) { return inTab(tab, a) && a.day_from <= day && day <= a.day_to; });
    var mauNote = S.sample ? ' <span class="pill warn">Bài mẫu</span>' : "";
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
      h += '<div class="sec-h"><h2>Bài theo ngày tuổi · ngày ' + day + mauNote + '</h2><span class="note">' + today.length + " bài</span></div>";
      tab.cats.forEach(function (c) {
        var list = today.filter(function (a) { return a.category === c; }).sort(byLen);
        if (list.length) h += '<h3 class="sub-h">' + esc(catName(c)) + ' <span class="note">' + list.length + "</span></h3>" + arts(list);
      });
      if (!today.length) h += '<p class="muted">Chưa có bài ' + esc(tab.name.toLowerCase()) + " cho ngày này.</p>";
    } else {
      today.sort(byLen);
      h += '<div class="sec-h"><h2>Bài theo ngày tuổi · ngày ' + day + mauNote + '</h2><span class="note">' + today.length + " bài</span></div>" +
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
    if (a.status === "draft") return markHtml("cho-duyet");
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

  /* ---------- lộ trình học và học liệu (content/khung.json + content/hoc-lieu.json) ---------- */
  // khung.json: tab → chặng → bài học → mục; mỗi mục chứa mã học liệu "nguồn:mã".
  // hoc-lieu.json: danh sách học liệu từ các nguồn (video, ảnh, phần sách), sinh bởi tools/tao-hoc-lieu.mjs.
  var KEY_SRC = "cam-nang-be-nguon";
  var KIND_HL = { video: "Video", anh: "Ảnh", short: "Video ngắn", sach: "Sách" };
  function loadHoc() {
    return Promise.all([fetchJson("content/khung.json"), fetchJson("content/hoc-lieu.json")]).then(function (rs) {
      if (rs[0].missing || rs[1].missing) return;
      indexHoc(rs[0].data || {}, rs[1].data || {});
    }, function (err) { S.errors.push("Học liệu: " + err.message); });
  }
  function indexHoc(kh, hl) {
    S.kh = kh; S.items = {}; S.srcList = []; S.srcById = {}; S.les = {}; S.refLes = {};
    (Array.isArray(hl.sources) ? hl.sources : []).forEach(function (s) {
      if (s && s.id) { S.srcById[s.id] = s; S.srcList.push(s); }
    });
    S.itemList = (Array.isArray(hl.items) ? hl.items : []).filter(function (it) {
      if (!it || !it.ref || !S.srcById[it.src] || typeof it.title !== "string") return false;
      S.items[it.ref] = it;
      return true;
    });
    function keep(list) { return (Array.isArray(list) ? list : []).filter(function (r) { return S.items[r]; }); }
    (Array.isArray(kh.tabs) ? kh.tabs : []).forEach(function (t) {
      t.modules = Array.isArray(t.modules) ? t.modules : [];
      t.modules.forEach(function (m) {
        m.lessons = Array.isArray(m.lessons) ? m.lessons : [];
        m.lessons.forEach(function (l) {
          if (!l || !l.id || S.les[l.id]) return;
          l.sections = (Array.isArray(l.sections) ? l.sections : []).map(function (s) { return { title: s.title, items: keep(s.items) }; });
          l.more = keep(l.more);
          l.tags = Array.isArray(l.tags) ? l.tags : [];
          l.notes = Array.isArray(l.notes) ? l.notes : [];
          l._refs = [].concat.apply([], l.sections.map(function (s) { return s.items; })).concat(l.more);
          l._text = fold([l.title, l.ask].concat(l.sections.map(function (s) { return s.title; }), l._refs.map(function (r) { return S.items[r].title; })).join(" "));
          S.les[l.id] = { l: l, m: m, t: t.tab };
          l._refs.forEach(function (r) { (S.refLes[r] = S.refLes[r] || []).indexOf(l.id) < 0 && S.refLes[r].push(l.id); });
        });
      });
    });
    S.src = load(KEY_SRC) || "";
    if (!S.srcById[S.src]) S.src = "";
  }
  function khTab(id) {
    var ts = S.kh && Array.isArray(S.kh.tabs) ? S.kh.tabs : [];
    for (var i = 0; i < ts.length; i++) if (ts[i].tab === id) return ts[i];
    return null;
  }
  function tabLessons(kt) { return [].concat.apply([], kt.modules.map(function (m) { return m.lessons.filter(function (l) { return S.les[l.id] && S.les[l.id].l === l; }); })); }
  function bySrc(refs, src) { return src ? refs.filter(function (r) { return S.items[r].src === src; }) : refs; }
  function countBy(refs) {
    var c = {};
    refs.forEach(function (r) { var s = S.items[r].src; c[s] = (c[s] || 0) + 1; });
    return c;
  }
  // Nhãn duyệt nhỏ cho từng học liệu. Trạng thái ghi trong khung.json, mục "duyet": { "nguồn:mã": "da-duyet" }.
  // Học liệu không có trong "duyet" là chưa duyệt.
  var MARKS = {
    "cho-duyet": { icon: "!", name: "Chưa duyệt" },
    "da-duyet": { icon: "✓", name: "Tri đã duyệt" },
    "chuyen-gia": { icon: "★", name: "Chuyên gia đã duyệt" },
    "can-sua": { icon: "✎", name: "Cần sửa hoặc đối chiếu lại" },
    "khong-dung": { icon: "✕", name: "Không nên làm theo" }
  };
  function markOf(ref) { var m = S.kh && S.kh.duyet ? S.kh.duyet[ref] : null; return MARKS[m] ? m : "cho-duyet"; }
  function markHtml(m) {
    var k = MARKS[m] || MARKS["cho-duyet"];
    return '<span class="mark m-' + esc(m) + '" title="' + esc(k.name) + '" role="img" aria-label="' + esc(k.name) + '">' + k.icon + "</span>";
  }
  var FILTER_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16l-6 8v5l-4 2v-7z"/></svg>';

  // Khoảng ngày → chữ: 0–89 → "0–3 tháng", 730–1094 → "2–3 tuổi".
  function spanText(a, b) {
    function unit(d) {
      if (d < 56) return [Math.round(d / 7), "tuần"];
      var mo = Math.round(d / 30.4375);
      return mo >= 24 && mo % 12 === 0 ? [mo / 12, "tuổi"] : [mo, "tháng"];
    }
    if (a <= 0 && b >= MAX_DAY) return "0–3 tuổi";
    var y = unit(b + 1);
    if (a <= 0) return "0–" + y[0] + " " + y[1];
    var x = unit(a);
    return x[1] === y[1] ? x[0] + "–" + y[0] + " " + y[1] : x[0] + " " + x[1] + "–" + y[0] + " " + y[1];
  }
  function viewsText(n) {
    if (!n) return "";
    if (n >= 1e6) return (Math.round(n / 1e5) / 10).toString().replace(".", ",") + " triệu lượt xem";
    if (n >= 1e3) return Math.round(n / 1e3) + " nghìn lượt xem";
    return n + " lượt xem";
  }
  function srcLink(s) {
    var u = s && safeUrl(s.url);
    return u ? ' <a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(s.publisher) + (s.title ? ": " + esc(s.title) : "") + " ↗</a>" : "";
  }

  // Nút lọc theo nguồn: bấm mới mở danh sách nguồn. counts: số học liệu mỗi nguồn trong phạm vi đang xem.
  // extra: chữ hoặc link đặt cạnh nút.
  function srcFilter(counts, total, extra) {
    var cur = S.srcById[S.src];
    function opt(id, name, n) {
      var on = (S.src || "") === id;
      return '<button class="filt-opt' + (on ? " on" : "") + '" type="button" data-act="src" data-src="' + esc(id) + '" aria-pressed="' + on + '">' +
        '<span>' + esc(name) + '</span><span class="n">' + n + "</span></button>";
    }
    var opts = opt("", "Tất cả nguồn", total);
    S.srcList.forEach(function (s) {
      var n = counts[s.id] || 0;
      if (n || S.src === s.id) opts += opt(s.id, s.short, n);
    });
    return '<div class="filt-row"><details class="filt"><summary class="tbtn' + (cur ? " on" : "") + '">' + FILTER_ICON +
      "<span>" + (cur ? esc(cur.short) : "Lọc theo nguồn") + "</span></summary>" +
      '<div class="filt-pop" role="group" aria-label="Lọc theo nguồn">' + opts + "</div></details>" + (extra || "") + "</div>";
  }

  function lessonRow(l, day, n) {
    var fit = day != null && l.day_from <= day && day <= l.day_to;
    return '<li><a class="les-row' + (fit ? " fit" : "") + '" href="#/hoc/' + encodeURIComponent(l.id) + '">' +
      '<span class="les-t">' + esc(l.title) + "</span>" +
      '<span class="les-m">' + esc(spanText(l.day_from, l.day_to)) + " · " + (n ? n + " học liệu" : "chưa có học liệu") +
      (l.tags.indexOf("me") >= 0 ? ' · <span class="pill tag-me">mẹ</span>' : "") +
      (fit ? ' · <span class="pill ok">Hợp tuổi</span>' : "") + "</span></a></li>";
  }

  // Lộ trình học trong một tab nội dung.
  function pathHtml(tab, day) {
    var kt = khTab(tab.id);
    if (!kt) return "";
    var all = [].concat.apply([], tabLessons(kt).map(function (l) { return l._refs; }));
    var uniq = all.filter(function (r, i) { return all.indexOf(r) === i; });
    var src = S.src, shown = 0, nItems = bySrc(uniq, src).length;
    var mods = kt.modules.map(function (m, mi) {
      var rows = m.lessons.map(function (l) {
        var n = bySrc(l._refs, src).length;
        if (src && !n) return "";
        shown++;
        return lessonRow(l, day, n);
      }).join("");
      if (!rows) return "";
      return '<section class="card mod"><div class="mod-h"><span class="kick">Chặng ' + (mi + 1) + "</span><h3>" + esc(m.title) + "</h3>" +
        (m.intro ? '<p class="note">' + esc(m.intro) + "</p>" : "") + '</div><ol class="les-list">' + rows + "</ol></section>";
    }).join("");
    var s = S.srcById[src];
    return '<section class="path stack" style="width:100%" aria-label="Lộ trình học">' +
      '<div class="sec-h"><h2>Lộ trình học</h2><span class="note">' + shown + " bài · " + nItems + " học liệu</span></div>" +
      srcFilter(countBy(uniq), uniq.length,
        s ? '<a class="linkbtn" href="#/' + esc(tab.id) + "/khoa/" + esc(s.id) + '">Xem trọn khóa ' + esc(s.short) + " ›</a>" : "") +
      (mods || '<p class="muted">Nguồn này chưa có học liệu trong ' + esc(tab.name) + ".</p>") +
      "</section>";
  }

  // Bài học khớp từ tìm kiếm (trong một tab, hoặc mọi tab ở Trang chủ).
  function lessonHits(tab, words, day) {
    if (!S.kh) return [];
    return Object.keys(S.les).map(function (id) { return S.les[id]; }).filter(function (x) {
      return (!tab.cats || x.t === tab.id) && words.every(function (w) { return x.l._text.indexOf(w) >= 0; });
    }).map(function (x) { return x.l; }).sort(function (a, b) {
      function dist(l) { return day < l.day_from ? l.day_from - day : day > l.day_to ? day - l.day_to : 0; }
      return dist(a) - dist(b);
    });
  }

  function itemHtml(ref, opts) {
    var it = S.items[ref], s = S.srcById[it.src], url = safeUrl(it.url);
    var meta = [];
    if (it.code) meta.push(it.code + (it.pages ? ", trang " + it.pages : ""));
    if (it.date) meta.push(viDate(it.date));
    else if (it.date_est) meta.push(/^khoảng/.test(it.date_est) ? it.date_est : "khoảng " + it.date_est);
    if (it.dur) meta.push(it.dur === "Short" ? "video ngắn" : it.dur);
    if (it.views) meta.push(viewsText(it.views));
    var note = S.kh && S.kh.item_notes ? S.kh.item_notes[ref] : null;
    var inLes = opts && opts.lessons ? (S.refLes[ref] || []).filter(function (id) { return !opts.tab || S.les[id].t === opts.tab; }) : [];
    var unused = opts && opts.lessons && S.kh && S.kh.not_used ? S.kh.not_used[ref] : null;
    return '<li class="hl' + (it.flag === "khong-hop" ? " off" : "") + '">' +
      '<div class="hl-meta"><span class="pill src src-' + esc(it.src) + '">' + esc(s.short) + "</span>" +
      '<span class="pill">' + esc(KIND_HL[it.kind] || it.kind) + "</span>" +
      (it.me ? '<span class="pill tag-me">mẹ</span>' : "") +
      (it.flag && it.flag !== "dung-duoc" ? '<span class="pill ' + (it.flag === "khong-hop" ? "no" : "warn") + '">' + esc(it.flag_text || it.flag) + "</span>" : "") +
      (meta.length ? '<span class="when">' + esc(meta.join(" · ")) + "</span>" : "") + "</div>" +
      '<div class="hl-tr">' + markHtml(markOf(ref)) +
      (url ? '<a class="hl-t" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(it.title) + ' <span aria-hidden="true">↗</span></a>'
        : '<span class="hl-t">' + esc(it.title) + "</span>") + "</div>" +
      (it.flag_note || note ? '<details class="hl-more"><summary>Lưu ý theo khuyến cáo hiện nay</summary>' +
        (it.flag_note ? '<p class="hl-note">' + esc(it.flag_note) + (it.flag_src ? '<span class="hl-src">Nguồn:' + srcLink(it.flag_src) + "</span>" : "") + "</p>" : "") +
        (note ? '<p class="hl-note warn">' + esc(note.text) + (note.src ? '<span class="hl-src">Nguồn:' + srcLink(note.src) + "</span>" : "") + "</p>" : "") +
        "</details>" : "") +
      (inLes.length ? '<p class="hl-in">Trong bài: ' + inLes.map(function (id) { return '<a href="#/hoc/' + encodeURIComponent(id) + '">' + esc(S.les[id].l.title) + "</a>"; }).join(", ") + "</p>" : "") +
      (unused ? '<p class="hl-in">Không dùng: ' + esc(unused) + "</p>" : "") +
      (opts && opts.lessons && !inLes.length && !unused ? '<p class="hl-in">Chưa xếp vào bài nào.</p>' : "") +
      "</li>";
  }
  function itemList(refs, opts) { return '<ol class="hls">' + refs.map(function (r) { return itemHtml(r, opts); }).join("") + "</ol>"; }

  /* ---------- trang bài học ---------- */
  function renderLesson(id) {
    var x = S.les[id];
    if (!x) {
      $app.innerHTML = '<div class="stack"><a class="linkbtn back" href="' + esc(S.lastHome) + '">‹ Quay lại</a>' +
        '<div class="card empty" style="width:100%"><h1>Không tìm thấy bài học</h1><p class="muted">Bài học này có thể đã đổi tên hoặc bị xoá.</p></div></div>';
      return;
    }
    var l = x.l, tab = tabById(x.t) || TABS[0], src = S.src;
    // Lưu ý an toàn của bài: gọn trong một dòng, bấm mới mở.
    var notes = l.notes.length ? '<details class="les-notes"><summary>Lưu ý theo khuyến cáo hiện nay</summary>' + l.notes.map(function (n) {
      return '<p class="hl-note' + (n.kind === "warn" ? " warn" : "") + '">' + esc(n.text) +
        (n.src ? '<span class="hl-src">Nguồn:' + srcLink(n.src) + "</span>" : "") + "</p>";
    }).join("") + "</details>" : "";
    var secs = l.sections.map(function (s, i) {
      var refs = bySrc(s.items, src);
      return '<section class="les-sec stack" style="width:100%"><h2><span class="idx">' + (i + 1) + "</span>" + esc(s.title) + "</h2>" +
        (refs.length ? itemList(refs) : '<p class="muted">' + (src && s.items.length ? "Nguồn đang chọn không có học liệu cho mục này." : "Chưa có học liệu cho mục này.") + "</p>") + "</section>";
    }).join("");
    var more = bySrc(l.more, src);
    $app.innerHTML =
      '<article class="stack">' +
      '<a class="linkbtn back" href="' + esc(S.lastHome) + '">‹ Quay lại</a>' +
      '<header class="art-head">' +
      '<div class="art-meta"><span class="pill cat">' + esc(tab.name) + '</span><span class="pill cat cat-' + esc(l.category) + '">' + esc(catName(l.category)) + "</span>" +
      (l.tags.indexOf("me") >= 0 ? '<span class="pill tag-me">mẹ</span>' : "") +
      '<span class="when">' + esc(spanText(l.day_from, l.day_to)) + " · " + esc(x.m.title) + "</span></div>" +
      "<h1>" + esc(l.title) + "</h1>" + (l.ask ? '<p class="lede">' + esc(l.ask) + "</p>" : "") + "</header>" +
      notes +
      (l._refs.length ? srcFilter(countBy(l._refs), l._refs.length) : "") +
      secs +
      (more.length ? '<section class="les-sec stack" style="width:100%"><h2>Đọc thêm từ sách</h2>' + itemList(more) + "</section>" : "") +
      '<p class="note disclaimer">Nội dung chỉ mang tính tham khảo, không thay bác sĩ. Bé có dấu hiệu bất thường: đưa bé đi khám ngay.</p>' +
      "</article>";
  }

  /* ---------- trang trọn khóa của một nguồn ---------- */
  function renderCourse(srcId, tabId) {
    var s = S.srcById[srcId], tab = tabId ? tabById(tabId) : null;
    if (!s) {
      $app.innerHTML = '<div class="stack"><a class="linkbtn back" href="' + esc(S.lastHome) + '">‹ Quay lại</a>' +
        '<div class="card empty" style="width:100%"><h1>Không tìm thấy nguồn</h1></div></div>';
      return;
    }
    var mine = S.itemList.filter(function (it) { return it.src === srcId; }).map(function (it) { return it.ref; });
    var scopes = '<a class="chip' + (!tab ? " on" : "") + '" href="#/khoa/' + esc(srcId) + '">Cả 3 phần</a>' +
      TABS.filter(function (t) { return t.cats && khTab(t.id); }).map(function (t) {
        var n = mine.filter(function (r) { return (S.refLes[r] || []).some(function (id) { return S.les[id].t === t.id; }); }).length;
        return '<a class="chip' + (tab === t ? " on" : "") + '" href="#/' + t.id + "/khoa/" + esc(srcId) + '">' + esc(t.name) + ' <span class="n">' + n + "</span></a>";
      }).join("");
    var body = "", count = 0;
    if (s.kind === "sach") {
      // Sách: theo thứ tự trong sách, kèm bài học chứa từng phần.
      var refs = mine.filter(function (r) { return !tab || (S.refLes[r] || []).some(function (id) { return S.les[id].t === tab.id; }); });
      count = refs.length;
      body = refs.length ? itemList(refs, { lessons: true, tab: tab && tab.id }) : '<p class="muted">Sách này chưa có phần nào trong ' + esc(tab ? tab.name : "cẩm nang") + ".</p>";
    } else {
      // Video: theo lộ trình của cẩm nang, đánh số liên tục; cuối cùng là phần chưa xếp.
      var seen = {};
      (S.kh.tabs || []).forEach(function (kt) {
        if (tab && kt.tab !== tab.id) return;
        var t = tabById(kt.tab);
        var part = kt.modules.map(function (m) {
          var ls = m.lessons.map(function (l) {
            var refs = bySrc(l._refs, srcId).filter(function (r) { return !seen[r]; });
            if (!refs.length) return "";
            refs.forEach(function (r) { seen[r] = 1; });
            count += refs.length;
            return '<h4 class="crs-les"><a href="#/hoc/' + encodeURIComponent(l.id) + '">' + esc(l.title) + '</a> <span class="note">' + esc(spanText(l.day_from, l.day_to)) + " · " + refs.length + "</span></h4>" + itemList(refs);
          }).join("");
          return ls ? '<h3 class="crs-mod">' + esc(m.title) + "</h3>" + ls : "";
        }).join("");
        if (part) body += '<section class="crs-tab stack" style="width:100%">' + (tab ? "" : '<h2>' + esc(t ? t.name : kt.tab) + "</h2>") + part + "</section>";
      });
      if (!tab) {
        var rest = mine.filter(function (r) { return !seen[r]; });
        if (rest.length) {
          count += rest.length;
          body += '<section class="crs-tab stack" style="width:100%"><h2>Chưa xếp vào bài nào <span class="note">' + rest.length + "</span></h2>" +
            '<p class="note">Những mục này chưa hợp với bài nào trong khung, ví dụ chăm sóc mẹ sau sinh khi chưa có nhóm riêng cho mẹ.</p>' + itemList(rest) + "</section>";
        }
      }
      if (!body) body = '<p class="muted">Nguồn này chưa có học liệu trong ' + esc(tab ? tab.name : "cẩm nang") + ".</p>";
    }
    var url = safeUrl(s.url);
    $app.innerHTML =
      '<div class="stack course">' +
      '<a class="linkbtn back" href="' + esc(tab ? "#/" + tab.id : S.lastHome) + '">‹ ' + (tab ? esc(tab.name) : "Quay lại") + "</a>" +
      '<header class="art-head"><span class="kick">Trọn khóa' + (tab ? " trong " + esc(tab.name) : "") + "</span>" +
      "<h1>" + esc(s.name) + "</h1>" + (s.about ? '<p class="lede">' + esc(s.about) + "</p>" : "") +
      '<p class="note">' + count + (s.kind === "sach" ? " phần" : " học liệu") + (url ? ' · <a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">Mở kênh gốc ↗</a>' : "") + "</p></header>" +
      '<div class="chips" role="group" aria-label="Phạm vi">' + scopes + "</div>" +
      body + "</div>";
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
      "<li>Bài và học liệu chưa được duyệt mang dấu chấm than vàng; đã duyệt thì mang dấu tích xanh (xem nhãn duyệt bên dưới).</li></ol>" +
      "<h2>Nguồn được dùng</h2><ul>" +
      "<li>Bộ Y tế Việt Nam, Viện Dinh dưỡng Quốc gia, Chương trình Tiêm chủng mở rộng quốc gia, Bệnh viện Nhi Trung ương, Bệnh viện Nhi đồng 1 và 2, Hội Nhi khoa Việt Nam.</li>" +
      "<li>WHO, UNICEF.</li>" +
      "<li>CDC, AAP (HealthyChildren.org), NHS, Mayo Clinic, Raising Children Network, Zero to Three.</li>" +
      "<li>Sách chỉ dùng làm nguồn bổ trợ, ghi đủ tên sách, tác giả, năm và trang.</li></ul>" +
      "<p>Không dùng blog cá nhân, diễn đàn, bài quảng cáo sữa hay thực phẩm, bài không rõ tác giả hoặc cơ quan.</p>" +
      "<h2>Học liệu trong lộ trình học</h2>" +
      "<p>Mỗi tab Chăm sóc, Dinh dưỡng, Giáo dục có lộ trình học: các chặng, mỗi chặng gồm các bài học do cẩm nang dựng sẵn. Trong mỗi bài học là video, ảnh hoặc phần sách lấy từ nhiều nguồn, xếp vào đúng mục.</p>" +
      "<ul><li>Video mạng xã hội (TikTok, YouTube) chỉ để tham khảo cách làm, không phải nguồn chính thống.</li>" +
      "<li>Phần sách ghi rõ chỗ đã cũ hoặc cần đối chiếu, kèm khuyến cáo hiện nay và nguồn.</li>" +
      "<li>Có thể lọc theo nguồn, hoặc xem trọn khóa của một nguồn trong tab Cài đặt.</li></ul>" +
      "<h2>Nhãn duyệt trên từng học liệu</h2><ul class=\"marks-legend\">" +
      Object.keys(MARKS).map(function (k) { return "<li>" + markHtml(k) + " " + esc(MARKS[k].name) + "</li>"; }).join("") + "</ul>" +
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
      (S.srcList.length ? '<section class="card set-sec" aria-labelledby="setHoc"><h2 id="setHoc">Học liệu theo nguồn</h2>' +
        '<p class="muted">Xem trọn khóa của từng nguồn, xếp theo lộ trình của cẩm nang.</p><ul class="set-srcs">' +
        S.srcList.map(function (s) {
          return '<li><a class="linkbtn" href="#/khoa/' + esc(s.id) + '">' + esc(s.name) + ' ›</a><span class="note">' + S.itemList.filter(function (it) { return it.src === s.id; }).length + (s.kind === "sach" ? " phần" : " học liệu") + "</span></li>";
        }).join("") + "</ul></section>" : "") +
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
    else if (act === "src") { S.src = t.getAttribute("data-src") || ""; store(KEY_SRC, S.src || null); var y = window.scrollY; render(false); window.scrollTo(0, y); }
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

  document.addEventListener("click", function (e) {
    [].forEach.call(document.querySelectorAll("details.filt[open]"), function (d) { if (!d.contains(e.target)) d.open = false; });
  });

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
  Promise.all([loadContent(), loadHoc()]).then(function () { render(false); }, function (err) {
    var fileHint = location.protocol === "file:" ? " Hãy mở app qua một máy chủ web (ví dụ <code>npx http-server</code>) vì trình duyệt không cho đọc file khi mở thẳng index.html." : "";
    $app.innerHTML = '<div class="banner no"><b>Không tải được dữ liệu</b>' + esc(err.message) + "." + fileHint + "</div>";
  });

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function (e) { console.warn("Không đăng ký được service worker:", e); });
    });
  }
})();
