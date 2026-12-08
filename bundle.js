(() => {
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // src/util.js
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === "class") el.className = v;
        else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
        else if (k === "html") el.innerHTML = v;
        else if (k === "f") {
          el.setAttribute("data-f", "");
          el.tabIndex = -1;
          if (v !== true) el.setAttribute("data-fid", v);
        } else if (k.indexOf("on") === 0) el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? "" : v);
      }
    }
    append(el, kids);
    return el;
  }
  function append(el, kids) {
    for (const c of kids) {
      if (c == null || c === false) continue;
      if (Array.isArray(c)) append(el, c);
      else el.appendChild(typeof c === "object" ? c : document.createTextNode(String(c)));
    }
  }
  var P = {
    play: '<path d="M8 5v14l11-7z"/>',
    pause: '<path d="M6.5 5h3.5v14H6.5zm7.5 0h3.5v14H14z"/>',
    replay: '<path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>',
    voice: '<path d="M9 13c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm6.08-7.95c.84 1.18.84 2.71 0 3.89l1.68 1.69c2.02-2.02 2.02-5.07 0-7.27l-1.68 1.69zM20.42 2l-1.63 1.63c2.77 3.02 2.77 7.56 0 10.74L20.42 16c3.9-3.89 3.91-9.95 0-14z"/>',
    hd: '<path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 12H9.5v-2h-2v2H6V9h1.5v2.5h2V9H11v6zm2-6h4c.55 0 1 .45 1 1v4c0 .55-.45 1-1 1h-4V9zm1.5 4.5h2v-3h-2v3z"/>',
    plus: '<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/>',
    check: '<path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/>',
    search: '<path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>',
    mic: '<path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5.3-3a5.3 5.3 0 0 1-10.6 0H5a7 7 0 0 0 6 6.9V21h2v-3.1a7 7 0 0 0 6-6.9h-1.7z"/>',
    copy: '<path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/>',
    link: '<path d="M3.9 12a3.1 3.1 0 0 1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7A3.1 3.1 0 0 1 3.9 12zM8 13h8v-2H8v2zm9-6h-4v1.9h4a3.1 3.1 0 0 1 0 6.2h-4V17h4a5 5 0 0 0 0-10z"/>',
    update: '<path d="M21 10.1h-6.8l2.7-2.8a7 7 0 0 0-9.8-.1 6.8 6.8 0 0 0 0 9.7 7 7 0 0 0 9.8 0A6.5 6.5 0 0 0 19 12.1h2a8.4 8.4 0 0 1-2.6 6.2 9 9 0 0 1-12.6 0 8.8 8.8 0 0 1 0-12.5 8.9 8.9 0 0 1 12.5 0L21 3v7.1z"/>',
    chat: '<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2zm2 5v2h4V9H6zm6 0v2h6V9h-6zm-6 4v2h8v-2H6zm10 0v2h2v-2h-2z"/>',
    menu: '<path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>',
    close: '<path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z"/>',
    clock: '<path d="M13 3a9 9 0 0 0-9 9H1l3.9 3.9.1.1L9 12H6a7 7 0 1 1 2.1 5l-1.4 1.4A9 9 0 1 0 13 3zm-1 5v5l4.3 2.5.7-1.2-3.5-2.1V8H12z"/>',
    folder: '<path d="M10 4H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2z"/>',
    movie: '<path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V4h-4z"/>',
    cast: '<path d="M21 3H3c-1.1 0-2 .9-2 2v3h2V5h18v14h-7v2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM1 18v3h3c0-1.66-1.34-3-3-3zm0-4v2c2.76 0 5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4v2c4.97 0 9 4.03 9 9h2c0-6.08-4.93-11-11-11z"/>',
    tv: '<path d="M21 3H3a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 14H3V5h18v12z"/>',
    sparkle: '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/>',
    gear: '<path d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.7 7.7 0 0 0-1.7-1L15 3h-4l-.4 2.7a7.7 7.7 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.7 7.7 0 0 0 1.7 1L11 21h4l.4-2.7a7.7 7.7 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/>',
    lock: '<path d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0z"/>',
    eye: '<path d="M12 4.5C7 4.5 2.7 7.6 1 12c1.7 4.4 6 7.5 11 7.5s9.3-3.1 11-7.5c-1.7-4.4-6-7.5-11-7.5zM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>',
    eyeOff: '<path d="M12 7a5 5 0 0 1 5 5c0 .6-.1 1.3-.4 1.8l2.9 2.9c1.5-1.3 2.7-2.9 3.5-4.7-1.7-4.4-6-7.5-11-7.5-1.4 0-2.7.3-4 .7l2.2 2.2c.6-.3 1.2-.4 1.8-.4zM2 4.3l2.3 2.3.4.4A11.8 11.8 0 0 0 1 12c1.7 4.4 6 7.5 11 7.5 1.5 0 3-.3 4.4-.8l.4.4 2.9 2.9 1.3-1.3L3.3 3zm5.5 5.5 1.6 1.6-.1.6a3 3 0 0 0 3 3l.6-.1 1.6 1.6c-.7.3-1.4.5-2.2.5a5 5 0 0 1-5-5c0-.8.2-1.5.5-2.2z"/>',
    back: '<path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/>',
    restart: '<path d="M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/>',
    sliders: '<path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z"/>',
    next: '<path d="M6 18l8.5-6L6 6zm9-12v12h2V6z"/>',
    home: '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>',
    filter: '<path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/>',
    person: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z"/>',
    heart: '<path d="M12 21.4 10.6 20C5.4 15.4 2 12.3 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1A6 6 0 0 1 16.5 3C19.6 3 22 5.4 22 8.5c0 3.8-3.4 6.9-8.6 11.5z"/>',
    heartLine: '<path d="M16.5 3A6 6 0 0 0 12 5.1 6 6 0 0 0 7.5 3C4.4 3 2 5.4 2 8.5c0 3.8 3.4 6.9 8.6 11.5l1.4 1.3 1.4-1.3C18.6 15.4 22 12.3 22 8.5 22 5.4 19.6 3 16.5 3zm-4.4 15.6-.1.1-.1-.1C7.1 14.2 4 11.4 4 8.5 4 6.5 5.5 5 7.5 5c1.5 0 3 1 3.6 2.4h1.9C13.5 6 15 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.9-3.1 5.7-7.9 10.1z"/>',
    listAdd: '<path d="M14 10H3v2h11v-2zm0-4H3v2h11V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM3 16h7v-2H3v2z"/>',
    lists: '<path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>',
    seen: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 15-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"/>',
    edit: '<path d="M3 17.2V21h3.8L17.8 9.9l-3.7-3.7L3 17.2zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7L20.7 7z"/>',
    trash: '<path d="M6 19c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>'
  };
  function icon(name, cls) {
    return h("span", { class: "ico " + (cls || ""), html: '<svg viewBox="0 0 24 24" fill="currentColor">' + P[name] + "</svg>" });
  }
  function debounce(fn, ms2) {
    let t;
    return function() {
      const args = arguments;
      clearTimeout(t);
      t = setTimeout(() => fn.apply(null, args), ms2);
    };
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    const hh = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
    const p = (n) => (n < 10 ? "0" : "") + n;
    return (hh ? hh + ":" + p(mm) : mm) + ":" + p(ss);
  }
  function fmtMin(sec) {
    const m = Math.round((sec || 0) / 60);
    if (m < 60) return m + " min";
    return Math.floor(m / 60) + " h " + m % 60 + " min";
  }
  function cleanName(name) {
    let s = String(name || "");
    s = s.replace(/^\s*[[|(]\s*[A-Z]{2,4}(?:-[A-Z]{2})?\s*[\]|)]\s*[-:]?\s*/, "");
    s = s.replace(/^\s*[A-Z]{2,4}\s*[-:|]\s+/, "");
    let year = null;
    const m = s.match(/[([]\s*((?:19|20)\d{2})\s*[)\]]/) || s.match(/\s((?:19|20)\d{2})\s*$/);
    if (m) {
      year = +m[1];
      s = s.replace(m[0], " ");
    }
    s = s.replace(/\b(4K|UHD|FHD|HDR|HD|SD|MULTI|DUAL|LAT|CAST|SUB|VOSE|ESP)\b/g, "").replace(/\b(1080p|720p|2160p|HEVC|x265|x264|H\.?26[45])\b/gi, "").replace(/[[(]\s*[\])]/g, "").replace(/\s*[-|:]\s*$/, "").replace(/\s{2,}/g, " ").trim();
    return { title: s || String(name || ""), year };
  }
  function yearOf(v) {
    const m = String(v || "").match(/(19|20)\d{2}/);
    return m ? +m[0] : null;
  }
  function initials(t) {
    return String(t || "?").trim().charAt(0).toUpperCase();
  }
  function uid() {
    return Math.random().toString(36).slice(2, 9);
  }
  function openLink(url) {
    const A2 = window.AndroidApp;
    if (A2 && A2.openUrl) {
      try {
        return !!A2.openUrl(url);
      } catch (e) {
        return false;
      }
    }
    if (A2) return false;
    try {
      return !!window.open(url, "_blank");
    } catch (e) {
      return false;
    }
  }
  function copyText(text) {
    const A2 = window.AndroidApp;
    if (A2 && A2.copy) {
      try {
        return Promise.resolve(!!A2.copy(text));
      } catch (e) {
      }
    }
    const old = () => {
      try {
        const t = document.createElement("textarea");
        t.value = text;
        t.setAttribute("readonly", "");
        t.style.cssText = "position:fixed;top:0;left:0;opacity:0";
        document.body.appendChild(t);
        t.select();
        t.setSelectionRange(0, text.length);
        const ok = document.execCommand("copy");
        t.remove();
        return ok;
      } catch (e) {
        return false;
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(() => true, () => old());
    return Promise.resolve(old());
  }
  var foldT = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  var sameId = (i) => i ? (i.kind || "") + ":" + (i.tmdb ? "t" + i.tmdb : foldT(i.title) + "|" + (i.year || "")) : "";
  function dedupe(list, prefer) {
    if (!list || list.length < 2) return list || [];
    const at = {};
    const out = [];
    list.forEach((i) => {
      if (!i) return;
      const k = sameId(i);
      if (!(k in at)) {
        at[k] = out.length;
        out.push(i);
      } else if (prefer && i.key === prefer) out[at[k]] = i;
    });
    return out.length === list.length ? list : out;
  }

  // src/store.js
  var LS = window.localStorage;
  var THEME_IDS = ["micine", "pastel", "glass"];
  function load(k, d) {
    try {
      const v = LS.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  }
  var hook = null;
  var setSaveHook = (fn) => hook = fn;
  function save(k, v) {
    try {
      LS.setItem(k, JSON.stringify(v));
    } catch (e) {
      console.warn("No se pudo guardar", k, e);
    }
    if (hook) hook(k);
  }
  function remove(k) {
    const had = LS.getItem(k) != null;
    LS.removeItem(k);
    if (had && hook) hook(k);
  }
  function groupAges(all) {
    all.forEach((g) => {
      if (!g.kids || !g.members || !g.members.length) return;
      const kids = g.members.map((id) => all.filter((x) => x.id === id)[0]).filter((x) => x && x.kids && x.id !== g.id);
      if (!kids.length) return;
      g.age = Math.max.apply(null, kids.map((x) => +x.age || 18));
      const join = (k) => {
        const out = [];
        kids.forEach((x) => (x.cats && x.cats[k] || []).forEach((c) => {
          if (out.indexOf(c) < 0) out.push(c);
        }));
        return out;
      };
      if (kids.some((x) => x.cats)) g.cats = { vod: join("vod"), series: join("series") };
    });
  }
  var activePid = null;
  var bare = (p) => JSON.stringify(Object.assign({}, p, { ts: 0 }));
  function stampProfiles(list) {
    const old = {};
    load("mc.profiles", []).forEach((p) => old[p.id] = bare(p));
    const now = Date.now();
    list.forEach((p) => {
      if (old[p.id] !== bare(p)) p.ts = now;
    });
  }
  var S = {
    cfg: () => load("mc.cfg", null),
    setCfg: (c) => save("mc.cfg", c),
    clearCfg: () => remove("mc.cfg"),
    profiles: () => load("mc.profiles", []),
    setProfiles: (p) => {
      groupAges(p);
      stampProfiles(p);
      save("mc.profiles", p);
    },
    profile: (id) => load("mc.profiles", []).filter((p) => p.id === id)[0] || null,
    saveProfile(p) {
      const all = load("mc.profiles", []);
      const i = all.findIndex((x) => x.id === p.id);
      if (i >= 0) all[i] = p;
      else all.push(p);
      groupAges(all);
      stampProfiles(all);
      save("mc.profiles", all);
    },
    deleteProfile(id) {
      save("mc.profiles", load("mc.profiles", []).filter((p) => p.id !== id));
      ["prog", "list", "lists", "seen", "hist", "sort", "bsort", "filt", "shist", "tlang"].forEach((x) => remove("mc." + x + "." + id));
    },
    // ---------- Superadministrador y PIN de cada perfil ----------
    // El PIN "de padres" (S.pin) es el del superadministrador: sirve para todo.
    admin: () => load("mc.profiles", []).filter((p) => p.admin)[0] || null,
    isAdmin: (p) => !!p && !!(S.profile(p.id) || p).admin,
    // Si nadie es superadministrador: Pablo (o el primer adulto)
    ensureAdmin() {
      const all = load("mc.profiles", []);
      if (!all.length || all.some((p) => p.admin)) return;
      const pick = all.filter((p) => !p.kids && (p.id === "pablo" || /^pablo$/i.test(p.name)))[0] || all.filter((p) => !p.kids)[0];
      if (!pick) return;
      pick.admin = true;
      save("mc.profiles", all);
    },
    makeAdmin(id) {
      const all = load("mc.profiles", []);
      all.forEach((p) => {
        if (p.id === id) p.admin = true;
        else delete p.admin;
      });
      save("mc.profiles", all);
    },
    // PIN que se pide para entrar a un perfil de adulto ('' = sin PIN)
    profilePin(p) {
      const f = S.profile(p.id) || p;
      if (f.kids) return "";
      return f.pin || S.pin();
    },
    setProfilePin(p, pin) {
      const f = S.profile(p.id) || p;
      if (pin) f.pin = pin;
      else delete f.pin;
      p.pin = f.pin;
      S.saveProfile(f);
    },
    // ---------- Perfiles de grupo ("Juntos", "Niños"): quién lo forma ----------
    members(p) {
      const f = S.profile(p.id) || p;
      const all = load("mc.profiles", []);
      return (f.members || []).map((id) => all.filter((x) => x.id === id)[0]).filter((x) => x && x.id !== f.id);
    },
    isGroup: (p) => S.members(p).length > 0,
    // Pone al día la edad y categorías de los grupos infantiles (al arrancar)
    refreshGroups() {
      const all = load("mc.profiles", []);
      const before = JSON.stringify(all);
      groupAges(all);
      if (JSON.stringify(all) !== before) save("mc.profiles", all);
    },
    // Perfiles de grupo en los que está un perfil
    groupsOf: (pid) => load("mc.profiles", []).filter((g) => (g.members || []).indexOf(pid) >= 0 && g.id !== pid),
    // ---------- Casas (grupos de perfiles por aparato) ----------
    // Cada aparato puede mostrar solo los perfiles de una casa (p. ej. "Casa" o "Abuelos").
    groups: () => load("mc.groups", []),
    setGroups: (g) => save("mc.groups", g),
    // Casa que muestra este aparato (null = todas). Es de cada aparato, no se comparte.
    devGroup() {
      const g = load("mc.devgroup", null);
      return g && S.groups().some((x) => x.id === g) ? g : null;
    },
    setDevGroup: (g) => save("mc.devgroup", g || null),
    // Aparato personal: es de un perfil (el móvil de Esther). null = aparato de casa
    devOwner() {
      const o = load("mc.devowner", null);
      return o && S.profile(o) ? o : null;
    },
    setDevOwner: (o) => save("mc.devowner", o || null),
    inGroup: (p, g) => !g || !p.groups || !p.groups.length || p.groups.indexOf(g) >= 0,
    visibleProfiles() {
      const o = S.devOwner();
      if (o) {
        const me = S.profile(o);
        const g2 = S.devGroup();
        const casas = g2 ? [g2] : me.groups || [];
        const sameCasa = (p) => !casas.length || !p.groups || !p.groups.length || p.groups.some((c) => casas.indexOf(c) >= 0);
        return S.profiles().filter((p) => p.id === o || (p.members || []).indexOf(o) >= 0 || p.kids && sameCasa(p));
      }
      const g = S.devGroup();
      return S.profiles().filter((p) => S.inGroup(p, g));
    },
    // Tema visual: 'micine' (el de la marca), 'pastel' o 'glass'. Cada perfil puede tener el suyo (p.theme);
    // si no lo tiene, o fuera de los perfiles, se usa el tema por defecto (mc.theme)
    defaultTheme: () => {
      const t = load("mc.theme", "micine");
      return THEME_IDS.indexOf(t) >= 0 ? t : "micine";
    },
    setTheme: (t) => save("mc.theme", t),
    setActive(id) {
      activePid = id || null;
    },
    theme() {
      const p = activePid && S.profile(activePid);
      if (p && THEME_IDS.indexOf(p.theme) >= 0) return p.theme;
      return S.defaultTheme();
    },
    setProfileTheme(id, t) {
      const f = S.profile(id);
      if (!f) return;
      if (t) f.theme = t;
      else delete f.theme;
      S.saveProfile(f);
    },
    // PIN de padres (protege perfiles de adultos y ajustes)
    pin: () => load("mc.pin", ""),
    setPin: (p) => save("mc.pin", p),
    // Progreso de reproducción por perfil
    progress: (pid) => load("mc.prog." + pid, {}),
    // Lo que ha visto cada perfil (para las recomendaciones), lo más reciente primero
    history: (pid) => load("mc.hist." + pid, []),
    addHistory(pid, item) {
      if (!item || !item.key) return;
      const h2 = load("mc.hist." + pid, []).filter((x) => x.key !== item.key);
      h2.unshift({ key: item.key, kind: item.kind, id: item.id, title: item.title, year: item.year, tmdb: item.tmdb, ts: Date.now() });
      save("mc.hist." + pid, h2.slice(0, 40));
    },
    setProgress(pid, key, entry) {
      const all = load("mc.prog." + pid, {});
      if (entry && entry.item) S.addHistory(pid, entry.item);
      if (entry) all[key] = entry;
      else delete all[key];
      const keys = Object.keys(all).sort((a, b) => all[b].ts - all[a].ts);
      keys.slice(60).forEach((k) => delete all[k]);
      save("mc.prog." + pid, all);
    },
    // ---------- Visto / no visto (por perfil) ----------
    // Películas y series: clave del título (m123 / s45). Episodios: s45:1x3 (temporada x episodio)
    seen: (pid) => load("mc.seen." + pid, {}),
    isSeen: (pid, key) => !!load("mc.seen." + pid, {})[key],
    setSeen(pid, keys, on) {
      const all = load("mc.seen." + pid, {});
      const now = Date.now();
      keys.forEach((k) => {
        if (on) all[k] = all[k] || now;
        else delete all[k];
      });
      save("mc.seen." + pid, all);
    },
    // ---------- Listas propias: Favoritos + las que cada uno cree ----------
    lists(pid) {
      let l = load("mc.lists." + pid, null);
      if (!l) {
        l = [{ id: "fav", name: "Favoritos", items: load("mc.list." + pid, {}), ts: Date.now() }];
        save("mc.lists." + pid, l);
      }
      return l;
    },
    saveLists: (pid, l) => save("mc.lists." + pid, l),
    getList: (pid, id) => S.lists(pid).filter((x) => x.id === id)[0] || null,
    // Títulos de una lista, lo último añadido primero
    listItems(pid, id) {
      const l = S.getList(pid, id);
      if (!l) return [];
      return Object.keys(l.items).map((k) => l.items[k]).sort((a, b) => b.ts - a.ts);
    },
    inList: (pid, id, key) => {
      const l = S.getList(pid, id);
      return !!(l && l.items[key]);
    },
    toggleInList(pid, id, item) {
      const all = S.lists(pid);
      const l = all.filter((x) => x.id === id)[0];
      if (!l) return false;
      if (l.items[item.key]) delete l.items[item.key];
      else {
        const keep = { kind: item.kind, id: item.id, key: item.key, title: item.title, year: item.year, poster: item.poster, ext: item.ext, cat: item.cat, cats: item.cats, genres: item.genres, cert: item.cert, rating: item.rating, tmdb: item.tmdb };
        l.items[item.key] = Object.assign(keep, { ts: Date.now() });
      }
      S.saveLists(pid, all);
      return !!l.items[item.key];
    },
    createList(pid, name) {
      const all = S.lists(pid);
      const l = { id: "l" + Date.now().toString(36), name, items: {}, ts: Date.now() };
      all.push(l);
      S.saveLists(pid, all);
      return l;
    },
    renameList(pid, id, name) {
      const all = S.lists(pid);
      all.forEach((l) => {
        if (l.id === id) l.name = name;
      });
      S.saveLists(pid, all);
    },
    deleteList(pid, id) {
      if (id === "fav") return;
      S.saveLists(pid, S.lists(pid).filter((l) => l.id !== id));
    },
    // Compatibilidad: "Mi lista" = Favoritos
    list(pid) {
      return (S.getList(pid, "fav") || { items: {} }).items;
    },
    toggleList: (pid, item) => S.toggleInList(pid, "fav", item)
  };

  // src/cloudConfig.js
  var FIREBASE = {
    apiKey: "AIzaSyBvs2sFK2KaTrlDrGeo9hsdiA03c7M3dl0",
    projectId: "mi-cine-familia"
  };

  // src/caps.js
  var cachedAndroid;
  function androidCaps() {
    if (cachedAndroid !== void 0) return cachedAndroid;
    cachedAndroid = null;
    try {
      const A2 = window.AndroidApp;
      if (A2 && A2.caps) cachedAndroid = JSON.parse(A2.caps());
    } catch (e) {
    }
    return cachedAndroid;
  }
  var exoPlayer = () => !!androidCaps();
  var isWebOS = () => !!(window.webOS || window.PalmSystem || /Web0S|webOS/i.test(navigator.userAgent));
  function can(type) {
    try {
      if (window.MediaSource && MediaSource.isTypeSupported && MediaSource.isTypeSupported(type)) return true;
    } catch (e) {
    }
    try {
      const v = document.createElement("video");
      return !!(v.canPlayType && v.canPlayType(type).replace(/no/, ""));
    } catch (e) {
      return false;
    }
  }
  var cachedWeb;
  function webCaps() {
    if (cachedWeb) return cachedWeb;
    let info2 = {};
    try {
      info2 = window.PalmSystem && window.PalmSystem.deviceInfo ? JSON.parse(window.PalmSystem.deviceInfo) : {};
    } catch (e) {
      info2 = {};
    }
    const tv = isWebOS();
    const sw = +(info2.screenWidth || window.screen && window.screen.width * (window.devicePixelRatio || 1) || 1920);
    cachedWeb = {
      tv,
      model: info2.modelName || "",
      uhd: sw >= 3800,
      hevc: can('video/mp4; codecs="hvc1.1.6.L93.B0"') || can('video/mp4; codecs="hev1.1.6.L93.B0"') || tv,
      hevc10: can('video/mp4; codecs="hvc1.2.4.L153.B0"') || can('video/mp4; codecs="hev1.2.4.L153.B0"'),
      vp9: can('video/webm; codecs="vp9"'),
      av1: can('video/mp4; codecs="av01.0.08M.08"'),
      dv: can('video/mp4; codecs="dvhe.05.06"') || can('video/mp4; codecs="dvh1.05.06"'),
      ac3: can('audio/mp4; codecs="ac-3"') || tv,
      eac3: can('audio/mp4; codecs="ec-3"') || tv,
      dts: can('audio/mp4; codecs="dtsc"') || can('audio/mp4; codecs="dtsh"'),
      opus: can('audio/webm; codecs="opus"'),
      flac: can('audio/mp4; codecs="flac"')
    };
    return cachedWeb;
  }
  function capsText() {
    const a = androidCaps();
    const out = [];
    if (a) {
      const d = a.decoders || [];
      const has = (t) => d.indexOf(t) >= 0;
      out.push(a.screenWidth >= 3800 ? "4K" : a.screenWidth >= 1900 ? "Full HD" : "HD");
      (a.hdr || []).forEach((x) => out.push({ hdr10: "HDR10", hdr10plus: "HDR10+", hlg: "HLG", dolbyvision: "Dolby Vision" }[x] || ""));
      const p = a.passthrough || [];
      if (p.indexOf("atmos") >= 0 || p.indexOf("truehd") >= 0) out.push("Dolby Atmos (sale directo)");
      else if (p.indexOf("eac3") >= 0 || p.indexOf("ac3") >= 0) out.push("Dolby Digital (sale directo)");
      else if (has("audio/eac3") || has("audio/ac3")) out.push("Dolby Digital");
      if (p.indexOf("dts") >= 0 || p.indexOf("dtshd") >= 0) out.push("DTS (sale directo)");
      else if (has("audio/vnd.dts")) out.push("DTS");
      if (a.maxChannels > 2) out.push(a.maxChannels >= 8 ? "7.1" : "5.1");
      return out.filter(Boolean).join(" \xB7 ");
    }
    const w = webCaps();
    out.push(w.uhd ? "4K" : "Full HD");
    if (w.hevc10) out.push("HDR");
    if (w.dv) out.push("Dolby Vision");
    if (w.eac3) out.push("Dolby Digital Plus");
    if (w.dts) out.push("DTS");
    return out.join(" \xB7 ");
  }
  function deviceProfile(base3, maxBitrate2) {
    const p = JSON.parse(JSON.stringify(base3));
    if (maxBitrate2) p.MaxStreamingBitrate = p.MaxStaticBitrate = maxBitrate2;
    const a = androidCaps();
    if (a) return androidProfile(p, a);
    if (isWebOS()) return webosProfile(p, webCaps());
    return p;
  }
  function androidProfile(p, a) {
    const d = a.decoders || [];
    const has = (t) => d.indexOf(t) >= 0;
    const pass = a.passthrough || [];
    const ps = (t) => pass.indexOf(t) >= 0;
    const video = ["h264"];
    if (has("video/hevc")) video.push("hevc");
    if (has("video/av01")) video.push("av1");
    if (has("video/x-vnd.on2.vp9")) video.push("vp9");
    if (has("video/x-vnd.on2.vp8")) video.push("vp8");
    if (has("video/mpeg2")) video.push("mpeg2video");
    if (has("video/mp4v-es")) video.push("mpeg4");
    if (has("video/wvc1") || has("video/vc1")) video.push("vc1");
    const audio = ["aac", "mp3", "mp2", "flac", "opus", "vorbis", "alac", "pcm_s16le", "pcm_s24le"];
    if (has("audio/ac3") || ps("ac3")) audio.push("ac3");
    if (has("audio/eac3") || ps("eac3")) audio.push("eac3");
    if (has("audio/vnd.dts") || ps("dts") || ps("dtshd")) audio.push("dts", "dca");
    if (has("audio/true-hd") || ps("truehd")) audio.push("truehd");
    p.DirectPlayProfiles = [{ Container: "mkv,mp4,m4v,mov,webm,ts,m2ts,mpegts,avi,flv,3gp", Type: "Video", VideoCodec: video.join(","), AudioCodec: audio.join(",") }];
    const ch = Math.max(2, a.maxChannels || 2, ps("ac3") || ps("eac3") || has("audio/ac3") ? 6 : 2);
    p.TranscodingProfiles = [{
      Container: "ts",
      Type: "Video",
      Protocol: "hls",
      Context: "Streaming",
      MinSegments: "1",
      BreakOnNonKeyFrames: true,
      VideoCodec: has("video/hevc") ? "hevc,h264" : "h264",
      AudioCodec: [has("audio/eac3") || ps("eac3") ? "eac3" : "", has("audio/ac3") || ps("ac3") ? "ac3" : "", "aac"].filter(Boolean).join(","),
      MaxAudioChannels: String(ch)
    }];
    p.CodecProfiles = [];
    if (!a.hevc10) p.CodecProfiles.push({ Type: "Video", Codec: "hevc", Conditions: [{ Condition: "LessThanEqual", Property: "VideoBitDepth", Value: "8", IsRequired: false }] });
    if (a.maxDecodeWidth && a.maxDecodeWidth < 3800) p.CodecProfiles.push({ Type: "Video", Conditions: [{ Condition: "LessThanEqual", Property: "Width", Value: String(a.maxDecodeWidth), IsRequired: false }] });
    p.SubtitleProfiles = ["srt", "subrip", "ass", "ssa", "vtt", "webvtt", "pgssub", "dvdsub", "dvbsub", "mov_text", "ttml"].map((f) => ({ Format: f, Method: "Embed" })).concat([{ Format: "vtt", Method: "External" }, { Format: "srt", Method: "External" }]);
    return p;
  }
  function webosProfile(p, w) {
    const video = ["h264"];
    if (w.hevc) video.push("hevc");
    if (w.vp9) video.push("vp9");
    if (w.av1) video.push("av1");
    const audio = ["aac", "mp3"];
    if (w.ac3) audio.push("ac3");
    if (w.eac3) audio.push("eac3");
    if (w.dts) audio.push("dts", "dca");
    if (w.opus) audio.push("opus");
    if (w.flac) audio.push("flac");
    p.DirectPlayProfiles = [
      { Container: "mp4,m4v,mov", Type: "Video", VideoCodec: video.join(","), AudioCodec: audio.join(",") },
      { Container: "mkv,webm", Type: "Video", VideoCodec: video.join(","), AudioCodec: audio.join(",") },
      { Container: "ts,mpegts,m2ts", Type: "Video", VideoCodec: video.filter((v) => v !== "vp9" && v !== "av1").join(","), AudioCodec: audio.join(",") }
    ];
    p.TranscodingProfiles[0].VideoCodec = w.hevc ? "hevc,h264" : "h264";
    p.TranscodingProfiles[0].AudioCodec = ["aac", w.ac3 ? "ac3" : "", w.eac3 ? "eac3" : ""].filter(Boolean).join(",");
    p.CodecProfiles = [];
    if (!w.uhd) p.CodecProfiles.push({ Type: "Video", Conditions: [{ Condition: "LessThanEqual", Property: "Width", Value: "1920", IsRequired: false }] });
    return p;
  }

  // src/ids.js
  var norm = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  var base = (k) => String(k).split(":")[0];
  function referenced() {
    const refs = {};
    S.profiles().forEach((p) => {
      Object.keys(S.seen(p.id)).forEach((k) => refs[base(k)] = 1);
      Object.keys(S.progress(p.id)).forEach((k) => refs[k] = 1);
      S.history(p.id).forEach((x) => refs[x.key] = 1);
      S.lists(p.id).forEach((l) => Object.keys(l.items || {}).forEach((k) => refs[k] = 1));
      ["allow", "block"].forEach((x) => Object.keys(p[x] || {}).forEach((k) => refs[k] = 1));
    });
    return refs;
  }
  var done = typeof WeakSet === "function" ? /* @__PURE__ */ new WeakSet() : null;
  function rememberIds(list) {
    if (!list || !list.length) return;
    if (done) {
      if (done.has(list)) return;
      done.add(list);
    }
    const refs = referenced();
    const ids = load("mc.ids", {});
    let changed2 = false;
    list.forEach((i) => {
      if (!refs[i.key]) return;
      const cur = ids[i.key];
      if (cur && cur.t === (i.tmdb || null) && cur.n === i.title) return;
      ids[i.key] = { t: i.tmdb || null, k: i.kind, n: i.title, y: i.year || null };
      changed2 = true;
    });
    if (changed2) save("mc.ids", ids);
  }
  function remap(newItems) {
    const ids = load("mc.ids", {});
    S.profiles().forEach((p) => {
      S.lists(p.id).forEach((l) => Object.keys(l.items || {}).forEach((k) => {
        const it = l.items[k];
        if (!ids[k]) ids[k] = { t: it.tmdb || null, k: it.kind, n: it.title, y: it.year || null };
      }));
      const pr = S.progress(p.id);
      Object.keys(pr).forEach((k) => {
        const it = pr[k].item;
        if (it && !ids[k]) ids[k] = { t: it.tmdb || null, k: it.kind, n: it.title, y: it.year || null };
      });
      S.history(p.id).forEach((x) => {
        if (!ids[x.key]) ids[x.key] = { t: x.tmdb || null, k: x.kind, n: x.title, y: x.year || null };
      });
    });
    const byT = {};
    const byNY = {};
    const byN = {};
    newItems.forEach((i) => {
      if (i.tmdb) byT[i.kind + ":" + i.tmdb] = i;
      byNY[i.kind + ":" + norm(i.title) + ":" + (i.year || "")] = i;
      const n = i.kind + ":" + norm(i.title);
      byN[n] = byN[n] === void 0 ? i : null;
    });
    const map = {};
    const refs = referenced();
    let ok = 0;
    let lost = 0;
    Object.keys(refs).forEach((k) => {
      const d = ids[k];
      const kind = d && d.k ? d.k : k.charAt(0) === "s" ? "series" : "movie";
      const it = d && (d.t && byT[kind + ":" + d.t] || byNY[kind + ":" + norm(d.n) + ":" + (d.y || "")] || byN[kind + ":" + norm(d.n)]);
      if (it) {
        map[k] = it;
        ok++;
      } else lost++;
    });
    const keep = (it) => ({ kind: it.kind, id: it.id, key: it.key, title: it.title, year: it.year, poster: it.poster, ext: it.ext, cat: it.cat, cats: it.cats, genres: it.genres, cert: it.cert, rating: it.rating, tmdb: it.tmdb });
    S.profiles().forEach((p) => {
      const pid = p.id;
      const seen = {};
      const so = S.seen(pid);
      Object.keys(so).forEach((k) => {
        const it = map[base(k)];
        if (it) seen[it.key + k.slice(base(k).length)] = so[k];
      });
      save("mc.seen." + pid, seen);
      const lists = S.lists(pid).map((l) => {
        const items2 = {};
        Object.keys(l.items || {}).forEach((k) => {
          const it = map[k];
          if (it) items2[it.key] = Object.assign(keep(it), { ts: l.items[k].ts });
        });
        return Object.assign({}, l, { items: items2 });
      });
      save("mc.lists." + pid, lists);
      const pr = S.progress(pid);
      const np = {};
      Object.keys(pr).forEach((k) => {
        const it = map[k];
        if (it && it.kind === "movie") np[it.key] = Object.assign({}, pr[k], { item: it, ep: null, seen: {} });
      });
      save("mc.prog." + pid, np);
      save("mc.hist." + pid, S.history(pid).filter((x) => map[x.key]).map((x) => Object.assign({}, x, { key: map[x.key].key, id: map[x.key].id })));
    });
    const profs = S.profiles().map((p) => {
      const c = Object.assign({}, p);
      ["allow", "block"].forEach((x) => {
        if (!p[x]) return;
        c[x] = {};
        Object.keys(p[x]).forEach((k) => {
          if (map[k]) c[x][map[k].key] = p[x][k];
        });
      });
      if (p.allowSnap) {
        c.allowSnap = {};
        Object.keys(p.allowSnap).forEach((k) => {
          if (map[k]) c.allowSnap[map[k].key] = map[k];
        });
      }
      return c;
    });
    S.setProfiles(profs);
    const nids = {};
    Object.keys(map).forEach((k) => {
      const it = map[k];
      nids[it.key] = { t: it.tmdb || null, k: it.kind, n: it.title, y: it.year || null };
    });
    save("mc.ids", nids);
    return { ok, lost };
  }

  // src/lang.js
  var AUDIO = [["es", "Espa\xF1ol (Espa\xF1a)"], ["en", "Ingl\xE9s (versi\xF3n original)"]];
  var SUBS = [["auto", "Autom\xE1ticos"], ["es", "En espa\xF1ol"], ["en", "En ingl\xE9s"], ["off", "Sin subt\xEDtulos"]];
  var SUBS_HINT = "Autom\xE1ticos: subt\xEDtulos en espa\xF1ol solo cuando no hay audio en espa\xF1ol (y los forzados, para las partes en otro idioma).";
  function prefs(profile) {
    const f = profile && (S.profile(profile.id) || profile) || {};
    const l = f.lang || {};
    return { audio: l.audio === "en" ? "en" : "es", subs: ["es", "en", "off"].indexOf(l.subs) >= 0 ? l.subs : "auto" };
  }
  function setPrefs(profile, p) {
    const f = S.profile(profile.id) || profile;
    f.lang = Object.assign(prefs(f), p);
    profile.lang = f.lang;
    S.saveProfile(f);
  }
  var pickKey = (pid) => "mc.tlang." + pid;
  var titlePick = (profile, item) => load(pickKey(profile.id), {})[item.key] || null;
  function setTitlePick(profile, item, pick) {
    const all = load(pickKey(profile.id), {});
    if (pick) all[item.key] = Object.assign({ ts: Date.now() }, pick);
    else delete all[item.key];
    Object.keys(all).sort((a, b) => all[b].ts - all[a].ts).slice(80).forEach((k) => delete all[k]);
    save(pickKey(profile.id), all);
  }
  var low = (s) => String(s || "").toLowerCase();
  var txt = (s) => low([s.Title, s.DisplayTitle, s.DisplayLanguage].filter(Boolean).join(" "));
  function langOf(s) {
    const l = low(s.Language);
    const t = txt(s);
    if (/^(spa|es|esp|cas|spanish)(-|$)/.test(l) || /español|espanol|castellano|spanish|latino/.test(t)) return "es";
    if (/^(eng|en|english)(-|$)/.test(l) || /english|inglés|ingles/.test(t)) return "en";
    return l || "und";
  }
  function spainScore(s) {
    const t = txt(s) + " " + low(s.Language);
    if (/latino|latin|latam|lat\b|mex|hispanoam|es-419|es-mx|américa|america/.test(t)) return -2;
    if (/castellano|españa|espana|spain|es-es|europe|ib[eé]ric|cast\b/.test(t)) return 2;
    if (/\besp\b|\(es\)/.test(t)) return 1;
    return 0;
  }
  var isText = (s) => s.IsTextSubtitleStream === true || s.IsTextSubtitleStream == null && /srt|subrip|ass|ssa|vtt|webvtt|mov_text|text|smi|sub$/i.test(s.Codec || "");
  var forced = (s) => !!s.IsForced || /forz|forced/.test(txt(s));
  var NAMES = { es: "Espa\xF1ol", en: "Ingl\xE9s", fr: "Franc\xE9s", fre: "Franc\xE9s", fra: "Franc\xE9s", ger: "Alem\xE1n", deu: "Alem\xE1n", de: "Alem\xE1n", ita: "Italiano", it: "Italiano", jpn: "Japon\xE9s", ja: "Japon\xE9s", por: "Portugu\xE9s", pt: "Portugu\xE9s", cat: "Catal\xE1n", ca: "Catal\xE1n", kor: "Coreano", chi: "Chino", zho: "Chino", rus: "Ruso", und: "Desconocido" };
  function label(s) {
    const g = langOf(s);
    let n = NAMES[g] || (s.DisplayLanguage || s.Language || "Pista " + s.Index);
    if (g === "es") {
      const sc = spainScore(s);
      if (sc > 0) n += " (Espa\xF1a)";
      else if (sc < 0) n += " (Latino)";
    }
    const extra = [];
    if (s.Type === "Subtitle" && forced(s)) extra.push("forzados");
    if (s.Type === "Subtitle" && !isText(s)) extra.push("imagen");
    if (s.Type === "Audio" && s.Channels) extra.push(s.Channels >= 6 ? "5.1" : s.Channels === 2 ? "est\xE9reo" : s.Channels + " canales");
    if (s.Type === "Audio" && /comment|comentario/.test(txt(s))) extra.push("comentarios");
    return n + (extra.length ? " \xB7 " + extra.join(", ") : "");
  }
  function bestOf(list, want) {
    const m = list.filter((s) => langOf(s) === want && !/comment|comentario/.test(txt(s)));
    if (!m.length) return null;
    const tx = (s) => s.Type === "Subtitle" && isText(s) ? 1 : 0;
    return m.slice().sort((a, b) => tx(b) - tx(a) || (want === "es" ? spainScore(b) - spainScore(a) : 0) || (b.IsDefault ? 1 : 0) - (a.IsDefault ? 1 : 0) || a.Index - b.Index)[0];
  }
  function choose(streams, pref, pick) {
    const audios = (streams || []).filter((s) => s.Type === "Audio");
    const subs = (streams || []).filter((s) => s.Type === "Subtitle");
    const defAudio = audios.filter((s) => s.IsDefault)[0] || audios[0] || null;
    let audio = null;
    let sub = null;
    if (pick && pick.a != null) audio = audios.filter((s) => s.Index === pick.a)[0] || null;
    if (!audio) audio = bestOf(audios, pref.audio) || (pref.audio === "en" ? null : null) || defAudio;
    if (pick && pick.s != null) {
      sub = pick.s < 0 ? null : subs.filter((s) => s.Index === pick.s)[0] || null;
    } else if (pref.subs === "off") {
      sub = null;
    } else {
      const full = subs.filter((s) => !forced(s));
      if (pref.subs === "es" || pref.subs === "en") sub = bestOf(full, pref.subs) || bestOf(subs, pref.subs);
      else {
        const audioLang = audio ? langOf(audio) : "und";
        if (audioLang === "es") sub = bestOf(subs.filter(forced), "es");
        else sub = bestOf(full, "es") || bestOf(subs, "es");
      }
    }
    return { audio, sub, defAudio, audios, subs, textSub: !sub || isText(sub) };
  }
  function ms(t) {
    const p = t.trim().replace(",", ".").split(":");
    let s = 0;
    p.forEach((x) => s = s * 60 + parseFloat(x));
    return Math.round(s * 1e3);
  }
  function parseVtt(text) {
    const out = [];
    const blocks = String(text || "").replace(/\r/g, "").split(/\n\n+/);
    blocks.forEach((b) => {
      const lines = b.split("\n");
      const i = lines.findIndex((l) => l.indexOf("-->") >= 0);
      if (i < 0) return;
      const [a, z] = lines[i].split("-->");
      const body = lines.slice(i + 1).join("\n").replace(/<[^>]+>/g, "").replace(/\{\\[^}]*\}/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").trim();
      if (body) out.push({ a: ms(a), z: ms(z.trim().split(/\s+/)[0]), t: body });
    });
    return out.sort((x, y) => x.a - y.a);
  }
  function cueAt(cues, tMs) {
    let lo = 0;
    let hi = cues.length - 1;
    let f = -1;
    while (lo <= hi) {
      const m = lo + hi >> 1;
      if (cues[m].a <= tMs) {
        f = m;
        lo = m + 1;
      } else hi = m - 1;
    }
    const out = [];
    for (let i = f; i >= 0 && i > f - 4; i--) if (cues[i].z > tMs) out.unshift(cues[i].t);
    return out.join("\n");
  }

  // src/introdb.js
  var BASE = "https://api.theintrodb.org/v4/media";
  var KEY = "mc.tidb";
  var DAY = 864e5;
  var mem = null;
  function store() {
    if (!mem) mem = load(KEY, {});
    return mem;
  }
  function remember(k, v) {
    const all = store();
    all[k] = { v, ts: Date.now() };
    const keys = Object.keys(all);
    if (keys.length > 400) keys.sort((a, b) => all[a].ts - all[b].ts).slice(0, keys.length - 400).forEach((x) => delete all[x]);
    save(KEY, all);
  }
  var first = (l) => Array.isArray(l) && l.length ? l[0] : null;
  function lookup(ids, season, episode, dur, movie) {
    return __async(this, null, function* () {
      const q = new URLSearchParams();
      if (ids.tvdb) q.set("tvdb_id", String(ids.tvdb));
      else if (ids.tmdb) q.set("tmdb_id", String(ids.tmdb));
      else if (ids.imdb && /^tt\d{7,8}$/.test(ids.imdb)) q.set("imdb_id", ids.imdb);
      else return {};
      if (!movie) {
        if (season == null || episode == null) return {};
        q.set("season", String(season));
        q.set("episode", String(episode));
      }
      if (dur > 300) q.set("duration_ms", String(Math.round(dur * 1e3)));
      const k = q.toString();
      const c = store()[k];
      if (c && Date.now() - c.ts < (c.v && (c.v.intro || c.v.credits) ? 14 * DAY : DAY)) return c.v || {};
      const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = setTimeout(() => ctl && ctl.abort(), 4e3);
      try {
        const r = yield fetch(BASE + "?" + k, { signal: ctl ? ctl.signal : void 0, headers: { Accept: "application/json" } });
        if (r.status === 404) {
          remember(k, null);
          return {};
        }
        if (!r.ok) return {};
        const d = yield r.json();
        const out = {};
        const i = first(d && d.intro);
        if (i && i.end_ms != null) out.intro = [(i.start_ms || 0) / 1e3, i.end_ms / 1e3];
        const cr = first(d && d.credits);
        if (cr && cr.start_ms != null) out.credits = cr.start_ms / 1e3;
        remember(k, out);
        return out;
      } catch (e) {
        return {};
      } finally {
        clearTimeout(timer);
      }
    });
  }

  // src/log.js
  var KEY2 = "mc.log";
  var MAX = 150;
  var version = true ? 1796717051 : 0;
  var uploader = null;
  var upT = null;
  var where = () => "";
  function clean(s) {
    return String(s == null ? "" : s).replace(/((?:api_key|X-Emby-Token|access_token|token|password|pass|pw|key|refresh_token|Authorization)=)[^&\s"']+/gi, "$1***").replace(/(Bearer\s+)[A-Za-z0-9._-]+/g, "$1***").replace(/\/(movie|series|live|timeshift)\/[^/\s]+\/[^/\s]+\//gi, "/$1/***/***/").replace(/("(?:Pw|Password|pass|token|AccessToken|idToken|refreshToken)"\s*:\s*")[^"]*"/gi, '$1***"').slice(0, 600);
  }
  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY2) || "[]");
    } catch (e) {
      return [];
    }
  }
  function write(l) {
    try {
      localStorage.setItem(KEY2, JSON.stringify(l.slice(-MAX)));
    } catch (e) {
    }
  }
  var entries = () => read();
  function clear() {
    write([]);
    schedule();
  }
  function add(level, what, detail) {
    const l = read();
    const e = { t: Date.now(), l: level || "error", m: clean(what) };
    const d = detail == null ? "" : typeof detail === "string" ? detail : (() => {
      try {
        return JSON.stringify(detail);
      } catch (x) {
        return String(detail);
      }
    })();
    if (d) e.d = clean(d);
    let w = "";
    try {
      w = where() || "";
    } catch (x) {
      w = "";
    }
    if (w) e.s = clean(w).slice(0, 120);
    const last = l[l.length - 1];
    if (last && last.m === e.m && last.d === e.d && e.t - last.t < 6e4) {
      last.n = (last.n || 1) + 1;
      last.t = e.t;
    } else l.push(e);
    write(l);
    if (level !== "info") schedule();
  }
  var error = (m, d) => add("error", m, d);
  var warn = (m, d) => add("warn", m, d);
  var info = (m, d) => add("info", m, d);
  function asText(list, title) {
    const p22 = (n) => (n < 10 ? "0" : "") + n;
    const fmt = (t) => {
      const d = new Date(t);
      return d.getFullYear() + "-" + p22(d.getMonth() + 1) + "-" + p22(d.getDate()) + " " + p22(d.getHours()) + ":" + p22(d.getMinutes()) + ":" + p22(d.getSeconds());
    };
    const out = [];
    if (title) out.push("== " + title + " ==");
    (list || []).forEach((e) => {
      out.push(fmt(e.t) + " [" + (e.l || "error") + "]" + (e.n > 1 ? " (x" + e.n + ")" : "") + (e.s ? " {" + e.s + "}" : "") + " " + e.m + (e.d ? "\n    " + e.d : ""));
    });
    return out.join("\n");
  }
  function deviceInfo() {
    const ua = typeof navigator !== "undefined" && navigator.userAgent || "";
    const A2 = window.AndroidApp;
    let nv = 0;
    try {
      nv = A2 && A2.nativeVersion ? A2.nativeVersion() : 0;
    } catch (e) {
      nv = 0;
    }
    return "web " + version + (nv ? " \xB7 apk " + nv : "") + " \xB7 " + ua.slice(0, 160);
  }
  function setUploader(fn) {
    uploader = fn;
  }
  function setWhere(fn) {
    where = fn;
  }
  function schedule() {
    if (!uploader) return;
    clearTimeout(upT);
    upT = setTimeout(() => {
      uploader(read().slice(-80)).catch(() => {
      });
    }, 8e3);
  }
  function uploadNow() {
    clearTimeout(upT);
    return uploader ? uploader(read().slice(-80)) : Promise.resolve();
  }
  var hooked = false;
  function hook2() {
    if (hooked) return;
    hooked = true;
    window.addEventListener("error", (ev) => {
      add("error", "Fallo de la app: " + (ev.message || "desconocido"), (ev.filename ? String(ev.filename).split("/").pop() + ":" + ev.lineno : "") + (ev.error && ev.error.stack ? " " + String(ev.error.stack).split("\n").slice(0, 3).join(" | ") : ""));
    });
    window.addEventListener("unhandledrejection", (ev) => {
      const r = ev.reason;
      add("warn", "Fallo sin atender: " + (r && r.message ? r.message : String(r)), r && r.stack ? String(r.stack).split("\n").slice(0, 3).join(" | ") : "");
    });
    ["warn", "error"].forEach((k) => {
      const orig = console[k];
      console[k] = function() {
        try {
          const a = Array.prototype.slice.call(arguments);
          add(k, a.map((x) => x && x.message ? x.message : typeof x === "string" ? x : (() => {
            try {
              return JSON.stringify(x);
            } catch (e) {
              return String(x);
            }
          })()).join(" "));
        } catch (e) {
        }
        return orig && orig.apply(console, arguments);
      };
    });
  }

  // src/api.js
  var C = null;
  var mem2 = {};
  var USE_PROXY = location.protocol.indexOf("http") === 0;
  function setConfig(c) {
    C = c;
    for (const k in mem2) delete mem2[k];
  }
  function serverBase(server) {
    let s = String(server || C && C.server || "").trim();
    if (!/^https?:\/\//i.test(s)) s = "http://" + s;
    return s.replace(/\/+$/, "");
  }
  var enc = encodeURIComponent;
  function note(url, opts, e) {
    if (/googleapis\.com|theintrodb/i.test(url)) return;
    const u = String(url).replace(/^https?:\/\/[^/]+/i, "");
    warn(e && e.message || "Error", (opts && opts.method || "GET") + " " + u.slice(0, 300));
  }
  function fetchJson(url, opts, ms2) {
    const real = USE_PROXY && !/^\//.test(url) ? "/proxy?u=" + enc(url) : url;
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => {
        const e = new Error("El servidor tarda demasiado en responder");
        note(url, opts, e);
        reject(e);
      }, ms2 || 3e4);
      fetch(real, opts).then((r) => {
        if (!r.ok) {
          const err = new Error("Error del servidor (" + r.status + ")");
          err.status = r.status;
          throw err;
        }
        return r.text();
      }).then((txt2) => {
        clearTimeout(t);
        try {
          resolve(txt2 ? JSON.parse(txt2) : null);
        } catch (e) {
          reject(new Error("Respuesta no v\xE1lida del servidor"));
        }
      }).catch((e) => {
        clearTimeout(t);
        const err = e && e.message === "Failed to fetch" ? new Error("No se pudo conectar con el servidor") : e;
        note(url, opts, err);
        reject(err);
      });
    });
  }
  function call(params, cfg) {
    const c = cfg || C;
    const url = serverBase(c.server) + "/player_api.php?username=" + enc(c.user) + "&password=" + enc(c.pass) + (params ? "&" + params : "");
    return fetchJson(url);
  }
  function cached(key, fn) {
    if (!mem2[key]) mem2[key] = fn().catch((e) => {
      delete mem2[key];
      throw e;
    });
    return mem2[key];
  }
  function xLogin(cfg) {
    return __async(this, null, function* () {
      const d = yield call("", cfg);
      if (!d || !d.user_info) throw new Error("El servidor no respondi\xF3 como se esperaba. Revisa la direcci\xF3n.");
      if (String(d.user_info.auth) === "0") throw new Error("Usuario o contrase\xF1a incorrectos");
      if (d.user_info.status && d.user_info.status !== "Active") throw new Error("La cuenta no est\xE1 activa (" + d.user_info.status + ")");
      return d;
    });
  }
  var arr = (v) => Array.isArray(v) ? v : v && typeof v === "object" ? Object.keys(v).map((k) => v[k]) : [];
  function normMovie(s) {
    const n = cleanName(s.name);
    return {
      kind: "movie",
      id: s.stream_id,
      key: "m" + s.stream_id,
      title: n.title,
      year: n.year || yearOf(s.year || s.releasedate),
      poster: s.stream_icon || "",
      cat: String(s.category_id),
      ext: s.container_extension || "mp4",
      rating: parseFloat(s.rating) || 0,
      tmdb: s.tmdb || s.tmdb_id || null,
      added: +s.added || 0
    };
  }
  function normSeries(s) {
    const n = cleanName(s.name);
    return {
      kind: "series",
      id: s.series_id,
      key: "s" + s.series_id,
      title: n.title,
      year: n.year || yearOf(s.releaseDate || s.release_date || s.year),
      poster: s.cover || "",
      cat: String(s.category_id),
      rating: parseFloat(s.rating) || 0,
      tmdb: s.tmdb || s.tmdb_id || null,
      added: +s.last_modified || 0
    };
  }
  var xVodCats = () => cached("vc", () => call("action=get_vod_categories").then(arr));
  var xSeriesCats = () => cached("sc", () => call("action=get_series_categories").then(arr));
  function xItems(kind, catId) {
    const all = mem2["all" + kind];
    if (catId != null && all) return all.then((list) => list.filter((i) => i.cat === String(catId)));
    const action = kind === "movie" ? "get_vod_streams" : "get_series";
    const norm6 = kind === "movie" ? normMovie : normSeries;
    return cached(
      kind + ":" + (catId == null ? "*" : catId),
      () => call("action=" + action + (catId != null ? "&category_id=" + enc(catId) : "")).then(arr).then((l) => l.map(norm6))
    ).then((l) => catId == null ? (mem2["all" + kind] = Promise.resolve(l), l) : l);
  }
  var xMovieInfo = (id) => cached("vi" + id, () => call("action=get_vod_info&vod_id=" + enc(id)));
  function xSeriesInfo(id) {
    return cached(
      "si" + id,
      () => call("action=get_series_info&series_id=" + enc(id)).then((d) => {
        const seasons = {};
        const eps = d && d.episodes;
        if (Array.isArray(eps)) {
          eps.forEach((list, i) => arr(list).forEach((e) => {
            const s = String(e.season || i + 1);
            (seasons[s] = seasons[s] || []).push(e);
          }));
        } else if (eps) {
          Object.keys(eps).forEach((s) => seasons[s] = arr(eps[s]));
        }
        Object.keys(seasons).forEach((s) => seasons[s].sort((a, b) => (+a.episode_num || 0) - (+b.episode_num || 0)));
        return { info: d && d.info || {}, seasons };
      })
    );
  }
  function xMovieUrl(item) {
    return serverBase() + "/movie/" + enc(C.user) + "/" + enc(C.pass) + "/" + item.id + "." + (item.ext || "mp4");
  }
  function xEpisodeUrl(ep) {
    return serverBase() + "/series/" + enc(C.user) + "/" + enc(C.pass) + "/" + ep.id + "." + (ep.container_extension || "mp4");
  }
  var TICKS = 1e7;
  function deviceId() {
    let d = load("mc.devid", null);
    if (!d) {
      d = "micine-" + uid() + uid();
      save("mc.devid", d);
    }
    return d;
  }
  function deviceName() {
    const own = load("mc.devlabel", null);
    if (own) return own;
    const A2 = window.AndroidApp;
    if (A2 && A2.isTV && A2.isTV()) return "Mi Cine (Android TV)";
    if (A2) return "Mi Cine (Android)";
    if (window.webOS || window.PalmSystem) return "Mi Cine (LG)";
    return "Mi Cine (navegador)";
  }
  function clientQuery() {
    return "X-Emby-Client=" + enc("Mi Cine") + "&X-Emby-Device-Name=" + enc(deviceName()) + "&X-Emby-Device-Id=" + enc(deviceId()) + "&X-Emby-Client-Version=1.0.0";
  }
  function eUrl(path, params, cfg) {
    const c = cfg || C;
    return serverBase(c.server) + "/emby" + path + (path.indexOf("?") >= 0 ? "&" : "?") + (params ? params + "&" : "") + (c.token ? "X-Emby-Token=" + enc(c.token) + "&" : "") + clientQuery();
  }
  function relogin() {
    return __async(this, null, function* () {
      const r = yield eLogin(C);
      C.token = r.token;
      C.userId = r.userId;
      const saved = S.cfg();
      if (saved) S.setCfg(Object.assign(saved, { token: r.token, userId: r.userId }));
    });
  }
  function eGet(path, params) {
    return fetchJson(eUrl(path, params)).catch((e) => {
      if (e.status !== 401 || !C.pass) throw e;
      return relogin().then(() => fetchJson(eUrl(path, params)));
    });
  }
  function ePost(path, params, body, json) {
    return fetchJson(eUrl(path, params), {
      method: "POST",
      headers: { "Content-Type": json ? "application/json" : "application/x-www-form-urlencoded" },
      body: body || ""
    });
  }
  function isEmby(server) {
    return __async(this, null, function* () {
      try {
        const d = yield fetchJson(serverBase(server) + "/emby/System/Info/Public", null, 1e4);
        return !!(d && (d.ServerName || d.Version || d.Id));
      } catch (e) {
        return false;
      }
    });
  }
  function eLogin(cfg) {
    return __async(this, null, function* () {
      let d;
      try {
        d = yield fetchJson(eUrl("/Users/AuthenticateByName", "", { server: cfg.server }), {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: "Username=" + enc(cfg.user) + "&Pw=" + enc(cfg.pass) + "&Password=" + enc(cfg.pass)
        }, 2e4);
      } catch (e) {
        if (e.status === 401 || e.status === 403) throw new Error("Usuario o contrase\xF1a incorrectos");
        throw e;
      }
      if (!d || !d.AccessToken || !d.User) throw new Error("El servidor Emby no respondi\xF3 como se esperaba");
      return { type: "emby", token: d.AccessToken, userId: d.User.Id, userName: d.User.Name };
    });
  }
  var img = (id, tag, type, size) => tag ? serverBase() + "/emby/Items/" + id + "/Images/" + (type || "Primary") + "?" + (size || "maxHeight=450") + "&quality=90&tag=" + enc(tag) : "";
  var ticksToSec = (t) => t ? Math.round(t / TICKS) : 0;
  function eNorm(it, kind, libId) {
    const n = cleanName(it.Name);
    const genres = it.Genres || [];
    return {
      kind,
      id: it.Id,
      key: (kind === "movie" ? "m" : "s") + it.Id,
      title: n.title,
      year: it.ProductionYear || n.year,
      poster: img(it.Id, it.ImageTags && it.ImageTags.Primary),
      cat: "L" + libId,
      cats: ["L" + libId].concat(genres.map((g) => "G" + g)),
      genres,
      cert: it.OfficialRating || "",
      rating: +it.CommunityRating || 0,
      tmdb: it.ProviderIds && (it.ProviderIds.Tmdb || it.ProviderIds.tmdb) || null,
      added: it.DateCreated ? Math.floor(Date.parse(it.DateCreated) / 1e3) || 0 : 0,
      premiere: it.PremiereDate ? Date.parse(it.PremiereDate) || 0 : 0
    };
  }
  var eViews = () => cached("ev", () => eGet("/Users/" + C.userId + "/Views").then((d) => d && d.Items || []));
  function eLibs(kind) {
    return eViews().then((v) => {
      const want = kind === "movie" ? "movies" : "tvshows";
      const libs = v.filter((x) => x.CollectionType === want);
      return libs.concat(v.filter((x) => !x.CollectionType || x.CollectionType === "mixed"));
    });
  }
  function eAll(kind) {
    return cached("ea" + kind, () => __async(null, null, function* () {
      const libs = yield eLibs(kind);
      const type = kind === "movie" ? "Movie" : "Series";
      const seen = {};
      const out = [];
      yield Promise.all(libs.map((lib) => __async(null, null, function* () {
        const d = yield eGet(
          "/Users/" + C.userId + "/Items",
          "ParentId=" + enc(lib.Id) + "&Recursive=true&IncludeItemTypes=" + type + "&Fields=" + enc("ProductionYear,PremiereDate,Genres,OfficialRating,ProviderIds,DateCreated,CommunityRating") + "&EnableImageTypes=Primary&ImageTypeLimit=1&EnableUserData=false&SortBy=SortName"
        );
        (d && d.Items || []).forEach((it) => {
          if (seen[it.Id]) return;
          seen[it.Id] = 1;
          out.push(eNorm(it, kind, lib.Id));
        });
      })));
      return out;
    }));
  }
  var KID_GENRE = /anima|famil|infantil|kids|child|niñ/i;
  function eCats(kind) {
    return cached("ec" + kind, () => __async(null, null, function* () {
      const [libs, all] = yield Promise.all([eLibs(kind), eAll(kind)]);
      const used = {};
      all.forEach((i) => used[i.cat] = (used[i.cat] || 0) + 1);
      const out = libs.filter((l) => used["L" + l.Id]).map((l) => ({ category_id: "L" + l.Id, category_name: l.Name }));
      if (out.length <= 3) {
        const count = {};
        all.forEach((i) => i.genres.forEach((g) => count[g] = (count[g] || 0) + 1));
        Object.keys(count).filter((g) => count[g] >= 3 || KID_GENRE.test(g)).sort((a, b) => count[b] - count[a]).forEach((g) => out.push({ category_id: "G" + g, category_name: g }));
      }
      return out;
    }));
  }
  var XMAS_TAGS = ["Christmas", "christmas", "Navidad", "navidad", "Xmas", "Christmas Eve", "christmas eve", "Santa Claus", "santa claus", "Christmas Party", "Christmas Movie", "Christmas Tree", "Nochebuena", "Pap\xE1 Noel", "Navide\xF1a", "Navide\xF1o"];
  function eXmas() {
    return cached("exmas", () => __async(null, null, function* () {
      const q = "/Users/" + C.userId + "/Items";
      const common = "&Recursive=true&IncludeItemTypes=Movie&EnableImageTypes=None&EnableUserData=false&Fields=" + enc("ProviderIds");
      const tags = XMAS_TAGS.join("|");
      const [a, b] = yield Promise.all([
        eGet(q, "Tags=" + enc(tags) + common).catch(() => null),
        eGet(q, "Genres=" + enc(tags) + common).catch(() => null)
      ]);
      const keys = {};
      [a, b].forEach((d) => (d && d.Items || []).forEach((it) => keys["m" + it.Id] = 1));
      return Object.keys(keys);
    }));
  }
  function eItems(kind, catId) {
    return eAll(kind).then((l) => catId == null ? l : l.filter((i) => inCat(i, catId)));
  }
  function eDetails(id) {
    return cached("ed" + id, () => eGet("/Users/" + C.userId + "/Items/" + id, "Fields=" + enc("Overview,Genres,People,ProviderIds,OfficialRating,Studios")));
  }
  function eInfo(d) {
    const bdTag = d.BackdropImageTags && d.BackdropImageTags[0];
    return {
      plot: d.Overview || "",
      genre: (d.Genres || []).slice(0, 3).join(", "),
      duration_secs: ticksToSec(d.RunTimeTicks) || null,
      cast: (d.People || []).filter((p) => p.Type === "Actor").slice(0, 5).map((p) => p.Name).join(", "),
      // Reparto con foto (actores primero, luego dirección)
      people: (d.People || []).filter((p) => p.Type === "Actor" || p.Type === "Director").sort((a, b) => (a.Type === "Actor" ? 0 : 1) - (b.Type === "Actor" ? 0 : 1)).slice(0, 25).map((p) => ({
        id: p.Id,
        name: p.Name,
        role: p.Type === "Director" ? "Direcci\xF3n" : p.Role || "",
        img: img(p.Id, p.PrimaryImageTag, "Primary", "maxHeight=360")
      })),
      // Dirección y productoras (se pueden pulsar para ver todo lo suyo)
      directors: (d.People || []).filter((p) => p.Type === "Director").slice(0, 3).map((p) => ({ id: p.Id, name: p.Name, img: img(p.Id, p.PrimaryImageTag, "Primary", "maxHeight=360") })),
      studios: (d.Studios || []).filter((x) => x && x.Name).slice(0, 4).map((x) => ({ id: x.Id || null, name: x.Name })),
      tmdb: d.ProviderIds && (d.ProviderIds.Tmdb || d.ProviderIds.tmdb) || null,
      backdrop_path: bdTag ? [img(d.Id, bdTag, "Backdrop/0", "maxWidth=1920")] : []
    };
  }
  var eMovieInfo = (id) => eDetails(id).then((d) => ({ info: eInfo(d || {}) }));
  function eSeriesInfo(id) {
    return cached("es" + id, () => __async(null, null, function* () {
      const [d, eps] = yield Promise.all([
        eDetails(id),
        eGet("/Shows/" + id + "/Episodes", "UserId=" + enc(C.userId) + "&Fields=Overview&EnableImageTypes=Primary,Thumb&EnableUserData=false")
      ]);
      const seasons = {};
      (eps && eps.Items || []).forEach((e) => {
        const s = String(e.ParentIndexNumber != null ? e.ParentIndexNumber : 1);
        const secs = ticksToSec(e.RunTimeTicks);
        (seasons[s] = seasons[s] || []).push({
          id: e.Id,
          season: +s,
          episode_num: e.IndexNumber || seasons[s].length + 1,
          title: e.Name || "",
          info: {
            plot: e.Overview || "",
            movie_image: img(e.Id, e.ImageTags && (e.ImageTags.Primary || e.ImageTags.Thumb), e.ImageTags && e.ImageTags.Primary ? "Primary" : "Thumb", "maxWidth=400"),
            duration: secs ? Math.round(secs / 60) + " min" : ""
          }
        });
      });
      Object.keys(seasons).forEach((s) => seasons[s].sort((a, b) => a.episode_num - b.episode_num));
      if (seasons["0"] && Object.keys(seasons).length > 1) {
        const sp = seasons["0"];
        delete seasons["0"];
        seasons["0"] = sp;
      }
      return { info: eInfo(d || {}), seasons };
    }));
  }
  function similar(item, limit) {
    return __async(this, null, function* () {
      if (!isE()) return [];
      const n = limit || 16;
      return cached("sim" + n + item.key, () => __async(null, null, function* () {
        const d = yield eGet("/Items/" + item.id + "/Similar", "UserId=" + enc(C.userId) + "&Limit=" + n + "&EnableImageTypes=Primary&EnableUserData=false");
        return (d && d.Items || []).filter((x) => x.Type === "Movie" || x.Type === "Series").map((x) => (x.Type === "Movie" ? "m" : "s") + x.Id);
      }));
    });
  }
  function markers(item, ep) {
    return __async(this, null, function* () {
      if (!isE()) return {};
      const id = ep ? ep.id : item.id;
      return cached("mk" + id, () => __async(null, null, function* () {
        const d = yield eGet("/Users/" + C.userId + "/Items/" + id, "Fields=Chapters");
        const ch = d && d.Chapters || [];
        const at = (c) => (c.StartPositionTicks || 0) / TICKS;
        const out = {};
        const type = (t) => ch.filter((c) => c.MarkerType === t)[0];
        const is = type("IntroStart");
        const ie = type("IntroEnd");
        const cs = type("CreditsStart");
        if (ie) out.intro = [is ? at(is) : 0, at(ie)];
        if (cs) out.credits = at(cs);
        if (!out.intro) {
          const i = ch.findIndex((c) => /^(intro|opening|cabecera|apertura|sintonía)\b/i.test(c.Name || ""));
          if (i >= 0 && ch[i + 1]) out.intro = [at(ch[i]), at(ch[i + 1])];
        }
        if (!out.credits) {
          const c = ch.filter((x) => /(cr[eé]ditos|credits|ending|outro)\b/i.test(x.Name || ""))[0];
          if (c && at(c) > 60) out.credits = at(c);
        }
        out.real = !!cs;
        if (!out.intro || !out.credits) {
          try {
            const sd = ep ? yield eDetails(item.id) : d;
            const pi = sd && sd.ProviderIds || {};
            const ids = { tvdb: pi.Tvdb || pi.tvdb, tmdb: pi.Tmdb || pi.tmdb, imdb: pi.Imdb || pi.imdb };
            const dur = d && d.RunTimeTicks ? d.RunTimeTicks / TICKS : 0;
            const x = yield lookup(ids, ep ? ep.season : null, ep ? ep.num : null, dur, !ep);
            if (!out.intro && x.intro) {
              out.intro = x.intro;
              out.introSrc = "tidb";
            }
            if (!out.credits && x.credits && (!dur || x.credits < dur - 5)) {
              out.credits = x.credits;
              out.real = true;
            }
          } catch (e) {
          }
        }
        if (out.intro && (out.intro[1] - out.intro[0] < 5 || out.intro[1] - out.intro[0] > 600)) delete out.intro;
        return out;
      })).catch(() => ({}));
    });
  }
  function boxSets() {
    if (!isE()) return Promise.resolve([]);
    return cached("bs", () => eGet("/Users/" + C.userId + "/Items", "IncludeItemTypes=BoxSet&Recursive=true&EnableImageTypes=None&EnableUserData=false").then((d) => (d && d.Items || []).map((x) => ({ id: x.Id, name: x.Name || "" })))).catch(() => []);
  }
  function boxSetItems(id) {
    return cached("bsi2" + id, () => eGet("/Users/" + C.userId + "/Items", "ParentId=" + enc(id) + "&IncludeItemTypes=Movie,Series&Recursive=true&EnableImageTypes=None&EnableUserData=false").then((d) => (d && d.Items || []).map((x) => (x.Type === "Series" ? "s" : "m") + x.Id))).catch(() => []);
  }
  function studioKeys(st3) {
    if (!isE() || !st3) return Promise.resolve([]);
    const q = st3.id ? "StudioIds=" + enc(st3.id) : "Studios=" + enc(st3.name);
    return cached("stu" + (st3.id || st3.name), () => eGet("/Users/" + C.userId + "/Items", q + "&Recursive=true&IncludeItemTypes=Movie,Series&EnableImageTypes=None&EnableUserData=false&SortBy=ProductionYear&SortOrder=Descending").then((d) => (d && d.Items || []).map((x) => (x.Type === "Series" ? "s" : "m") + x.Id)));
  }
  function searchPeople(q) {
    return __async(this, null, function* () {
      if (!isE() || String(q || "").trim().length < 3) return [];
      const d = yield eGet("/Persons", "SearchTerm=" + enc(q.trim()) + "&Limit=12&Recursive=true&UserId=" + enc(C.userId) + "&Fields=" + enc("PrimaryImageAspectRatio"));
      return (d && d.Items || []).map((p) => ({
        id: p.Id,
        name: p.Name,
        role: "",
        img: img(p.Id, p.ImageTags && p.ImageTags.Primary, "Primary", "maxHeight=360")
      }));
    });
  }
  function person(p) {
    return __async(this, null, function* () {
      if (!isE()) return { info: { name: p.name }, keys: [] };
      return cached("per" + p.id, () => __async(null, null, function* () {
        const [d, items2] = yield Promise.all([
          eGet("/Users/" + C.userId + "/Items/" + p.id, "Fields=" + enc("Overview,ProviderIds,ProductionLocations,PremiereDate,EndDate")).catch(() => null),
          eGet("/Users/" + C.userId + "/Items", "PersonIds=" + enc(p.id) + "&Recursive=true&IncludeItemTypes=Movie,Series&EnableImageTypes=None&EnableUserData=false&SortBy=ProductionYear&SortOrder=Descending")
        ]);
        const info2 = {
          name: d && d.Name || p.name,
          bio: d && d.Overview || "",
          born: d && d.PremiereDate ? d.PremiereDate.slice(0, 10) : "",
          died: d && d.EndDate ? d.EndDate.slice(0, 10) : "",
          place: d && d.ProductionLocations && d.ProductionLocations[0] || "",
          img: d && d.ImageTags && d.ImageTags.Primary ? img(d.Id, d.ImageTags.Primary, "Primary", "maxHeight=600") : p.img || "",
          tmdb: d && d.ProviderIds && (d.ProviderIds.Tmdb || d.ProviderIds.tmdb) || null
        };
        const keys = (items2 && items2.Items || []).map((x) => (x.Type === "Movie" ? "m" : "s") + x.Id);
        return { info: info2, keys };
      }));
    });
  }
  var WEB_PROFILE = {
    MaxStreamingBitrate: 12e7,
    MaxStaticBitrate: 12e7,
    MusicStreamingTranscodingBitrate: 192e3,
    DirectPlayProfiles: [
      { Container: "mp4,m4v,mov", Type: "Video", VideoCodec: "h264,hevc,vp9,av1", AudioCodec: "aac,mp3,ac3,eac3,opus,flac" },
      { Container: "mkv,webm", Type: "Video", VideoCodec: "h264,hevc,vp8,vp9,av1", AudioCodec: "aac,mp3,ac3,eac3,opus,vorbis,flac" },
      { Container: "ts,mpegts", Type: "Video", VideoCodec: "h264,hevc", AudioCodec: "aac,mp3,ac3,eac3" }
    ],
    TranscodingProfiles: [
      { Container: "ts", Type: "Video", AudioCodec: "aac,ac3", VideoCodec: "h264", Context: "Streaming", Protocol: "hls", MaxAudioChannels: "6", MinSegments: "1", BreakOnNonKeyFrames: true }
    ],
    ContainerProfiles: [],
    CodecProfiles: [],
    SubtitleProfiles: [{ Format: "vtt", Method: "External" }, { Format: "srt", Method: "External" }]
  };
  var lastPlay = null;
  function staticUrl(id, src, playSession) {
    return serverBase() + "/emby/Videos/" + id + "/stream" + (src && src.Container ? "." + src.Container.split(",")[0] : "") + "?Static=true" + (src ? "&MediaSourceId=" + enc(src.Id) : "") + "&X-Emby-Token=" + enc(C.token) + "&DeviceId=" + enc(deviceId()) + (playSession ? "&PlaySessionId=" + enc(playSession) : "");
  }
  function profileFor(native, maxBitrate2) {
    if (native && !exoPlayer()) {
      const p = JSON.parse(JSON.stringify(WEB_PROFILE));
      p.TranscodingProfiles[0].VideoCodec = "h264,hevc";
      if (maxBitrate2) p.MaxStreamingBitrate = p.MaxStaticBitrate = maxBitrate2;
      return p;
    }
    if (!native && !isWebOS() && !maxBitrate2) return WEB_PROFILE;
    return deviceProfile(WEB_PROFILE, maxBitrate2);
  }
  function audioOk(profile, a) {
    const c = String(a.Codec || "").toLowerCase();
    if (!c) return true;
    const lists = (profile && profile.DirectPlayProfiles || []).map((x) => String(x.AudioCodec || "").toLowerCase()).filter(Boolean);
    if (!lists.length) return true;
    const alias = { dca: "dts", "dts-hd": "dts", dtshd: "dts", mlp: "truehd" };
    const k = alias[c] || c;
    return lists.some((l) => l.split(",").some((x) => (alias[x] || x) === k));
  }
  function ePlayUrl(id, startSec, native, opt) {
    return __async(this, null, function* () {
      opt = opt || {};
      const mb = opt.maxBitrate || 0;
      const info2 = (extra) => ePost(
        "/Items/" + id + "/PlaybackInfo",
        "UserId=" + enc(C.userId) + "&StartTimeTicks=" + (native && !extra ? Math.floor((startSec || 0) * TICKS) : 0) + "&IsPlayback=true&AutoOpenLiveStream=true&MaxStreamingBitrate=" + (mb || 12e7) + (extra || ""),
        JSON.stringify({ DeviceProfile: profileFor(native, mb) }),
        true
      );
      let src = null;
      let session = null;
      try {
        const d = yield info2();
        src = d && d.MediaSources && d.MediaSources[0];
        session = d && d.PlaySessionId;
      } catch (e) {
        console.warn("PlaybackInfo", e && e.message);
      }
      let url = null;
      let transcoding = false;
      const ch = src && opt.pref ? choose(src.MediaStreams, opt.pref, opt.pick) : null;
      const exo = native && exoPlayer();
      const exoTx = exo && src && (!src.SupportsDirectPlay || !!opt.forceTranscode || !!(ch && ch.audio && !audioOk(profileFor(native, mb), ch.audio)));
      const legacy = native && !exo;
      const audioNow = ch && ch.audio ? ch.audio : src ? (src.MediaStreams || []).filter((x) => x.Type === "Audio" && x.IsDefault)[0] || (src.MediaStreams || []).filter((x) => x.Type === "Audio")[0] : null;
      const legTx = legacy && src && (!src.SupportsDirectPlay || !!(audioNow && !audioOk(profileFor(native, mb), audioNow)));
      const otherAudio = (!exo || exoTx) && !!(ch && ch.audio && ch.defAudio && ch.audio.Index !== ch.defAudio.Index);
      const burn = (!exo || exoTx) && !!(ch && ch.sub && !ch.textSub);
      const tooBig = !!(mb && src && (!src.Bitrate || src.Bitrate > mb));
      const force = !!opt.forceTranscode;
      if (src && (otherAudio || burn || tooBig || force || exoTx || legTx)) {
        try {
          const d2 = yield info2("&MediaSourceId=" + enc(src.Id) + (ch && ch.audio ? "&AudioStreamIndex=" + ch.audio.Index : audioNow && legTx ? "&AudioStreamIndex=" + audioNow.Index : "") + (burn ? "&SubtitleStreamIndex=" + ch.sub.Index : "") + "&EnableDirectPlay=false&EnableDirectStream=false");
          const s2 = d2 && d2.MediaSources && d2.MediaSources[0];
          if (s2 && s2.TranscodingUrl) {
            url = serverBase() + "/emby" + (s2.TranscodingUrl.charAt(0) === "/" ? "" : "/") + s2.TranscodingUrl.replace(/^\/emby/i, "");
            if (ch && ch.audio && !/AudioStreamIndex=/i.test(url)) url += "&AudioStreamIndex=" + ch.audio.Index;
            if (mb && !/VideoBitrate=/i.test(url)) url += "&VideoBitrate=" + Math.max(5e5, mb - 4e5);
            if (burn && !/SubtitleStreamIndex=/i.test(url)) url += "&SubtitleStreamIndex=" + ch.sub.Index + "&SubtitleMethod=Encode";
            session = d2.PlaySessionId || session;
            transcoding = true;
          }
        } catch (e) {
          console.warn("PlaybackInfo (idioma)", e && e.message);
        }
      }
      if (url) {
      } else if (native && !exo || !src || src.SupportsDirectPlay || !exo && src.SupportsDirectStream || !src.TranscodingUrl) {
        url = staticUrl(id, src, session);
      } else {
        url = serverBase() + "/emby" + (src.TranscodingUrl.charAt(0) === "/" ? "" : "/") + src.TranscodingUrl.replace(/^\/emby/i, "");
        transcoding = true;
      }
      const subUrl = ch && ch.sub && ch.textSub && src && !(exo && !transcoding) ? serverBase() + "/emby/Videos/" + id + "/" + enc(src.Id) + "/Subtitles/" + ch.sub.Index + "/0/Stream.vtt?api_key=" + enc(C.token) : null;
      lastPlay = { id, src: src && src.Id, session, transcoding };
      const body = { ItemId: id, MediaSourceId: src && src.Id, PlaySessionId: session, PositionTicks: Math.floor((startSec || 0) * TICKS), PlayMethod: transcoding ? "Transcode" : "DirectPlay", CanSeek: true };
      if (ch && ch.audio) body.AudioStreamIndex = ch.audio.Index;
      if (ch) body.SubtitleStreamIndex = ch.sub ? ch.sub.Index : -1;
      ePost("/Sessions/Playing", "", JSON.stringify(body), true).catch(() => {
      });
      let tracks = null;
      if (exo && src && !transcoding) {
        const ms2 = src.MediaStreams || [];
        const audios = ms2.filter((x) => x.Type === "Audio" && !x.IsExternal);
        const inner = ms2.filter((x) => x.Type === "Subtitle" && !x.IsExternal);
        const outer = ms2.filter((x) => x.Type === "Subtitle" && x.IsExternal && x.IsTextSubtitleStream !== false);
        const subs = inner.map((x) => ({ idx: x.Index, label: label(x) })).concat(outer.map((x) => ({
          idx: x.Index,
          label: label(x),
          ext: true,
          lang: x.Language || "",
          url: serverBase() + "/emby/Videos/" + id + "/" + enc(src.Id) + "/Subtitles/" + x.Index + "/0/Stream.vtt?api_key=" + enc(C.token)
        })));
        const pos = (list, s) => s ? list.map((x) => x.Index).indexOf(s.Index) : -1;
        tracks = {
          audio: audios.map((x) => ({ idx: x.Index, label: label(x) })),
          subtitles: subs,
          aPos: ch && ch.audio ? pos(audios, ch.audio) : -1,
          sPos: ch ? ch.sub ? subs.map((x) => x.idx).indexOf(ch.sub.Index) : -1 : -2
        };
      }
      return { url, subUrl, tracks, choice: ch, transcoding, bitrate: src && src.Bitrate ? src.Bitrate : 0, video: src ? (src.MediaStreams || []).filter((x) => x.Type === "Video")[0] || null : null, audio: ch && ch.audio ? ch.audio : src ? (src.MediaStreams || []).filter((x) => x.Type === "Audio")[0] || null : null };
    });
  }
  function fetchText(url, ms2) {
    const real = USE_PROXY && !/^\//.test(url) ? "/proxy?u=" + enc(url) : url;
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error("El servidor tarda demasiado")), ms2 || 2e4);
      fetch(real).then((r) => {
        if (!r.ok) throw new Error("Error " + r.status);
        return r.text();
      }).then((x) => {
        clearTimeout(t);
        resolve(x);
      }, (e) => {
        clearTimeout(t);
        reject(e);
      });
    });
  }
  function eStopped(posSec) {
    const p = lastPlay;
    if (!p) return;
    lastPlay = null;
    ePost("/Sessions/Playing/Stopped", "", JSON.stringify({ ItemId: p.id, MediaSourceId: p.src, PlaySessionId: p.session, PositionTicks: Math.floor((posSec || 0) * TICKS) }), true).catch(() => {
    });
    if (p.transcoding) {
      fetchJson(eUrl("/Videos/ActiveEncodings", "DeviceId=" + enc(deviceId()) + (p.session ? "&PlaySessionId=" + enc(p.session) : "")), { method: "DELETE" }).catch(() => {
      });
    }
  }
  var isE = () => C && C.type === "emby";
  var christmasKeys = () => isE() ? eXmas() : Promise.resolve([]);
  function inCat(i, id) {
    return i.cat === id || !!(i.cats && i.cats.indexOf(id) >= 0);
  }
  function login(cfg) {
    return __async(this, null, function* () {
      if (yield isEmby(cfg.server)) return eLogin(cfg);
      try {
        yield xLogin(cfg);
        return { type: "xtream" };
      } catch (e) {
        if (e.status === 404) throw new Error("En esa direcci\xF3n no hay un servidor Emby ni Xtream. Revisa el servidor y el puerto.");
        throw e;
      }
    });
  }
  var vodCategories = () => isE() ? eCats("movie") : xVodCats();
  var seriesCategories = () => isE() ? eCats("series") : xSeriesCats();
  var categories = (kind) => kind === "movie" ? vodCategories() : seriesCategories();
  var items = (kind, catId) => {
    const p = isE() ? eItems(kind, catId) : xItems(kind, catId);
    if (!catId) p.then((l) => {
      try {
        rememberIds(l);
      } catch (e) {
      }
    }, () => {
    });
    return p;
  };
  var movieInfo = (id) => isE() ? eMovieInfo(id) : xMovieInfo(id);
  var seriesInfo = (id) => isE() ? eSeriesInfo(id) : xSeriesInfo(id);
  function playUrl(item, ep, startSec, native, opt) {
    if (isE()) return ePlayUrl(ep ? ep.id : item.id, startSec, native, opt);
    return Promise.resolve({ url: ep ? xEpisodeUrl(ep) : xMovieUrl(item), subUrl: null, choice: null });
  }
  function stopped(posSec) {
    if (isE()) eStopped(posSec);
  }
  var canRemote = () => isE() && !!C.token;
  function remoteSocketUrl() {
    if (!canRemote()) return null;
    return serverBase(C.server).replace(/^http/i, "ws") + "/embywebsocket?api_key=" + enc(C.token) + "&deviceId=" + enc(deviceId());
  }
  function remoteCapabilities() {
    return ePost("/Sessions/Capabilities/Full", "", JSON.stringify({
      PlayableMediaTypes: ["Video"],
      SupportedCommands: ["DisplayMessage", "SetAudioStreamIndex", "SetSubtitleStreamIndex"],
      SupportsMediaControl: true,
      SupportsPersistentIdentifier: true
    }), true);
  }
  function remoteTargets() {
    return __async(this, null, function* () {
      if (!canRemote()) return [];
      const l = yield eGet("/Sessions", "ControllableByUserId=" + enc(C.userId) + "&ActiveWithinSeconds=900");
      return (Array.isArray(l) ? l : []).filter((s) => s.SupportsRemoteControl && s.Client === "Mi Cine" && s.DeviceId !== deviceId()).map((s) => ({ id: s.Id, device: s.DeviceId, name: s.DeviceName || "Mi Cine", now: s.NowPlayingItem ? (s.NowPlayingItem.SeriesName ? s.NowPlayingItem.SeriesName + " \xB7 " : "") + s.NowPlayingItem.Name : "" }));
    });
  }
  function remoteState(deviceIdOf) {
    return __async(this, null, function* () {
      const l = yield eGet("/Sessions", "DeviceId=" + enc(deviceIdOf));
      const s = Array.isArray(l) ? l[0] : null;
      if (!s) return { gone: true };
      if (!s.NowPlayingItem) return null;
      const n = s.NowPlayingItem;
      const ps = s.PlayState || {};
      return {
        title: (n.SeriesName ? n.SeriesName + " \xB7 " : "") + n.Name,
        pos: (ps.PositionTicks || 0) / TICKS,
        dur: (n.RunTimeTicks || 0) / TICKS,
        paused: !!ps.IsPaused
      };
    });
  }
  function remoteSend(sessionId, data) {
    return ePost("/Sessions/" + enc(sessionId) + "/Message", "", JSON.stringify({ Header: "MiCine", Text: JSON.stringify(data), TimeoutMs: 1e3 }), true);
  }
  function remoteCommand(sessionId, cmd, sec) {
    return ePost("/Sessions/" + enc(sessionId) + "/Playing/" + cmd, sec != null ? "SeekPositionTicks=" + Math.floor(sec * TICKS) : "", "");
  }
  function reportProgress(posSec, paused) {
    if (!isE() || !lastPlay) return;
    ePost("/Sessions/Playing/Progress", "", JSON.stringify({ ItemId: lastPlay.id, MediaSourceId: lastPlay.src, PlaySessionId: lastPlay.session, PositionTicks: Math.floor((posSec || 0) * TICKS), IsPaused: !!paused, CanSeek: true, EventName: "TimeUpdate" }), true).catch(() => {
    });
  }
  function itemByKey(key) {
    return __async(this, null, function* () {
      const l = yield items(key.charAt(0) === "s" ? "series" : "movie", null);
      return l.filter((i) => i.key === key)[0] || null;
    });
  }

  // src/sha256.js
  var K = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ];
  function utf8(s) {
    const out = [];
    const e = unescape(encodeURIComponent(s));
    for (let i = 0; i < e.length; i++) out.push(e.charCodeAt(i));
    return out;
  }
  function sha256(str) {
    const b = utf8(str);
    const bits = b.length * 8;
    b.push(128);
    while (b.length % 64 !== 56) b.push(0);
    for (let i = 7; i >= 0; i--) b.push(i >= 4 ? 0 : bits >>> i * 8 & 255);
    const H = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225];
    const w = new Array(64);
    const r = (x, n) => x >>> n | x << 32 - n;
    for (let o = 0; o < b.length; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = b[o + i * 4] << 24 | b[o + i * 4 + 1] << 16 | b[o + i * 4 + 2] << 8 | b[o + i * 4 + 3];
      for (let i = 16; i < 64; i++) {
        const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ w[i - 15] >>> 3;
        const s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ w[i - 2] >>> 10;
        w[i] = w[i - 16] + s0 + w[i - 7] + s1 | 0;
      }
      let [a, bb, c, d, e, f, g, hh] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = hh + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + (e & f ^ ~e & g) + K[i] + w[i] | 0;
        const t2 = (r(a, 2) ^ r(a, 13) ^ r(a, 22)) + (a & bb ^ a & c ^ bb & c) | 0;
        hh = g;
        g = f;
        f = e;
        e = d + t1 | 0;
        d = c;
        c = bb;
        bb = a;
        a = t1 + t2 | 0;
      }
      H[0] = H[0] + a | 0;
      H[1] = H[1] + bb | 0;
      H[2] = H[2] + c | 0;
      H[3] = H[3] + d | 0;
      H[4] = H[4] + e | 0;
      H[5] = H[5] + f | 0;
      H[6] = H[6] + g | 0;
      H[7] = H[7] + hh | 0;
    }
    return H.map((x) => ("00000000" + (x >>> 0).toString(16)).slice(-8)).join("");
  }

  // src/cloud.js
  var LS2 = window.localStorage;
  var enc2 = encodeURIComponent;
  var conf = () => window.MICINE_FB || FIREBASE;
  var enabled = () => !!(conf().apiKey && conf().projectId);
  var AUTH = () => conf().authBase || "https://identitytoolkit.googleapis.com/v1";
  var TOKEN = () => conf().tokenBase || "https://securetoken.googleapis.com/v1";
  var FS = () => (conf().fsBase || "https://firestore.googleapis.com/v1") + "/projects/" + conf().projectId + "/databases/(default)/documents";
  var docName = (p) => "projects/" + conf().projectId + "/databases/(default)/documents/" + p;
  function get(k, d) {
    try {
      const v = LS2.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  }
  function put(k, v) {
    try {
      if (v == null) LS2.removeItem(k);
      else LS2.setItem(k, JSON.stringify(v));
    } catch (e) {
    }
  }
  var SYNC = /^mc\.(cfg|profiles|pin|theme|groups|devreq|trakt\.shared|ids|(prog|hist|seen|lists|sort|bsort|filt|shist|tlang)\.[a-z0-9]+)$/i;
  var isSynced = (k) => SYNC.test(k);
  var fieldOf = (k) => k.replace(/\./g, "__");
  var keyOf = (f) => f.replace(/__/g, ".");
  var LOCAL_CFG = ["token", "userId", "oldServer"];
  function localValue(k) {
    const v = LS2.getItem(k);
    if (v == null || k !== "mc.cfg") return v;
    try {
      const c = JSON.parse(v);
      LOCAL_CFG.forEach((x) => delete c[x]);
      return JSON.stringify(c);
    } catch (e) {
      return v;
    }
  }
  var sameSrv = (a, b) => String(a || "").replace(/^https?:\/\//i, "").replace(/\/+$/, "").toLowerCase() === String(b || "").replace(/^https?:\/\//i, "").replace(/\/+$/, "").toLowerCase();
  function applyValue(k, v) {
    if (v == null) return LS2.removeItem(k);
    if (k === "mc.cfg") {
      try {
        const r = JSON.parse(v);
        const l = get("mc.cfg", null);
        if (l && sameSrv(l.server, r.server) && l.user === r.user && l.pass === r.pass) LOCAL_CFG.forEach((x) => {
          if (l[x] != null) r[x] = l[x];
        });
        v = JSON.stringify(r);
      } catch (e) {
      }
    }
    LS2.setItem(k, v);
  }
  var fam = () => get("mc.fam", null);
  var linked = () => enabled() && !!(fam() && fam().fid);
  var familyId = () => (fam() || {}).fid || null;
  var st = () => get("mc.sync", { rev: {}, pend: {} });
  var setSt = (s) => put("mc.sync", s);
  var authP = null;
  function auth() {
    const a = get("mc.fb", null);
    if (a && a.id && a.exp > Date.now() + 6e4) return Promise.resolve(a);
    if (authP) return authP;
    authP = (() => __async(null, null, function* () {
      let out = null;
      if (a && a.rt) {
        try {
          const r = yield fetchJson(TOKEN() + "/token?key=" + enc2(conf().apiKey), {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: "grant_type=refresh_token&refresh_token=" + enc2(a.rt)
          }, 2e4);
          out = { uid: r.user_id || a.uid, id: r.id_token, rt: r.refresh_token, exp: Date.now() + (+r.expires_in || 3600) * 1e3 };
        } catch (e) {
          if (e.status !== 400) throw e;
        }
      }
      if (!out) {
        const r = yield fetchJson(AUTH() + "/accounts:signUp?key=" + enc2(conf().apiKey), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ returnSecureToken: true })
        }, 2e4);
        out = { uid: r.localId, id: r.idToken, rt: r.refreshToken, exp: Date.now() + (+r.expiresIn || 3600) * 1e3 };
        if (a && a.uid && a.uid !== out.uid) put("mc.fam", null);
      }
      put("mc.fb", out);
      return out;
    }))();
    return authP.then((r) => {
      authP = null;
      return r;
    }, (e) => {
      authP = null;
      throw e;
    });
  }
  var myUid = () => (get("mc.fb", null) || {}).uid || null;
  function fs(method, path, body, query) {
    return __async(this, null, function* () {
      const a = yield auth();
      return fetchJson(FS() + (path ? (path.charAt(0) === ":" ? "" : "/") + path : "") + (query ? "?" + query : ""), {
        method,
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + a.id },
        body: body ? JSON.stringify(body) : void 0
      }, 2e4);
    });
  }
  function toFields(o) {
    const f = {};
    Object.keys(o).forEach((k) => {
      const v = o[k];
      if (v == null) f[k] = { nullValue: null };
      else if (typeof v === "boolean") f[k] = { booleanValue: v };
      else if (typeof v === "number") f[k] = { integerValue: String(Math.round(v)) };
      else f[k] = { stringValue: String(v) };
    });
    return { fields: f };
  }
  function fromFields(d) {
    const o = {};
    const f = d && d.fields || {};
    Object.keys(f).forEach((k) => {
      const v = f[k];
      if ("stringValue" in v) o[k] = v.stringValue;
      else if ("integerValue" in v) o[k] = +v.integerValue;
      else if ("booleanValue" in v) o[k] = v.booleanValue;
      else if ("timestampValue" in v) o[k] = v.timestampValue;
      else o[k] = null;
    });
    return o;
  }
  function getDoc(path) {
    return __async(this, null, function* () {
      try {
        return fromFields(yield fs("GET", path));
      } catch (e) {
        if (e.status === 404) return null;
        throw e;
      }
    });
  }
  var createDoc = (path, data) => fs("PATCH", path, toFields(data), "currentDocument.exists=false");
  var setDoc = (path, data) => fs("PATCH", path, toFields(data));
  function updateDoc(path, data) {
    const mask = Object.keys(data).map((k) => "updateMask.fieldPaths=" + enc2(k)).join("&");
    return fs("PATCH", path, toFields(data), mask + "&currentDocument.exists=true");
  }
  var delDoc = (path) => fs("DELETE", path);
  var ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  function rand(n, set2) {
    let s = "";
    const c = window.crypto && window.crypto.getRandomValues ? window.crypto.getRandomValues(new Uint8Array(n)) : null;
    for (let i = 0; i < n; i++) s += set2.charAt((c ? c[i] : Math.floor(Math.random() * 256)) % set2.length);
    return s;
  }
  var normCode = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/O/g, "0").replace(/I/g, "1");
  var fmtRec = (c) => c.slice(0, 4) + "-" + c.slice(4, 8) + "-" + c.slice(8, 12);
  var recId = (c) => sha256("id:" + normCode(c));
  var recKey = (c) => sha256("k:" + normCode(c));
  function createFamily() {
    return __async(this, null, function* () {
      const a = yield auth();
      const fid = rand(20, "abcdefghijklmnopqrstuvwxyz0123456789");
      const code = rand(12, ALPHA);
      yield createDoc("families/" + fid + "/members/" + a.uid, { name: deviceName(), ts: Date.now(), first: true });
      yield createDoc("families/" + fid + "/secret/rec", { k: recKey(code), h: recId(code) });
      yield setDoc("recover/" + recId(code), { fid });
      put("mc.fam", { fid });
      const s = { rev: {}, pend: {} };
      allLocalKeys().forEach((k) => s.pend[k] = 1);
      setSt(s);
      yield push();
      return fmtRec(code);
    });
  }
  function newRecoveryCode() {
    return __async(this, null, function* () {
      const fid = familyId();
      const code = rand(12, ALPHA);
      const old = yield getDoc("families/" + fid + "/secret/rec");
      yield setDoc("recover/" + recId(code), { fid });
      yield setDoc("families/" + fid + "/secret/rec", { k: recKey(code), h: recId(code) });
      if (old && old.h) yield delDoc("recover/" + old.h).catch(() => {
      });
      return fmtRec(code);
    });
  }
  function allLocalKeys() {
    const out = [];
    for (let i = 0; i < LS2.length; i++) {
      const k = LS2.key(i);
      if (isSynced(k)) out.push(k);
    }
    return out;
  }
  function startPairing(onLinked, onError) {
    let stopped2 = false;
    let code = null;
    const ctl = { stop: () => {
      stopped2 = true;
      if (code) delDoc("pair/" + code).catch(() => {
      });
    }, code: null, ready: null };
    ctl.ready = (() => __async(null, null, function* () {
      const a = yield auth();
      for (let i = 0; i < 6 && !code; i++) {
        const c = rand(6, "0123456789");
        try {
          yield createDoc("pair/" + c, { uid: a.uid, name: deviceName(), ts: Date.now() });
          code = c;
        } catch (e) {
          if (e.status !== 400 && e.status !== 409 && e.status !== 403) throw e;
        }
      }
      if (!code) throw new Error("No se pudo crear el c\xF3digo");
      ctl.code = code;
      (() => __async(null, null, function* () {
        const until = Date.now() + 15 * 6e4;
        while (!stopped2 && Date.now() < until) {
          yield new Promise((r) => setTimeout(r, 3e3));
          if (stopped2) return;
          let d = null;
          try {
            d = yield getDoc("pair/" + code);
          } catch (e) {
            continue;
          }
          if (d && d.fid) {
            stopped2 = true;
            put("mc.fam", { fid: d.fid });
            applyPlace(d.place);
            yield delDoc("pair/" + code).catch(() => {
            });
            try {
              yield joinSync();
            } catch (e) {
              return onError && onError(e);
            }
            return onLinked();
          }
        }
        if (!stopped2 && onError) onError(new Error("El c\xF3digo caduc\xF3"));
      }))();
      return code;
    }))();
    return ctl;
  }
  function applyPlace(place) {
    if (!place) return;
    const o = place.indexOf("o:") === 0 ? place.slice(2) : null;
    const c = place.indexOf("c:") === 0 ? place.slice(2) : null;
    put("mc.devowner", o);
    put("mc.devgroup", c);
  }
  function peek(code) {
    return __async(this, null, function* () {
      const c = String(code || "").replace(/\D/g, "");
      if (c.length !== 6) throw new Error("El c\xF3digo tiene 6 n\xFAmeros");
      const d = yield getDoc("pair/" + c);
      if (!d || !d.uid) throw new Error("No hay ning\xFAn aparato esperando con ese c\xF3digo");
      if (d.fid) throw new Error("Ese aparato ya est\xE1 vinculado");
      return { code: c, uid: d.uid, name: d.name || "Aparato" };
    });
  }
  function approve(code, o) {
    return __async(this, null, function* () {
      o = o || {};
      const d = yield peek(code);
      const fid = familyId();
      const name = (o.name || d.name).slice(0, 40);
      const doc = { name, ts: Date.now(), by: myUid(), byName: o.by || "", place: o.place || "all" };
      yield setDoc("families/" + fid + "/members/" + d.uid, doc);
      yield updateDoc("pair/" + d.code, { fid, place: doc.place });
      return name;
    });
  }
  function recover(code) {
    return __async(this, null, function* () {
      if (normCode(code).length !== 12) throw new Error("El c\xF3digo de recuperaci\xF3n tiene 12 letras y n\xFAmeros");
      const a = yield auth();
      const r = yield getDoc("recover/" + recId(code));
      if (!r || !r.fid) throw new Error("Ese c\xF3digo de recuperaci\xF3n no es v\xE1lido");
      try {
        yield createDoc("families/" + r.fid + "/members/" + a.uid, { name: deviceName(), ts: Date.now(), k: recKey(code) });
      } catch (e) {
        if (e.status !== 400 && e.status !== 409) throw new Error("Ese c\xF3digo de recuperaci\xF3n ya no es v\xE1lido");
      }
      put("mc.fam", { fid: r.fid });
      yield joinSync();
    });
  }
  function devices() {
    return __async(this, null, function* () {
      const fid = familyId();
      const r = yield fs("GET", "families/" + fid + "/members", null, "pageSize=100");
      const me = myUid();
      return (r && r.documents || []).map((d) => {
        const o = fromFields(d);
        const uid2 = d.name.split("/").pop();
        return { uid: uid2, name: o.name || "Aparato", ts: o.ts || 0, me: uid2 === me, place: o.place || "all", byName: o.byName || "", seen: o.seen || 0 };
      }).sort((a, b) => a.ts - b.ts);
    });
  }
  function editDevice(uid2, data) {
    return __async(this, null, function* () {
      yield updateDoc("families/" + familyId() + "/members/" + uid2, data);
      if (uid2 === myUid() && data.place) applyPlace(data.place);
    });
  }
  var selfAt = 0;
  function checkSelf() {
    return __async(this, null, function* () {
      if (!linked() || Date.now() - selfAt < 10 * 6e4) return;
      selfAt = Date.now();
      const me = myUid();
      if (!me) return;
      const path = "families/" + familyId() + "/members/" + me;
      let d;
      try {
        d = yield getDoc(path);
      } catch (e) {
        if (e.status !== 403) return;
        d = null;
      }
      if (!d) {
        put("mc.fam", null);
        put("mc.sync", null);
        listeners.forEach((fn) => {
          try {
            fn(["mc.fam"]);
          } catch (e) {
          }
        });
        return;
      }
      applyPlace(d.place);
      if (!d.seen || Date.now() - d.seen > 864e5) updateDoc(path, { seen: Date.now() }).catch(() => {
      });
    });
  }
  var unlink = (uid2) => delDoc("families/" + familyId() + "/members/" + uid2);
  var IDX = () => "families/" + familyId() + "/kv/_index";
  var kvPath = (k) => "families/" + familyId() + "/kv/" + fieldOf(k);
  var pushT = null;
  var pushing = null;
  var listeners = [];
  var onRemoteChange = (fn) => listeners.push(fn);
  function changed(k) {
    if (!linked() || !isSynced(k)) return;
    const s = st();
    s.pend[k] = 1;
    setSt(s);
    clearTimeout(pushT);
    pushT = setTimeout(() => push().catch(() => {
    }), 1500);
  }
  function mergeProfiles(l, r) {
    let L, R;
    try {
      L = JSON.parse(l) || [];
      R = JSON.parse(r) || [];
    } catch (e) {
      return r;
    }
    const out = R.map((rp) => {
      const lp = L.filter((x) => x.id === rp.id)[0];
      return lp && (lp.ts || 0) > (rp.ts || 0) ? lp : rp;
    });
    L.forEach((lp) => {
      if (out.some((x) => x.id === lp.id)) return;
      const c = Object.assign({}, lp);
      if (out.some((x) => x.admin)) delete c.admin;
      out.push(c);
    });
    return JSON.stringify(out);
  }
  function freshenProfiles(s) {
    return __async(this, null, function* () {
      s = st();
      const idx = yield readIndex();
      const k = "mc.profiles";
      if (!idx[k] || idx[k] === s.rev[k]) return false;
      const vals = yield fetchKeys([k]);
      if (!(k in vals) || vals[k] == null) return false;
      const l = localValue(k);
      const m = mergeProfiles(l, vals[k]);
      if (m !== l) applyValue(k, m);
      const now = st();
      now.rev[k] = idx[k];
      setSt(now);
      return m !== l;
    });
  }
  function push() {
    return __async(this, null, function* () {
      if (!linked()) return;
      if (pushing) {
        yield pushing.catch(() => {
        });
      }
      const s = st();
      const keys = Object.keys(s.pend);
      if (!keys.length) return;
      let merged = false;
      if (s.pend["mc.profiles"]) {
        try {
          merged = yield freshenProfiles(s);
        } catch (e) {
        }
      }
      if (merged) listeners.forEach((fn) => {
        try {
          fn(["mc.profiles"]);
        } catch (e) {
        }
      });
      const sent = {};
      const writes = keys.map((k) => {
        const v = localValue(k);
        sent[k] = v;
        return { update: Object.assign({ name: docName(kvPath(k)) }, toFields({ k, v })) };
      });
      writes.push({ transform: { document: docName(IDX()), fieldTransforms: keys.map((k) => ({ fieldPath: fieldOf(k), setToServerValue: "REQUEST_TIME" })) } });
      pushing = fs("POST", ":commit", { writes }).then((r) => {
        const tr = r && r.writeResults && r.writeResults[r.writeResults.length - 1] && r.writeResults[r.writeResults.length - 1].transformResults || [];
        const now = st();
        keys.forEach((k, i) => {
          if (tr[i] && tr[i].timestampValue) now.rev[k] = tr[i].timestampValue;
          if (localValue(k) === sent[k]) delete now.pend[k];
        });
        setSt(now);
      });
      try {
        yield pushing;
      } finally {
        pushing = null;
      }
    });
  }
  function fetchKeys(keys) {
    return __async(this, null, function* () {
      if (!keys.length) return {};
      const out = {};
      for (let i = 0; i < keys.length; i += 100) {
        const part = keys.slice(i, i + 100);
        const r = yield fs("POST", ":batchGet", { documents: part.map((k) => docName(kvPath(k))) });
        (r || []).forEach((x) => {
          if (!x.found) return;
          const o = fromFields(x.found);
          if (o.k) out[o.k] = o.v == null ? null : o.v;
        });
      }
      return out;
    });
  }
  function readIndex() {
    return __async(this, null, function* () {
      const idx = yield getDoc(IDX());
      const out = {};
      Object.keys(idx || {}).forEach((f) => out[keyOf(f)] = idx[f]);
      return out;
    });
  }
  var pulling = null;
  function pull() {
    if (!linked()) return Promise.resolve([]);
    if (pulling) return pulling;
    pulling = (() => __async(null, null, function* () {
      const idx = yield readIndex();
      const s = st();
      const want = Object.keys(idx).filter((k) => isSynced(k) && idx[k] !== s.rev[k] && !s.pend[k]);
      const vals = yield fetchKeys(want);
      const now = st();
      const changedKeys = [];
      want.forEach((k) => {
        if (now.pend[k]) return;
        if (k in vals) {
          if (localValue(k) !== vals[k]) {
            applyValue(k, vals[k]);
            changedKeys.push(k);
          }
        }
        now.rev[k] = idx[k];
      });
      setSt(now);
      if (Object.keys(now.pend).length) push().catch(() => {
      });
      if (changedKeys.length) listeners.forEach((fn) => {
        try {
          fn(changedKeys);
        } catch (e) {
        }
      });
      return changedKeys;
    }))();
    return pulling.then((r) => {
      pulling = null;
      return r;
    }, (e) => {
      pulling = null;
      throw e;
    });
  }
  function joinSync() {
    return __async(this, null, function* () {
      const idx = yield readIndex();
      const remoteKeys = Object.keys(idx).filter(isSynced);
      const vals = yield fetchKeys(remoteKeys);
      const s = { rev: {}, pend: {} };
      const local = {};
      allLocalKeys().forEach((k) => local[k] = localValue(k));
      remoteKeys.forEach((k) => {
        s.rev[k] = idx[k];
        if (!(k in vals)) return;
        const r = vals[k];
        const l = local[k];
        if (l == null || r == null) {
          applyValue(k, r == null ? l : r);
          if (r == null && l != null) s.pend[k] = 1;
          return;
        }
        const m = merge(k, l, r);
        applyValue(k, m);
        if (m !== r) s.pend[k] = 1;
      });
      Object.keys(local).forEach((k) => {
        if (!(k in vals)) s.pend[k] = 1;
      });
      setSt(s);
      yield push();
    });
  }
  function merge(k, l, r) {
    let L, R;
    try {
      L = JSON.parse(l);
      R = JSON.parse(r);
    } catch (e) {
      return r;
    }
    let out = R;
    if (/^mc\.seen\./.test(k) || k === "mc.ids") out = Object.assign({}, L, R);
    else if (/^mc\.prog\./.test(k)) {
      out = Object.assign({}, R);
      Object.keys(L).forEach((x) => {
        if (!out[x] || (L[x].ts || 0) > (out[x].ts || 0)) out[x] = L[x];
      });
    } else if (/^mc\.hist\./.test(k)) {
      const by = {};
      L.concat(R).forEach((x) => {
        if (!by[x.key] || (x.ts || 0) > (by[x.key].ts || 0)) by[x.key] = x;
      });
      out = Object.keys(by).map((x) => by[x]).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 40);
    } else if (/^mc\.lists\./.test(k)) {
      out = R.map((x) => Object.assign({}, x, { items: Object.assign({}, x.items) }));
      L.forEach((x) => {
        const same = out.filter((y) => y.id === x.id || y.name === x.name)[0];
        if (same) Object.keys(x.items || {}).forEach((i) => {
          if (!same.items[i]) same.items[i] = x.items[i];
        });
        else out.push(x);
      });
    } else if (k === "mc.profiles") {
      return mergeProfiles(l, r);
    } else if (k === "mc.pin") out = R || L;
    return JSON.stringify(out);
  }
  var auto = false;
  function startAuto(busy) {
    if (auto) return;
    auto = true;
    const tick = () => {
      if (linked() && !(busy && busy())) {
        pull().catch(() => {
        });
        checkSelf().catch(() => {
        });
      }
    };
    setInterval(tick, 3 * 6e4);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) tick();
    });
  }
  function pullQuick(ms2) {
    if (!linked()) return Promise.resolve([]);
    checkSelf().catch(() => {
    });
    return Promise.race([pull().catch(() => []), new Promise((r) => setTimeout(() => r([]), ms2 || 4e3))]);
  }
  var logPath = (uid2) => "families/" + familyId() + "/kv/mc__log__" + uid2;
  function putLog(list, info2) {
    return __async(this, null, function* () {
      if (!linked()) return;
      const me = myUid();
      if (!me) return;
      yield setDoc(logPath(me), { k: "mc.log." + me, v: JSON.stringify(list || []), name: deviceName(), info: info2 || "", ts: Date.now() });
    });
  }
  function readLogs() {
    return __async(this, null, function* () {
      if (!linked()) return [];
      const devs = yield devices();
      const r = yield fs("POST", ":batchGet", { documents: devs.map((d) => docName(logPath(d.uid))) });
      const by = {};
      (r || []).forEach((x) => {
        if (!x.found) return;
        const o = fromFields(x.found);
        let list = [];
        try {
          list = JSON.parse(o.v || "[]");
        } catch (e) {
          list = [];
        }
        by[x.found.name.split("__").pop()] = { info: o.info || "", ts: o.ts || 0, list };
      });
      return devs.map((d) => Object.assign({ uid: d.uid, name: d.name, me: d.me, info: "", ts: 0, list: [] }, by[d.uid] || {}));
    });
  }
  function clearLogs() {
    return __async(this, null, function* () {
      if (!linked()) return;
      const devs = yield devices();
      yield Promise.all(devs.map((d) => delDoc(logPath(d.uid)).catch(() => {
      })));
    });
  }

  // src/nav.js
  var root = () => document.getElementById("app");
  var stack = [];
  var KEY3 = {
    LEFT: 37,
    UP: 38,
    RIGHT: 39,
    DOWN: 40,
    ENTER: 13,
    BACK: 461,
    ESC: 27,
    BACKSPACE: 8,
    PLAY: 415,
    PAUSE: 19,
    PLAYPAUSE: 10252,
    STOP: 413,
    FF: 417,
    RW: 412
  };
  function current() {
    return stack[stack.length - 1];
  }
  function rememberFocus() {
    const s = current();
    if (!s) return;
    const a = document.activeElement;
    s._fid = a && a.getAttribute && a.getAttribute("data-fid");
  }
  function activeProfile() {
    for (let i = stack.length - 1; i >= 0; i--) {
      if (stack[i].isProfiles) return null;
      if (stack[i].pid) return stack[i].pid;
    }
    return null;
  }
  function mount(s, restoring) {
    S.setActive(activeProfile());
    const r = root();
    closeModal();
    r.innerHTML = "";
    if (!s.el || s.rerender || !restoring) s.el = s.render();
    r.appendChild(s.el);
    const hasNav = stack.length > 1 && !s.noNav && s.theme !== "player";
    r.classList.toggle("has-nav", hasNav);
    if (hasNav) {
      const homeIdx = homeIndex();
      r.appendChild(h(
        "div",
        { class: "nav-float" },
        h("button", { class: "nav-btn", f: "nav-back", title: "Atr\xE1s", onclick: () => back() }, icon("back"), h("span", null, "Atr\xE1s")),
        homeIdx >= 0 && homeIdx < stack.length - 2 ? h("button", { class: "nav-btn", f: "nav-home", title: "Inicio", onclick: () => goHomeScreen() }, icon("home"), h("span", null, "Inicio")) : null
      ));
    }
    applyTheme(s.theme);
    let target = null;
    if (restoring && s._fid) target = r.querySelector('[data-fid="' + cssEsc(s._fid) + '"]');
    if (!target && s.focusFirst) target = r.querySelector(s.focusFirst);
    if (!target) target = r.querySelector("[data-f]");
    if (target) focusEl(target);
    if (s.onShow) s.onShow(restoring);
  }
  function cssEsc(v) {
    return String(v).replace(/["\\]/g, "\\$&");
  }
  var lastTheme = "adult";
  function applyTheme(t) {
    if (t) lastTheme = t;
    document.body.className = lastTheme + " theme-" + S.theme();
  }
  function push2(s) {
    rememberFocus();
    stack.push(s);
    mount(s, false);
  }
  function replace(s) {
    const old = stack.pop();
    if (old && old.destroy) old.destroy();
    stack.push(s);
    mount(s, false);
  }
  function reset(s) {
    while (stack.length) {
      const o = stack.pop();
      if (o.destroy) o.destroy();
    }
    stack.push(s);
    mount(s, false);
  }
  function homeIndex() {
    for (let i = stack.length - 1; i >= 0; i--) if (stack[i].isHome) return i;
    return -1;
  }
  function goHomeScreen() {
    const i = homeIndex();
    if (i < 0) return back();
    closeModal();
    while (stack.length - 1 > i) {
      const o = stack.pop();
      if (o.destroy) o.destroy();
    }
    mount(current(), true);
  }
  function back() {
    if (modalEl) {
      const cb = modalEl._onClose;
      closeModal();
      if (cb) cb();
      return;
    }
    const s = current();
    if (s && s.onBack && s.onBack() === true) return;
    if (stack.length <= 1) {
      exitApp();
      return;
    }
    const old = stack.pop();
    if (old.destroy) old.destroy();
    mount(current(), true);
  }
  function exitApp() {
    confirmBox("\xBFSalir de la app?", "Salir", () => {
      try {
        if (window.AndroidApp && window.AndroidApp.exit) window.AndroidApp.exit();
        else if (window.webOS && window.webOS.platformBack) window.webOS.platformBack();
        else window.close();
      } catch (e) {
        window.close();
      }
    });
  }
  function focusEl(el) {
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch (e) {
      el.focus();
    }
    ensureVisible(el);
  }
  function ensureVisible(el) {
    let p = el.parentElement;
    while (p && p !== document.body) {
      const cs = p.classList;
      if (cs.contains("hscroll") || cs.contains("vscroll")) {
        const er = el.getBoundingClientRect();
        const pr = p.getBoundingClientRect();
        if (cs.contains("hscroll")) {
          const pad = 60;
          const left = er.left - pr.left + p.scrollLeft;
          if (left - pad < p.scrollLeft) p.scrollLeft = Math.max(0, left - pad);
          else if (left + er.width + pad > p.scrollLeft + p.clientWidth) p.scrollLeft = left + er.width + pad - p.clientWidth;
        }
        if (cs.contains("vscroll")) {
          const top = er.top - pr.top + p.scrollTop;
          const pad = 90;
          if (top - pad < p.scrollTop) p.scrollTop = Math.max(0, top - pad);
          else if (top + er.height + pad > p.scrollTop + p.clientHeight) p.scrollTop = top + er.height + pad - p.clientHeight;
        }
      }
      p = p.parentElement;
    }
  }
  function scope() {
    return modalEl || root();
  }
  function focusables() {
    let els = Array.prototype.slice.call(scope().querySelectorAll("[data-f]"));
    const pb = !modalEl && document.getElementById("pick-bar");
    if (pb) els = els.concat(Array.prototype.slice.call(pb.querySelectorAll("[data-f]")));
    return els.filter((e) => e.offsetParent !== null && !e.disabled);
  }
  var backHook = null;
  var setBackHook = (fn) => backHook = fn;
  function move(dir) {
    const list = focusables();
    const cur = document.activeElement;
    if (!cur || list.indexOf(cur) < 0) {
      if (list[0]) focusEl(list[0]);
      return;
    }
    const r = cur.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    let best = null;
    let bestScore = Infinity;
    const horiz = dir === "left" || dir === "right";
    if (cur.classList.contains("row-title") && (dir === "down" || dir === "right")) {
      const row = cur.closest(".row");
      const first2 = row && row.querySelector(".row-items [data-f]");
      if (first2) {
        focusEl(first2);
        return;
      }
    }
    const cands = [];
    for (const e of list) {
      if (e === cur) continue;
      if (e.classList.contains("row-title")) continue;
      const q = e.getBoundingClientRect();
      let main;
      if (dir === "left") main = r.left - q.right;
      else if (dir === "right") main = q.left - r.right;
      else if (dir === "up") main = r.top - q.bottom;
      else main = q.top - r.bottom;
      const qx = q.left + q.width / 2;
      const qy = q.top + q.height / 2;
      if (dir === "left" && qx >= cx - 1) continue;
      if (dir === "right" && qx <= cx + 1) continue;
      if (dir === "up" && qy >= cy - 1) continue;
      if (dir === "down" && qy <= cy + 1) continue;
      main = Math.max(0, main);
      const overlap = horiz ? q.top < r.bottom - 2 && q.bottom > r.top + 2 : q.left < r.right - 2 && q.right > r.left + 2;
      const cross = horiz ? Math.abs(qy - cy) : Math.abs(qx - cx);
      cands.push({ e, main, cross, overlap });
    }
    if (dir === "left" && !cands.some((c) => c.overlap)) {
      const row = cur.closest && cur.closest(".row");
      const t = row && row.querySelector(".row-title[data-f]");
      if (t && t !== cur) {
        focusEl(t);
        return;
      }
    }
    if (!cands.length) return;
    if (horiz) {
      const aligned = cands.filter((c) => c.overlap);
      const pool = aligned.length ? aligned : cands;
      for (const c of pool) {
        const s = c.main + c.cross * (aligned.length ? 0.2 : 2);
        if (s < bestScore) {
          bestScore = s;
          best = c.e;
        }
      }
    } else {
      const minMain = Math.min.apply(null, cands.map((c) => c.main));
      const near = cands.filter((c) => c.main <= minMain + 40);
      const pref = near.filter((c) => c.e.hasAttribute("data-prefer"))[0];
      if (pref && !cur.closest(".hero")) {
        focusEl(pref.e);
        return;
      }
      for (const c of cands) {
        if (c.main > minMain + 40) continue;
        const s = c.cross;
        if (s < bestScore) {
          bestScore = s;
          best = c.e;
        }
      }
    }
    if (best) focusEl(best);
  }
  var lastKey = 0;
  function initKeys() {
    document.addEventListener("keydown", (e) => {
      lastKey = Date.now();
      const k = e.keyCode;
      const s = current();
      const a = document.activeElement;
      const inInput = a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA");
      if (!modalEl && backHook && (k === KEY3.BACK || k === KEY3.ESC || k === KEY3.BACKSPACE && !inInput) && backHook() === true) {
        e.preventDefault();
        return;
      }
      if (!modalEl && s && s.onKey && s.onKey(e) === true) {
        e.preventDefault();
        return;
      }
      if (modalEl && modalEl._onKey && modalEl._onKey(e) === true) {
        e.preventDefault();
        return;
      }
      if (k === KEY3.BACK || k === KEY3.ESC || k === KEY3.BACKSPACE && !inInput) {
        e.preventDefault();
        back();
        return;
      }
      if (inInput && (k === KEY3.LEFT || k === KEY3.RIGHT)) return;
      const dir = { 37: "left", 38: "up", 39: "right", 40: "down" }[k];
      if (dir) {
        e.preventDefault();
        move(dir);
        return;
      }
      if (k === KEY3.ENTER && a && a.hasAttribute && a.hasAttribute("data-f") && !inInput) {
        e.preventDefault();
        a.click();
      }
    });
    document.addEventListener("mouseover", (e) => {
      if (Date.now() - lastKey < 700) return;
      const t = e.target.closest && e.target.closest("[data-f]");
      if (t && t !== document.activeElement && scope().contains(t)) {
        try {
          t.focus({ preventScroll: true });
        } catch (err) {
          t.focus();
        }
      }
    });
  }
  var modalEl = null;
  function openModal(content, opts) {
    closeModal();
    modalEl = h("div", { class: "modal-bg" + (opts && opts.cls ? " " + opts.cls : "") }, h("div", { class: "modal" }, content));
    if (opts && opts.cls) modalEl.addEventListener("click", (e) => {
      if (e.target !== modalEl) return;
      const cb = modalEl._onClose;
      closeModal();
      if (cb) cb();
    });
    modalEl._onClose = opts && opts.onClose;
    modalEl._onKey = opts && opts.onKey;
    modalEl._prev = document.activeElement;
    document.body.appendChild(modalEl);
    const first2 = modalEl.querySelector(opts && opts.focus ? opts.focus : "[data-f]");
    if (first2) focusEl(first2);
    return modalEl;
  }
  function closeModal() {
    if (!modalEl) return;
    const prev = modalEl._prev;
    modalEl.remove();
    modalEl = null;
    if (prev && document.body.contains(prev)) focusEl(prev);
  }
  function confirmBox(text, okLabel, onOk) {
    openModal([
      h("p", { class: "modal-text" }, text),
      h(
        "div",
        { class: "btns" },
        h("button", { class: "btn", f: true, onclick: () => closeModal() }, "Cancelar"),
        h("button", { class: "btn primary", f: true, onclick: () => {
          closeModal();
          onOk();
        } }, okLabel)
      )
    ], { focus: ".btn" });
  }
  var toastT;
  function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) {
      t = h("div", { id: "toast" });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.className = "show";
    clearTimeout(toastT);
    toastT = setTimeout(() => t.className = "", 3e3);
  }
  function pressKey(code) {
    const s = current();
    if (s && s.onKey) s.onKey({ keyCode: code, preventDefault() {
    } });
  }
  function nativeDone(pos, dur, ended, choice, extra) {
    const s = current();
    let x = {};
    try {
      x = extra ? JSON.parse(extra) : {};
    } catch (e) {
    }
    if (s && s.onNativeDone) s.onNativeDone(pos, dur, ended, choice, x);
  }

  // src/trakt.js
  var BASE2 = () => window.MICINE_TRAKT_BASE || "https://api.trakt.tv";
  var OOB = "urn:ietf:wg:oauth:2.0:oob";
  var enc3 = encodeURIComponent;
  function creds() {
    const c = S.cfg() || {};
    return { id: (c.traktId || "").trim(), secret: (c.traktSecret || "").trim() };
  }
  var traktReady = () => !!creds().id;
  function withSecret(o) {
    if (creds().secret) o.client_secret = creds().secret;
    return o;
  }
  var mode = () => (S.cfg() || {}).traktMode === "shared" ? "shared" : "each";
  function setMode(m) {
    const c = S.cfg();
    c.traktMode = m;
    S.setCfg(c);
  }
  var sharedAccount = () => load("mc.trakt.shared", null);
  function acct(p) {
    if (!p || mode() === "shared") {
      return { get: sharedAccount, set: (t) => save("mc.trakt.shared", t) };
    }
    return {
      get: () => (S.profile(p.id) || p).trakt || null,
      set: (t) => {
        const fresh = S.profile(p.id) || p;
        if (t) fresh.trakt = t;
        else delete fresh.trakt;
        p.trakt = fresh.trakt;
        S.saveProfile(fresh);
      }
    };
  }
  function account(p) {
    const t = acct(p).get();
    return t && t.access_token ? t : null;
  }
  function targets(p) {
    if (mode() === "shared") {
      return account(null) && !(S.profile(p.id) || p).traktOff ? [acct(null)] : [];
    }
    const fresh = S.profile(p.id) || p;
    const out = [];
    const got = {};
    const add2 = (o) => {
      if (!o || !o.trakt || !o.trakt.access_token) return;
      const k = o.trakt.user || o.trakt.access_token;
      if (got[k]) return;
      got[k] = 1;
      out.push(acct(o));
    };
    add2(fresh);
    S.members(fresh).forEach(add2);
    (fresh.traktUse || []).forEach((id) => {
      if (id !== fresh.id) add2(S.profile(id));
    });
    return out;
  }
  function kidsInAdult(p) {
    const fresh = S.profile(p.id) || p;
    if (!fresh.kids || mode() === "shared") return [];
    return (fresh.traktUse || []).map((id) => S.profile(id)).filter((o) => o && !o.kids && o.trakt && o.trakt.access_token);
  }
  function linked2(p) {
    if (!p) return !!account(null);
    return targets(p).length > 0;
  }
  var targetCount = (p) => p ? targets(p).length : 0;
  function toggleUse(p, otherId) {
    const fresh = S.profile(p.id) || p;
    const l = (fresh.traktUse || []).slice();
    const i = l.indexOf(otherId);
    if (i >= 0) l.splice(i, 1);
    else l.push(otherId);
    fresh.traktUse = l;
    S.saveProfile(fresh);
  }
  function setProfileOff(p, off) {
    const fresh = S.profile(p.id) || p;
    fresh.traktOff = !!off;
    S.saveProfile(fresh);
  }
  function req(method, path, body, token2, base3) {
    const headers = { "Content-Type": "application/json", "trakt-api-version": "2", "trakt-api-key": creds().id };
    if (token2) headers.Authorization = "Bearer " + token2;
    return fetchJson((base3 || BASE2()) + path, { method, headers, body: body ? JSON.stringify(body) : void 0 }, 2e4);
  }
  var AUTH_ALT = "https://auth.trakt.tv";
  var authBase = null;
  function authReq(path, body) {
    return __async(this, null, function* () {
      if (authBase) return req("POST", path, body, null, authBase);
      try {
        return yield req("POST", path, body);
      } catch (e) {
        const moved = !window.MICINE_TRAKT_BASE && (e.status === 404 || e.status === 405 || e.status === 301 || !e.status);
        if (!moved) throw e;
        const r = yield req("POST", path, body, null, AUTH_ALT);
        authBase = AUTH_ALT;
        return r;
      }
    });
  }
  function deviceCode() {
    return authReq("/oauth/device/code", { client_id: creds().id });
  }
  function pollToken(code) {
    return __async(this, null, function* () {
      try {
        return yield authReq("/oauth/device/token", withSecret({ code, client_id: creds().id }));
      } catch (e) {
        if (e.status === 400 || e.status === 429) return null;
        if (e.status === 410) throw new Error("El c\xF3digo caduc\xF3. Int\xE9ntalo de nuevo.");
        if (e.status === 418) throw new Error("Se rechaz\xF3 la conexi\xF3n en Trakt.");
        if (e.status === 404) throw new Error("C\xF3digo no v\xE1lido. Revisa el Client ID.");
        if (e.status === 401) throw new Error("Trakt no acept\xF3 la app. Revisa el Client ID (y el Client Secret, si tu app tiene).");
        throw e;
      }
    });
  }
  function tokenData(t) {
    return {
      access_token: t.access_token,
      refresh_token: t.refresh_token,
      expires_at: ((t.created_at || Date.now() / 1e3) + (t.expires_in || 7776e3)) * 1e3
    };
  }
  function finishLink(p, tok) {
    return __async(this, null, function* () {
      const t = tokenData(tok);
      try {
        const me = yield req("GET", "/users/settings", null, tok.access_token);
        t.user = me && me.user && (me.user.username || me.user.name) || "";
      } catch (e) {
      }
      acct(p).set(t);
    });
  }
  function unlink2(p) {
    return __async(this, null, function* () {
      const a = acct(p);
      const t = a.get();
      a.set(null);
      if (t && t.access_token) {
        try {
          yield authReq("/oauth/revoke", withSecret({ token: t.access_token, client_id: creds().id }));
        } catch (e) {
        }
      }
    });
  }
  function token(a) {
    return __async(this, null, function* () {
      const t = a.get();
      if (!t || !t.access_token) return null;
      if (t.expires_at - Date.now() < 24 * 3600 * 1e3 && t.refresh_token) {
        try {
          const r = yield authReq("/oauth/token", withSecret({
            refresh_token: t.refresh_token,
            client_id: creds().id,
            redirect_uri: OOB,
            grant_type: "refresh_token"
          }));
          const nt = Object.assign(tokenData(r), { user: t.user });
          a.set(nt);
          return nt.access_token;
        } catch (e) {
          console.warn("Trakt: no se pudo renovar la sesi\xF3n", e.message);
        }
      }
      return t.access_token;
    });
  }
  function lookup2(item) {
    return __async(this, null, function* () {
      const cache2 = load("mc.traktids", {});
      if (cache2[item.key] !== void 0) return cache2[item.key];
      const type = item.kind === "movie" ? "movie" : "show";
      const q = "/search/" + type + "?query=" + enc3(item.title) + "&fields=title";
      let r = item.year ? yield req("GET", q + "&years=" + item.year) : null;
      if (!r || !r.length) r = yield req("GET", q);
      const ids = r && r[0] && r[0][type] && r[0][type].ids ? { trakt: r[0][type].ids.trakt } : null;
      cache2[item.key] = ids;
      save("mc.traktids", cache2);
      return ids;
    });
  }
  function mediaBody(item, ep) {
    return __async(this, null, function* () {
      const ids = item.tmdb ? { tmdb: +item.tmdb } : yield lookup2(item);
      if (!ids) return null;
      const base3 = { title: item.title, ids };
      if (item.year) base3.year = item.year;
      if (item.kind === "movie") return { movie: base3 };
      return { show: base3, episode: { season: ep.season, number: ep.num } };
    });
  }
  function scrobbler(profile, item, ep) {
    if (!traktReady() || !linked2(profile)) return null;
    let bodyP = null;
    let last = null;
    let stopped2 = false;
    let queue = Promise.resolve();
    const send = (action, pct) => {
      last = action;
      queue = queue.then(() => __async(null, null, function* () {
        try {
          if (!bodyP) bodyP = mediaBody(item, ep).catch(() => null);
          const b = yield bodyP;
          if (!b) return;
          const payload = Object.assign({ progress: Math.max(0, Math.min(100, +pct.toFixed(2))) }, b);
          yield Promise.all(targets(profile).map((a) => __async(null, null, function* () {
            try {
              const tok = yield token(a);
              if (tok) yield req("POST", "/scrobble/" + action, payload, tok);
            } catch (e) {
              if (e.status !== 409) console.warn("Trakt", action, e.message);
            }
          })));
        } catch (e) {
          console.warn("Trakt", action, e.message);
        }
      }));
      return queue;
    };
    return {
      start(pct) {
        if (!stopped2 && last !== "start") send("start", pct);
      },
      pause(pct) {
        if (!stopped2 && last === "start") send("pause", pct);
      },
      stop(pct) {
        if (stopped2) return queue;
        stopped2 = true;
        return send("stop", pct);
      }
    };
  }
  var recMem = {};
  function recommendations(p) {
    const key = (S.profile(p.id) || p).id + ":" + mode();
    if (!recMem[key]) {
      recMem[key] = loadRecs(p).catch((e) => {
        delete recMem[key];
        throw e;
      });
    }
    return recMem[key];
  }
  function loadRecs(p) {
    return __async(this, null, function* () {
      const out = { movie: [], series: [] };
      const lists = yield Promise.all(targets(p).map((a) => __async(null, null, function* () {
        const tok = yield token(a);
        if (!tok) return { m: [], s: [] };
        const [m, s] = yield Promise.all([
          req("GET", "/recommendations/movies?limit=60&ignore_collected=true", null, tok).catch(() => []),
          req("GET", "/recommendations/shows?limit=60&ignore_collected=true", null, tok).catch(() => [])
        ]);
        return { m: m || [], s: s || [] };
      })));
      const mix = (arrs, kind) => {
        const seen = {};
        const max = Math.max.apply(null, [0].concat(arrs.map((a) => a.length)));
        for (let i = 0; i < max; i++) {
          arrs.forEach((a) => {
            const r = a[i];
            if (!r || !r.ids || seen[r.ids.trakt]) return;
            seen[r.ids.trakt] = 1;
            out[kind].push({ title: r.title, year: r.year, tmdb: r.ids.tmdb, trakt: r.ids.trakt });
          });
        }
      };
      mix(lists.map((l) => l.m), "movie");
      mix(lists.map((l) => l.s), "series");
      return out;
    });
  }
  function spanishTitles(recs, kind) {
    return __async(this, null, function* () {
      const cache2 = load("mc.trakt.es", {});
      const type = kind === "movie" ? "movies" : "shows";
      const todo = recs.filter((r) => cache2[kind + r.trakt] === void 0);
      let i = 0;
      const worker = () => __async(null, null, function* () {
        while (i < todo.length) {
          const r = todo[i++];
          try {
            const t = yield req("GET", "/" + type + "/" + r.trakt + "/translations/es");
            cache2[kind + r.trakt] = (t || []).filter((x) => x.title).map((x) => x.title);
          } catch (e) {
            cache2[kind + r.trakt] = [];
          }
        }
      });
      yield Promise.all([worker(), worker(), worker(), worker()]);
      save("mc.trakt.es", cache2);
      recs.forEach((r) => r.titlesEs = cache2[kind + r.trakt] || []);
      return recs;
    });
  }
  function historyBody(item, eps) {
    return __async(this, null, function* () {
      const ids = item.tmdb ? { tmdb: +item.tmdb } : yield lookup2(item);
      if (!ids) return null;
      const base3 = { title: item.title, ids };
      if (item.year) base3.year = item.year;
      if (item.kind === "movie") return { movies: [base3] };
      const bySeason = {};
      (eps || []).forEach((e) => (bySeason[e.season] = bySeason[e.season] || []).push({ number: e.num }));
      base3.seasons = Object.keys(bySeason).map((n) => ({ number: +n, episodes: bySeason[n] }));
      return { shows: [base3] };
    });
  }
  function setWatched(profile, item, eps, on) {
    return __async(this, null, function* () {
      if (!traktReady() || !linked2(profile)) return 0;
      const body = yield historyBody(item, eps);
      if (!body) throw new Error("No se encontr\xF3 en Trakt");
      if (on) {
        const now = (/* @__PURE__ */ new Date()).toISOString();
        (body.movies || []).forEach((m) => m.watched_at = now);
        (body.shows || []).forEach((s) => s.seasons.forEach((se) => se.episodes.forEach((e) => e.watched_at = now)));
      }
      let ok = 0;
      let err = null;
      yield Promise.all(targets(profile).map((a) => __async(null, null, function* () {
        try {
          const tok = yield token(a);
          if (!tok) return;
          yield req("POST", on ? "/sync/history" : "/sync/history/remove", body, tok);
          ok++;
        } catch (e) {
          err = e;
        }
      })));
      if (!ok && err) throw err;
      return ok;
    });
  }
  function watchedFromTrakt(profile, force) {
    return __async(this, null, function* () {
      if (!traktReady() || !linked2(profile)) return null;
      const k = "mc.trakt.w." + profile.id;
      const prev = load(k, null);
      if (!force && prev && Date.now() - prev.ts < 6 * 3600 * 1e3) return null;
      const a = targets(profile)[0];
      const tok = a && (yield token(a));
      if (!tok) return null;
      const [m, s] = yield Promise.all([
        req("GET", "/sync/watched/movies", null, tok).catch(() => []),
        req("GET", "/sync/watched/shows", null, tok).catch(() => [])
      ]);
      const out = { movies: {}, shows: {} };
      (m || []).forEach((x) => {
        if (x.movie && x.movie.ids && x.movie.ids.tmdb) out.movies[x.movie.ids.tmdb] = 1;
      });
      (s || []).forEach((x) => {
        if (!x.show || !x.show.ids || !x.show.ids.tmdb) return;
        const eps = {};
        (x.seasons || []).forEach((se) => (se.episodes || []).forEach((e) => eps[se.number + "x" + e.number] = 1));
        out.shows[x.show.ids.tmdb] = eps;
      });
      save(k, { ts: Date.now() });
      return out;
    });
  }
  function traktIdFor(item) {
    return __async(this, null, function* () {
      const cache2 = load("mc.traktids", {});
      const ck = "t" + item.key;
      if (cache2[ck] !== void 0) return cache2[ck];
      const type = item.kind === "movie" ? "movie" : "show";
      let id = null;
      if (item.tmdb) {
        const r = yield req("GET", "/search/tmdb/" + item.tmdb + "?type=" + type).catch(() => null);
        id = r && r[0] && r[0][type] && r[0][type].ids ? r[0][type].ids.trakt : null;
      }
      if (!id) {
        const l = yield lookup2(item).catch(() => null);
        id = l && l.trakt;
      }
      cache2[ck] = id || null;
      save("mc.traktids", cache2);
      return cache2[ck];
    });
  }
  function pickEs(list) {
    list = (list || []).filter((t) => t && (t.overview || t.title));
    return list.filter((t) => t.country === "es")[0] || list[0] || null;
  }
  function translation(item) {
    return __async(this, null, function* () {
      if (!traktReady()) return null;
      const id = yield traktIdFor(item);
      if (!id) return null;
      const t = pickEs(yield req("GET", "/" + (item.kind === "movie" ? "movies" : "shows") + "/" + id + "/translations/es"));
      return t ? { title: t.title, overview: t.overview, spain: t.country === "es" } : null;
    });
  }
  function seasonTranslations(item, season) {
    return __async(this, null, function* () {
      if (!traktReady() || item.kind === "movie") return {};
      const id = yield traktIdFor(item);
      if (!id) return {};
      const eps = yield req("GET", "/shows/" + id + "/seasons/" + season + "?extended=full&translations=es");
      const out = {};
      (eps || []).forEach((e) => {
        const t = pickEs(e.translations);
        if (t) out[e.number] = { title: t.title, overview: t.overview, spain: t.country === "es" };
      });
      return out;
    });
  }

  // src/watched.js
  var epKey = (item, ep) => item.key + ":" + ep.season + "x" + ep.num;
  function seenIn(profile, key) {
    if (S.isSeen(profile.id, key)) return true;
    const m = S.members(profile);
    return m.length > 0 && m.every((x) => S.isSeen(x.id, key));
  }
  var isSeen = (profile, item) => seenIn(profile, item.key);
  var isEpSeen = (profile, item, ep) => seenIn(profile, epKey(item, ep));
  function seenBySome(profile, key) {
    const m = S.members(profile);
    if (!m.length || S.isSeen(profile.id, key)) return [];
    const who = m.filter((x) => S.isSeen(x.id, key));
    return who.length === m.length ? [] : who;
  }
  var pids = (profile) => [profile.id].concat(S.members(profile).map((x) => x.id));
  function setSeenAll(profile, keys, on) {
    pids(profile).forEach((id) => S.setSeen(id, keys, on));
  }
  function dropProgress(profile, key) {
    pids(profile).forEach((id) => {
      if (S.progress(id)[key]) S.setProgress(id, key, null);
    });
  }
  function report(on, p, what) {
    const base3 = (on ? "Marcado como visto" : "Marcado como no visto") + (what ? " (" + what + ")" : "");
    return p.then(
      (n) => toast(n ? base3 + " \xB7 guardado en Trakt" : base3),
      (e) => toast(base3 + " \xB7 Trakt no respondi\xF3 (" + (e && e.message) + ")")
    );
  }
  function markMovie(profile, item, on) {
    setSeenAll(profile, [item.key], on);
    if (on) dropProgress(profile, item.key);
    return report(on, setWatched(profile, item, null, on));
  }
  function markEpisodes(profile, item, eps, allEps, on, what) {
    if (!eps.length) return Promise.resolve();
    setSeenAll(profile, eps.map((e) => epKey(item, e)), on);
    pids(profile).forEach((id) => {
      const all2 = allEps && allEps.length && allEps.every((e) => S.isSeen(id, epKey(item, e)));
      S.setSeen(id, [item.key], !!all2);
    });
    const all = allEps && allEps.length && allEps.every((e) => S.isSeen(profile.id, epKey(item, e)));
    if (all && on) dropProgress(profile, item.key);
    return report(on, setWatched(profile, item, eps, on), what);
  }
  function finished(profile, item, ep) {
    setSeenAll(profile, [ep ? epKey(item, ep) : item.key], true);
  }
  function pullFromTrakt(profile, catalog, force) {
    return __async(this, null, function* () {
      let w;
      try {
        w = yield watchedFromTrakt(profile, force);
      } catch (e) {
        return false;
      }
      if (!w) return false;
      const keys = [];
      catalog.forEach((i) => {
        if (!i.tmdb) return;
        if (i.kind === "movie") {
          if (w.movies[i.tmdb]) keys.push(i.key);
        } else if (w.shows[i.tmdb]) {
          Object.keys(w.shows[i.tmdb]).forEach((se) => keys.push(i.key + ":" + se));
        }
      });
      const before = S.seen(profile.id);
      const fresh = keys.filter((k) => !before[k]);
      if (fresh.length) S.setSeen(profile.id, fresh, true);
      return fresh.length > 0;
    });
  }
  function markMany(profile, items2, on, epsOf) {
    return __async(this, null, function* () {
      const jobs = [];
      for (const it of items2) {
        let eps = null;
        if (it.kind === "series" && epsOf) {
          try {
            eps = yield epsOf(it);
          } catch (e) {
            eps = null;
          }
          if (eps && eps.length) setSeenAll(profile, eps.map((e) => epKey(it, e)), on);
        }
        setSeenAll(profile, [it.key], on);
        if (on) dropProgress(profile, it.key);
        jobs.push(() => setWatched(profile, it, it.kind === "series" && eps && eps.length ? eps : null, on));
      }
      let sent = 0;
      let failed = 0;
      for (let i = 0; i < jobs.length; i += 4) {
        const r = yield Promise.all(jobs.slice(i, i + 4).map((j) => j().then((n2) => n2, () => -1)));
        r.forEach((n2) => {
          if (n2 > 0) sent++;
          else if (n2 < 0) failed++;
        });
      }
      const n = items2.length;
      toast((n === 1 ? "1 t\xEDtulo marcado" : n + " t\xEDtulos marcados") + (on ? " como vistos" : " como no vistos") + (sent ? " \xB7 guardado en Trakt" : "") + (failed ? " \xB7 Trakt no respondi\xF3 en " + failed : ""));
    });
  }

  // src/pick.js
  var st2 = { on: false, sel: {}, profile: null };
  var bar = null;
  var countEl = null;
  var active = () => st2.on;
  var isPicked = (key) => !!st2.sel[key];
  function paintCards() {
    Array.prototype.forEach.call(document.querySelectorAll(".card[data-key]"), (c) => c.classList.toggle("picked", !!st2.sel[c.getAttribute("data-key")]));
  }
  function paintCount() {
    if (!countEl) return;
    const n = Object.keys(st2.sel).length;
    countEl.textContent = n ? n === 1 ? "1 elegida" : n + " elegidas" : "Pulsa en las car\xE1tulas para elegirlas";
    bar.classList.toggle("has", n > 0);
  }
  function start(profile) {
    st2.on = true;
    st2.sel = {};
    st2.profile = profile;
    document.body.classList.add("picking");
    if (!bar) {
      countEl = h("span", { class: "pick-count" });
      bar = h(
        "div",
        { id: "pick-bar", class: "pick-bar" },
        countEl,
        h(
          "div",
          { class: "pick-btns" },
          h("button", { class: "chip", f: "pick-all", onclick: pickAll }, "Elegir todas"),
          h("button", { class: "chip on pick-act", f: "pick-seen", onclick: () => mark(true) }, icon("seen"), "Marcar vistas"),
          h("button", { class: "chip pick-act", f: "pick-unseen", onclick: () => mark(false) }, "Marcar no vistas"),
          h("button", { class: "chip pick-exit", f: "pick-cancel", onclick: () => stop(true) }, icon("close"), "Salir")
        ),
        h("span", { class: "pick-help muted small" }, "Con el mando: Atr\xE1s va a estos botones; otra vez Atr\xE1s, sale")
      );
    }
    document.body.appendChild(bar);
    paintCount();
    paintCards();
    toast("Elige las pel\xEDculas o series pulsando en ellas");
  }
  function stop(silent) {
    st2.on = false;
    st2.sel = {};
    document.body.classList.remove("picking");
    if (bar && bar.parentNode) bar.remove();
    paintCards();
    if (!silent) toast("Selecci\xF3n terminada");
    const scr = current();
    const f = scr && scr.el && scr.el.querySelector("[data-f]");
    if (f && !scr.el.contains(document.activeElement)) focusEl(f);
  }
  function toggle(item) {
    if (st2.sel[item.key]) delete st2.sel[item.key];
    else st2.sel[item.key] = item;
    paintCards();
    paintCount();
  }
  function pickAll() {
    const scr = current();
    const list = scr && typeof scr.pickAll === "function" ? scr.pickAll() : null;
    if (list && list.length) list.forEach((i) => st2.sel[i.key] = i);
    else return toast("Aqu\xED elige las que quieras una a una");
    paintCards();
    paintCount();
  }
  function mark(on) {
    const list = Object.keys(st2.sel).map((k) => st2.sel[k]);
    if (!list.length) return toast("Primero elige alguna pel\xEDcula o serie");
    const profile = st2.profile;
    const go = () => {
      stop(true);
      markMany(profile, list, on, (it) => seriesInfo(it.id).then((d) => {
        const eps = [];
        Object.keys(d.seasons).forEach((k) => d.seasons[k].forEach((e) => eps.push({ id: e.id, season: +(e.season || k), num: +e.episode_num || 0 })));
        return eps;
      })).then(() => refreshSeenBadges(document));
      refreshSeenBadges(document);
    };
    if (list.length > 1) confirmBox("\xBFMarcar " + list.length + " t\xEDtulos como " + (on ? "vistos" : "no vistos") + "?", "Marcar", go);
    else go();
  }
  setBackHook(() => {
    if (!st2.on) return false;
    if (bar && bar.contains(document.activeElement)) {
      stop();
      return true;
    }
    const f = bar && bar.querySelector(Object.keys(st2.sel).length ? '[data-fid="pick-seen"]' : '[data-fid="pick-cancel"]');
    if (f) focusEl(f);
    return true;
  });
  function reset2() {
    if (st2.on) stop(true);
  }

  // src/logo-h.jpg
  var logo_h_default = "data:image/jpeg;base64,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";

  // src/isotipo.png
  var isotipo_default = "data:image/png;base64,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";

  // src/nombre.png
  var nombre_default = "data:image/png;base64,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";

  // src/components.js
  var COLORS = ["#a8e6cf", "#a0c4ff", "#ffc6d9", "#ffe8a3", "#9fe3e6", "#c9e4a6", "#b8d4f0", "#ffb5b0"];
  var OLD_COLORS = ["#ff7a45", "#36cfc9", "#9254de", "#f759ab", "#ffc53d", "#73d13d", "#40a9ff", "#ff4d4f"];
  function brand(big) {
    if (big === "drawer") return h("div", { class: "brand drawer-brand" }, h("img", { class: "brand-hor", src: logo_h_default, alt: "MiCine" }));
    if (big) return h("div", { class: "brand big" }, h("img", { class: "brand-hor", src: logo_h_default, alt: "MiCine" }));
    return h("div", { class: "brand logo small" }, h("img", { class: "brand-iso", src: isotipo_default, alt: "" }), h("img", { class: "brand-name", src: nombre_default, alt: "MiCine" }));
  }
  function avatar(p, big) {
    const ci = COLORS.indexOf(String(p.color || "").toLowerCase());
    return h(
      "div",
      { class: "avatar" + (big ? " big" : ""), style: { background: p.color }, "data-c": ci >= 0 ? String(ci) : null },
      h("span", null, initials(p.name)),
      p.kids ? h("span", { class: "avatar-badge" }, p.age + " a\xF1os") : null
    );
  }
  function poster(src, title, cls) {
    const ph = h("div", { class: "ph" }, h("span", null, title));
    const wrap = h("div", { class: "poster " + (cls || "") }, ph);
    if (src) {
      const img2 = h("img", { alt: "", decoding: "async" });
      img2.onload = () => wrap.classList.add("loaded");
      img2.onerror = () => img2.remove();
      img2.src = src;
      wrap.appendChild(img2);
    }
    return wrap;
  }
  var seenFn = null;
  function setSeenCheck(fn) {
    seenFn = fn;
  }
  var seenNow = (i) => seenFn ? seenFn(i) === true : false;
  function refreshSeenBadges(root3) {
    if (!seenFn) return;
    Array.prototype.forEach.call((root3 || document).querySelectorAll(".card[data-fid]:not(.more)"), (c) => {
      const key = c.getAttribute("data-fid").split(":").pop();
      const v = seenFn({ key });
      const on = v === true;
      const part = typeof v === "string" ? v : "";
      const pb = c.querySelector(".part-badge");
      if ((pb ? pb.textContent : "") !== part) {
        if (pb) pb.remove();
        if (part) c.insertBefore(partBadge(part), c.children[1] || null);
      }
      if (on === c.classList.contains("is-seen")) return;
      c.classList.toggle("is-seen", on);
      const b = c.querySelector(".seen-badge");
      if (on && !b) c.insertBefore(h("div", { class: "seen-badge", title: "Visto" }, icon("seen")), c.children[1] || null);
      if (!on && b) b.remove();
    });
  }
  var MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  function releaseLabel(item, long) {
    const d = item.premiere ? new Date(item.premiere) : null;
    if (d && !isNaN(d.getTime()) && d.getUTCFullYear() > 1900) {
      const y = d.getUTCFullYear();
      if (item.kind === "series" && !long) return String(y);
      return d.getUTCDate() + " " + (long ? ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][d.getUTCMonth()] + " de " : MES[d.getUTCMonth()] + " ") + y;
    }
    return item.year ? String(item.year) : "";
  }
  var partBadge = (who) => h("div", { class: "part-badge", title: "Lo ha visto " + who }, who);
  var ANIM_G = /animaci|animation|animad|dibujos|cartoon|anime/i;
  var isAnimItem = (i) => (i.genres || []).some((g) => ANIM_G.test(String(g).normalize("NFD").replace(/[\u0300-\u036f]/g, "")));
  function card(item, onClick, opts) {
    opts = opts || {};
    const sv = !opts.noSeen && seenFn ? seenFn(item) : false;
    const seen = sv === true;
    const part = typeof sv === "string" ? sv : "";
    const when2 = releaseLabel(item, true);
    const el = h(
      "div",
      {
        class: "card" + (opts.wide ? " wide" : "") + (seen ? " is-seen" : "") + (isPicked(item.key) ? " picked" : ""),
        f: opts.fid || item.key,
        "data-key": item.key,
        role: "button",
        "aria-label": item.title + (when2 ? ", " + when2 : "") + (seen ? ", visto" : ""),
        // Eligiendo varias: pulsar la marca en vez de abrirla
        onclick: () => active() ? toggle(item) : onClick(item)
      },
      poster(item.poster, item.title),
      seen ? h("div", { class: "seen-badge", title: "Visto" }, icon("seen")) : part ? partBadge(part) : null,
      // Dibujos animados: marca pequeña en los perfiles de adultos (para distinguir Batman de dibujos del de carne y hueso)
      isAnimItem(item) ? h("div", { class: "anim-badge" }, "Dibujos") : null,
      opts.progress != null ? h("div", { class: "pbar" }, h("i", { style: { width: Math.round(opts.progress * 100) + "%" } })) : null,
      h("div", { class: "card-title" }, item.title),
      opts.sub ? h("div", { class: "card-sub" }, opts.sub) : opts.noDate || !releaseLabel(item) ? null : h("div", { class: "card-sub card-date" }, releaseLabel(item))
    );
    return el;
  }
  function askPin(title, onOk, opts) {
    opts = opts || {};
    let val = "";
    const dots = h("div", { class: "pin-dots" });
    const msg = h("div", { class: "pin-msg" }, opts.hint || "");
    const draw = () => {
      dots.innerHTML = "";
      for (let i = 0; i < 4; i++) dots.appendChild(h("i", { class: i < val.length ? "on" : "" }));
    };
    const press = (d) => {
      if (d === "del") val = val.slice(0, -1);
      else if (val.length < 4) val += d;
      draw();
      if (val.length === 4) {
        const v = val;
        setTimeout(() => {
          if (opts.check === false || (typeof opts.check === "function" ? opts.check(v) : v === S.pin())) {
            closeModal();
            onOk(v);
          } else {
            val = "";
            draw();
            msg.textContent = "PIN incorrecto";
            msg.className = "pin-msg err";
          }
        }, 150);
      }
    };
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "del", "0", "ok"];
    const pad = h(
      "div",
      { class: "keypad" },
      keys.map(
        (k) => k === "ok" ? h("button", { class: "key", f: true, onclick: () => closeModal() }, "Cancelar") : h("button", { class: "key", f: "pin" + k, onclick: () => press(k) }, k === "del" ? "\u232B" : k)
      )
    );
    draw();
    openModal([h("div", { class: "pin-head" }, icon("lock"), h("h2", null, title)), dots, msg, pad], {
      focus: '[data-fid="pin1"]',
      onKey: (e) => {
        if (e.keyCode >= 48 && e.keyCode <= 57) {
          press(String(e.keyCode - 48));
          return true;
        }
        if (e.keyCode >= 96 && e.keyCode <= 105) {
          press(String(e.keyCode - 96));
          return true;
        }
        if (e.keyCode === KEY3.BACKSPACE) {
          press("del");
          return true;
        }
        return false;
      }
    });
  }
  var unlocked = {};
  var pinOpen = () => Object.keys(unlocked).length > 0;
  function lockPins() {
    unlocked = {};
  }
  function guard(onOk) {
    if (!S.pin()) onOk();
    else askPin("PIN del administrador", onOk);
  }
  function guardProfile(p, onOk) {
    const own = S.profilePin(p);
    if (!own || unlocked[p.id]) return onOk();
    askPin("PIN de " + p.name, (v) => {
      unlocked[p.id] = true;
      onOk(v);
    }, { check: (v) => v === own || !!S.pin() && v === S.pin() });
  }
  function spinner(text) {
    return h("div", { class: "loading" }, h("div", { class: "spin" }), text ? h("div", null, text) : null);
  }
  function errorBox(msg, retry2) {
    return h(
      "div",
      { class: "error-box" },
      h("p", null, msg),
      retry2 ? h("button", { class: "btn", f: true, onclick: retry2 }, "Reintentar") : null
    );
  }
  function askText(title, value, okLabel, onOk, onCancel, o) {
    o = o || {};
    const input = h("input", { class: "search-input modal-input" + (o.code ? " code-input" : ""), f: "txt-input", type: o.type || "text", inputmode: o.inputmode || null, maxlength: o.maxlength || 40, value: value || "", placeholder: o.placeholder || "Nombre de la lista", autocapitalize: o.code ? "characters" : null, autocomplete: "off" });
    const ok = () => {
      const v = input.value.trim();
      if (!v) return toast(o.empty || "Escribe un nombre");
      closeModal();
      onOk(v);
    };
    input.addEventListener("keydown", (e) => {
      if (e.keyCode === 13) {
        e.preventDefault();
        e.stopPropagation();
        ok();
      }
    });
    openModal([
      h("h2", { class: "modal-title" }, title),
      o.hint ? h("p", { class: "muted small" }, o.hint) : null,
      input,
      h(
        "div",
        { class: "btns" },
        h("button", { class: "btn", f: "txt-cancel", onclick: () => {
          closeModal();
          if (onCancel) onCancel();
        } }, "Cancelar"),
        h("button", { class: "btn primary", f: "txt-ok", onclick: ok }, okLabel || "Guardar")
      )
    ], { focus: '[data-fid="txt-input"]' });
  }
  function listPicker(profile, item, onChange2) {
    const box = h("div", { class: "list-pick" });
    const draw = (focusId) => {
      box.innerHTML = "";
      S.lists(profile.id).forEach((l) => {
        const on = !!l.items[item.key];
        box.appendChild(h(
          "button",
          { class: "chip list-chip" + (on ? " on" : ""), f: "lp-" + l.id, onclick: () => {
            const now = S.toggleInList(profile.id, l.id, item);
            toast(now ? "A\xF1adido a " + l.name : "Quitado de " + l.name);
            draw("lp-" + l.id);
            if (onChange2) onChange2();
          } },
          icon(l.id === "fav" ? on ? "heart" : "heartLine" : on ? "check" : "plus"),
          l.name,
          h("span", { class: "muted small" }, " \xB7 " + Object.keys(l.items).length)
        ));
      });
      box.appendChild(h("button", { class: "chip list-chip new", f: "lp-new", onclick: () => {
        askText("Nueva lista", "", "Crear y a\xF1adir", (name) => {
          const l = S.createList(profile.id, name);
          S.toggleInList(profile.id, l.id, item);
          toast("A\xF1adido a " + name);
          if (onChange2) onChange2();
          listPicker(profile, item, onChange2);
        }, () => listPicker(profile, item, onChange2));
      } }, icon("plus"), "Nueva lista\u2026"));
      if (focusId) {
        const t = box.querySelector('[data-fid="' + focusId + '"]');
        if (t) focusEl(t);
      }
    };
    draw();
    openModal([
      h("h2", { class: "modal-title" }, "Guardar \xAB" + item.title + "\xBB en\u2026"),
      box,
      h("div", { class: "btns" }, h("button", { class: "btn primary", f: "lp-done", onclick: () => closeModal() }, "Listo"))
    ], { focus: ".list-chip" });
  }
  function askBirthYear(profile, onDone) {
    const f = S.profile(profile.id) || profile;
    const now = (/* @__PURE__ */ new Date()).getFullYear();
    let year = +f.born || 1990;
    let dec = Math.floor(year / 10) * 10;
    const decBox = h("div", { class: "chips wrap" });
    const yearBox = h("div", { class: "chips wrap" });
    const draw = (fid) => {
      decBox.innerHTML = "";
      yearBox.innerHTML = "";
      for (let d = 1940; d <= now - 5; d += 10) {
        decBox.appendChild(h("button", { class: "chip small" + (d === dec ? " on" : ""), f: "dec-" + d, onclick: () => {
          dec = d;
          draw("dec-" + d);
        } }, "A\xF1os " + String(d).slice(2)));
      }
      for (let y = dec; y < dec + 10 && y <= now; y++) {
        yearBox.appendChild(h("button", { class: "chip small" + (y === year ? " on" : ""), f: "yr-" + y, onclick: () => {
          year = y;
          f.born = y;
          delete f.noNostalgia;
          S.saveProfile(f);
          profile.born = y;
          closeModal();
          toast("A\xF1o de nacimiento: " + y);
          if (onDone) onDone(y);
        } }, String(y)));
      }
      if (fid) {
        const t = document.querySelector('.modal [data-fid="' + fid + '"]');
        if (t) focusEl(t);
      }
    };
    draw();
    openModal([
      h("h2", { class: "modal-title" }, "\xBFEn qu\xE9 a\xF1o naci\xF3 " + f.name + "?"),
      h("p", { class: "muted small" }, "Elige la d\xE9cada y despu\xE9s el a\xF1o. Solo se usa para la fila de Nostalgia."),
      decBox,
      h("div", { style: { height: "1rem" } }),
      yearBox,
      h(
        "div",
        { class: "btns" },
        f.born ? h("button", { class: "btn", f: "yr-clear", onclick: () => {
          delete f.born;
          S.saveProfile(f);
          delete profile.born;
          closeModal();
          if (onDone) onDone(null);
        } }, "Quitar") : null,
        h("button", { class: "btn", f: "yr-cancel", onclick: () => closeModal() }, "Cancelar")
      )
    ], { focus: '.modal [data-fid="yr-' + year + '"]' });
  }

  // src/screens/family.js
  var ago = (ts) => {
    if (!ts) return "";
    const d = Math.floor((Date.now() - ts) / 864e5);
    return d <= 0 ? "hoy" : d === 1 ? "ayer" : "hace " + d + " d\xEDas";
  };
  function LinkScreen(onLinked, onManual) {
    let ctl = null;
    const s = {
      theme: "adult",
      focusFirst: '[data-fid="link-rec"]',
      noNav: !!onManual,
      render() {
        const code = h("div", { class: "link-code" }, spinner());
        const status = h("p", { class: "muted small" }, "");
        const start3 = () => {
          if (ctl) ctl.stop();
          code.innerHTML = "";
          code.appendChild(spinner());
          status.textContent = "";
          status.className = "muted small";
          ctl = startPairing(() => {
            toast("\xA1Aparato vinculado a la cuenta de familia!");
            onLinked();
          }, (e) => {
            status.textContent = e.message + ". ";
            status.className = "err";
            status.appendChild(h("button", { class: "btn small", f: "link-again", onclick: start3 }, "Pedir otro c\xF3digo"));
          });
          ctl.ready.then((c) => {
            code.innerHTML = "";
            code.appendChild(h("span", null, c.slice(0, 3)));
            code.appendChild(h("span", null, c.slice(3)));
            status.textContent = "Esperando\u2026 (el c\xF3digo vale 15 minutos)";
          }, (e) => {
            code.innerHTML = "";
            status.textContent = "No se pudo conectar con la cuenta de familia (" + e.message + "). ";
            status.className = "err";
            status.appendChild(h("button", { class: "btn small", f: "link-again", onclick: start3 }, "Reintentar"));
          });
        };
        start3();
        return h(
          "div",
          { class: "screen center vscroll" },
          h(
            "div",
            { class: "login-box link-box" },
            brand(true),
            h("h2", null, "Vincular con la cuenta de familia"),
            h(
              "p",
              null,
              "En un m\xF3vil o tele que ya tenga Mi Cine, entra en el perfil del administrador \u2192 ",
              h("b", null, "Ajustes \u2192 Cuenta de familia \u2192 Vincular aparato"),
              " y escribe este c\xF3digo:"
            ),
            code,
            status,
            h("p", { class: "muted small" }, "Este aparato recibir\xE1 los perfiles, los PIN, las listas, lo visto y los datos del servidor. No hace falta escribir nada m\xE1s aqu\xED."),
            h(
              "div",
              { class: "btns" },
              h("button", { class: "btn", f: "link-rec", onclick: () => askText(
                "C\xF3digo de recuperaci\xF3n",
                "",
                "Recuperar",
                (v) => recoverWith(v, onLinked),
                null,
                { placeholder: "XXXX-XXXX-XXXX", code: true, maxlength: 16, empty: "Escribe el c\xF3digo", hint: "Solo si no queda ning\xFAn aparato vinculado: es el c\xF3digo de 12 letras y n\xFAmeros que te dio la app al crear la cuenta." }
              ) }, "Tengo el c\xF3digo de recuperaci\xF3n"),
              onManual ? h("button", { class: "btn", f: "link-manual", onclick: () => {
                if (ctl) ctl.stop();
                onManual();
              } }, "Configurar a mano") : null
            )
          )
        );
      },
      destroy() {
        if (ctl) ctl.stop();
      }
    };
    return s;
  }
  function recoverWith(code, onLinked) {
    return __async(this, null, function* () {
      const node = openModal([spinner("Recuperando la cuenta de familia\u2026")]);
      try {
        yield recover(code);
        if (document.body.contains(node)) closeModal();
        toast("\xA1Cuenta de familia recuperada!");
        onLinked();
      } catch (e) {
        if (document.body.contains(node)) closeModal();
        toast(e.message);
      }
    });
  }
  function showRecovery(code, then) {
    openModal([
      h("h2", { class: "modal-title" }, "C\xF3digo de recuperaci\xF3n"),
      h("div", { class: "rec-code" }, code),
      h("p", null, "Hazle una foto o ap\xFAntalo y gu\xE1rdalo bien. Solo hace falta si un d\xEDa no queda ning\xFAn aparato vinculado (por ejemplo, si cambias de m\xF3vil y de teles a la vez)."),
      h("p", { class: "muted small" }, "Con \xE9l se recupera todo: perfiles, listas, lo visto y los datos del servidor."),
      h("div", { class: "btns" }, h("button", { class: "btn primary", f: "rec-ok", onclick: () => {
        closeModal();
        if (then) then();
      } }, "Ya lo he guardado"))
    ], { focus: '[data-fid="rec-ok"]' });
  }
  function placeText(place) {
    if (!place || place === "all") return S.groups().length ? "todas las casas" : "toda la familia";
    if (place.indexOf("o:") === 0) {
      const p = S.profile(place.slice(2));
      return "personal de " + (p ? p.name : "?");
    }
    const g = S.groups().filter((x) => x.id === place.slice(2))[0];
    return "casa " + (g ? g.name : "?");
  }
  var devRequests = () => load("mc.devreq", []);
  function addRequest(d, who) {
    const l = devRequests().filter((r) => r.uid !== d.uid);
    l.push({ uid: d.uid, name: d.name, by: who, ts: Date.now() });
    save("mc.devreq", l);
  }
  function dropRequest(uid2) {
    save("mc.devreq", devRequests().filter((r) => r.uid !== uid2));
  }
  function linkDevice(me, admin) {
    approve2(me, admin);
  }
  function pickPlace(me, admin, cur, done2) {
    const gs2 = S.groups();
    const people = admin ? S.profiles().filter((p) => !p.kids && !S.isGroup(p)) : [me];
    const myCasas = me && me.groups && me.groups.length ? gs2.filter((g) => me.groups.indexOf(g.id) >= 0) : gs2;
    const casas = admin ? gs2 : myCasas;
    const opts = people.map((p) => ({ place: "o:" + p.id, label: admin && p.id !== me.id ? "Personal de " + p.name : "Solo m\xEDo (" + p.name + ")", hint: "m\xF3vil o tableta" })).concat(casas.map((g) => ({ place: "c:" + g.id, label: "Casa: " + g.name, hint: "tele" })));
    if (admin || !gs2.length) opts.push({ place: "all", label: gs2.length ? "Todas las casas" : "De toda la familia", hint: "tele" });
    openModal([
      h("h2", { class: "modal-title" }, "\xBFDe qui\xE9n es este aparato?"),
      h("p", { class: "muted small" }, "Uno personal (tu m\xF3vil) muestra tu perfil y tus perfiles de grupo. Uno de casa (la tele) muestra los perfiles de esa casa."),
      h("div", { class: "chips wrap" }, opts.map((o) => h("button", { class: "chip" + (o.place === cur ? " on" : ""), f: "pl-" + o.place.replace(":", "-"), onclick: () => {
        closeModal();
        done2(o.place);
      } }, o.label))),
      h("div", { class: "btns" }, h("button", { class: "btn", f: "pl-cancel", onclick: () => closeModal() }, "Cancelar"))
    ]);
  }
  function approve2(me, admin) {
    askText("Vincular aparato", "", "Seguir", (v) => {
      const node = openModal([spinner("Buscando el aparato\u2026")]);
      peek(v).then((d) => {
        if (document.body.contains(node)) closeModal();
        askText("Nombre del aparato", d.name, "Seguir", (name) => pickPlace(me, admin, null, (place) => __async(null, null, function* () {
          const n2 = openModal([spinner("Vinculando\u2026")]);
          try {
            const nm = yield approve(d.code, { name, place, by: me ? me.name : "" });
            if (document.body.contains(n2)) closeModal();
            toast("\xAB" + nm + "\xBB ya est\xE1 en la cuenta de familia (" + placeText(place) + ")");
          } catch (e) {
            if (document.body.contains(n2)) closeModal();
            toast(e.message);
          }
        })), null, { placeholder: "Por ejemplo: Tele del sal\xF3n", maxlength: 40, empty: "Escribe un nombre", hint: "Para reconocerlo en la lista de aparatos." });
      }, (e) => {
        if (document.body.contains(node)) closeModal();
        toast(e.message);
      });
    }, null, { placeholder: "000000", type: "tel", inputmode: "numeric", maxlength: 7, code: true, empty: "Escribe el c\xF3digo", hint: "Escribe el c\xF3digo de 6 n\xFAmeros que se ve en el aparato nuevo." });
  }
  function familySection(rerender, profile) {
    if (!enabled()) return null;
    const me = profile ? S.profile(profile.id) || profile : S.admin();
    const admin = !profile || S.isAdmin(me);
    const box = h("div", { class: "family-box" });
    if (!linked()) {
      if (!admin) return null;
      box.appendChild(h(
        "p",
        { class: "muted" },
        'Con la cuenta de familia, todos los aparatos de casa comparten perfiles, PIN, listas, lo visto, "Seguir viendo" y los datos del servidor. ',
        "Si una tele pierde los datos o cambias de servidor, no se pierde nada. No hace falta email."
      ));
      box.appendChild(h(
        "div",
        { class: "btns" },
        h("button", { class: "btn primary", f: "fam-create", onclick: () => guard(create) }, "Crear cuenta de familia"),
        h("button", { class: "btn", f: "fam-join", onclick: () => push2(LinkScreen(() => {
          back();
          rerender("fam-link");
        })) }, "Unir este aparato a la familia")
      ));
      return box;
    }
    const pend = admin ? devRequests() : [];
    if (pend.length) {
      const rb = h("div", { class: "dev-reqs" }, h("label", null, "Solicitudes para quitar aparatos"));
      pend.forEach((r) => rb.appendChild(h(
        "div",
        { class: "dev-row" },
        h("div", { class: "dev-name" }, r.by + " pide quitar \xAB" + r.name + "\xBB", h("span", { class: "muted small" }, "  \xB7 " + ago(r.ts))),
        h("button", { class: "btn small primary", f: "rq-ok-" + r.uid, onclick: () => guard(() => __async(null, null, function* () {
          try {
            yield unlink(r.uid);
            dropRequest(r.uid);
            toast("\xAB" + r.name + "\xBB ya no est\xE1 en la cuenta de familia");
            rerender("fam-devs");
          } catch (e) {
            toast(e.message);
          }
        })) }, "Quitar"),
        h("button", { class: "btn small", f: "rq-no-" + r.uid, onclick: () => {
          dropRequest(r.uid);
          toast("Solicitud rechazada");
          rerender("fam-devs");
        } }, "No quitar")
      )));
      box.appendChild(rb);
    }
    box.appendChild(h("p", { class: "muted" }, admin ? "Este aparato est\xE1 en la cuenta de familia: los cambios se guardan para todos los aparatos vinculados." : "Puedes vincular aparatos nuevos (tu m\xF3vil, una tele\u2026) y ponerles nombre. Para quitar uno, se lo pides a " + ((S.admin() || {}).name || "el administrador") + "."));
    box.appendChild(h(
      "div",
      { class: "btns" },
      h("button", { class: "btn primary", f: "fam-link", onclick: () => admin ? guard(() => linkDevice(me, true)) : linkDevice(me, false) }, "Vincular aparato"),
      h("button", { class: "btn", f: "fam-devs", onclick: devicesModal }, "Aparatos vinculados"),
      h("button", { class: "btn", f: "fam-sync", onclick: syncNow }, "Sincronizar ahora"),
      admin ? h("button", { class: "btn", f: "fam-rec", onclick: () => guard(() => confirmBox("\xBFCrear un c\xF3digo de recuperaci\xF3n nuevo? El anterior dejar\xE1 de valer.", "Crear", newRec)) }, "C\xF3digo de recuperaci\xF3n nuevo") : null
    ));
    return box;
    function create() {
      return __async(this, null, function* () {
        const node = openModal([spinner("Creando la cuenta de familia\u2026")]);
        try {
          const code = yield createFamily();
          if (document.body.contains(node)) closeModal();
          showRecovery(code, () => rerender("fam-link"));
        } catch (e) {
          if (document.body.contains(node)) closeModal();
          toast("No se pudo crear: " + e.message);
        }
      });
    }
    function devicesModal(focusFid) {
      return __async(this, null, function* () {
        const list = h("div", { class: "dev-list" }, spinner());
        openModal([
          h("h2", { class: "modal-title" }, "Aparatos vinculados"),
          list,
          h("div", { class: "btns" }, h("button", { class: "btn", f: "dev-close", onclick: () => closeModal() }, "Cerrar"))
        ], { focus: '[data-fid="dev-close"]' });
        let devs;
        try {
          devs = yield devices();
        } catch (e) {
          list.innerHTML = "";
          list.appendChild(h("p", { class: "err" }, "No se pudo cargar: " + e.message));
          return;
        }
        const again = (fid) => {
          closeModal();
          devicesModal(fid);
        };
        const asked = {};
        devRequests().forEach((r) => asked[r.uid] = 1);
        list.innerHTML = "";
        const myCasas = me && me.groups && me.groups.length ? me.groups : null;
        const mineOrMyHouse = (d) => d.me || me && d.place === "o:" + me.id || !!myCasas && myCasas.some((g) => d.place === "c:" + g);
        if (!admin && myCasas) devs = devs.filter(mineOrMyHouse);
        if (!devs.length) list.appendChild(h("p", { class: "muted" }, "No hay aparatos de tu casa."));
        devs.forEach((d) => {
          const mine = admin || d.me || d.place === "o:" + (me && me.id) || me && d.byName === me.name;
          list.appendChild(h(
            "div",
            { class: "dev-row" },
            h(
              "div",
              { class: "dev-name" },
              d.name + (d.me ? " (este aparato)" : ""),
              h("span", { class: "muted small" }, "  \xB7 " + placeText(d.place) + " \xB7 vinculado " + ago(d.ts) + (d.byName ? " por " + d.byName : "") + (d.seen ? " \xB7 usado " + ago(d.seen) : ""))
            ),
            mine ? h("button", { class: "btn small", f: "dev-ren-" + d.uid, onclick: () => askText("Nombre del aparato", d.name, "Guardar", (v) => __async(null, null, function* () {
              try {
                yield editDevice(d.uid, { name: v.slice(0, 40) });
                again("dev-ren-" + d.uid);
              } catch (e) {
                toast(e.message);
              }
            }), null, { maxlength: 40 }) }, "Nombre") : null,
            admin ? h("button", { class: "btn small", f: "dev-pl-" + d.uid, onclick: () => pickPlace(me, admin, d.place, (place) => __async(null, null, function* () {
              try {
                yield editDevice(d.uid, { place });
                toast("\xAB" + d.name + "\xBB: " + placeText(place));
                again("dev-pl-" + d.uid);
              } catch (e) {
                toast(e.message);
              }
            })) }, "De qui\xE9n es") : null,
            d.me ? null : admin ? h("button", { class: "btn small danger", f: "dev-" + d.uid, onclick: () => guard(() => confirmBox("\xBFQuitar \xAB" + d.name + "\xBB de la cuenta de familia?", "Quitar", () => __async(null, null, function* () {
              try {
                yield unlink(d.uid);
                dropRequest(d.uid);
                toast("\xAB" + d.name + "\xBB ya no est\xE1 en la cuenta de familia");
                again();
              } catch (e) {
                toast(e.message);
              }
            }))) }, "Quitar") : asked[d.uid] ? h("span", { class: "muted small" }, "Pedido quitar") : h("button", { class: "btn small", f: "dev-" + d.uid, onclick: () => confirmBox("\xBFPedir a " + ((S.admin() || {}).name || "el administrador") + " que quite \xAB" + d.name + "\xBB?", "Pedir", () => {
              addRequest(d, me ? me.name : "");
              toast("Solicitud enviada a " + ((S.admin() || {}).name || "el administrador"));
              again("dev-close");
            }) }, "Pedir que se quite")
          ));
        });
        const f = typeof focusFid === "string" && list.querySelector('[data-fid="' + focusFid + '"]') || list.querySelector("[data-f]");
        if (f) focusEl(f);
      });
    }
    function syncNow() {
      return __async(this, null, function* () {
        try {
          yield push();
          const ch = yield pull();
          toast(ch.length ? "Sincronizado: " + ch.length + " cambios recibidos" : "Todo al d\xEDa");
          if (ch.length) rerender("fam-sync");
        } catch (e) {
          toast("No se pudo sincronizar: " + e.message);
        }
      });
    }
    function newRec() {
      return __async(this, null, function* () {
        try {
          showRecovery(yield newRecoveryCode());
        } catch (e) {
          toast(e.message);
        }
      });
    }
  }
  function familyStatus() {
    if (!linked()) return null;
    return h("p", { class: "muted small" }, "Este aparato est\xE1 en la cuenta de familia de " + ((S.admin() || {}).name || "casa") + ": tus cambios se guardan en todos los aparatos.");
  }

  // src/update.js
  var UPDATE_BASE = "https://raw.githubusercontent.com/pabrodta/mi-cine-actualizaciones/main/";
  var base2 = () => window.MICINE_UPDATE_BASE || UPDATE_BASE;
  var KEY4 = "mc.upd";
  var LAST = "mc.upd.last";
  var CHECK_EVERY = 3600 * 1e3;
  var built = true ? 1796717051 : 0;
  function webVersion() {
    return window.MICINE_RUNNING_WEB || built || 0;
  }
  function nativeVersion() {
    const A2 = window.AndroidApp;
    try {
      return A2 && A2.nativeVersion ? +A2.nativeVersion() : 0;
    } catch (e) {
      return 0;
    }
  }
  var isAndroid = () => !!window.AndroidApp;
  function fmtVersion(v) {
    if (!v) return "de desarrollo";
    const d = new Date(v * 1e3);
    const p = (n) => (n < 10 ? "0" : "") + n;
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }
  var state = { ready: null, apk: null, checking: false, error: null, remote: null };
  var listeners2 = [];
  var getState = () => state;
  var hasUpdate = () => !!(state.ready || state.apk);
  function onChange(fn) {
    listeners2.push(fn);
    return () => listeners2.splice(listeners2.indexOf(fn), 1);
  }
  function set(p) {
    state = Object.assign({}, state, p);
    listeners2.slice().forEach((fn) => {
      try {
        fn(state);
      } catch (e) {
      }
    });
  }
  function stored() {
    try {
      const u = JSON.parse(localStorage.getItem(KEY4) || "null");
      return u && u.v > webVersion() ? u : null;
    } catch (e) {
      return null;
    }
  }
  function get2(url, asText2) {
    return new Promise((resolve, reject) => {
      const x = new XMLHttpRequest();
      x.open("GET", url + (url.indexOf("?") >= 0 ? "&" : "?") + "t=" + Date.now());
      x.timeout = 6e4;
      x.onload = () => {
        if (x.status >= 200 && x.status < 300) {
          if (asText2) return resolve(x.responseText);
          try {
            resolve(JSON.parse(x.responseText));
          } catch (e) {
            reject(new Error("Respuesta no v\xE1lida"));
          }
        } else {
          const e = new Error(x.status === 404 ? "Todav\xEDa no hay actualizaciones publicadas" : "Error " + x.status);
          e.status = x.status;
          reject(e);
        }
      };
      x.onerror = () => reject(new Error("Sin conexi\xF3n con el servidor de actualizaciones"));
      x.ontimeout = () => reject(new Error("El servidor de actualizaciones no responde"));
      x.send();
    });
  }
  function check(manual) {
    return __async(this, null, function* () {
      if (state.checking) return state;
      set({ checking: true, error: null });
      try {
        const v = yield get2(base2() + "version.json");
        localStorage.setItem(LAST, String(Date.now()));
        const patch = { remote: v, apk: null };
        if (isAndroid() && v.android && v.android > nativeVersion()) patch.apk = v;
        const okNative = !isAndroid() || !v.minAndroid || nativeVersion() >= v.minAndroid;
        const have = stored();
        const bad = +localStorage.getItem("mc.upd.bad") || 0;
        if (v.web > webVersion() && v.web !== bad && okNative && !(have && have.v >= v.web)) {
          const [js, css] = yield Promise.all([get2(base2() + "bundle.js", true), get2(base2() + "style.css", true)]);
          if (js.length < 2e4 || js.indexOf("MiCine") < 0 || css.length < 2e3) throw new Error("La descarga lleg\xF3 incompleta");
          try {
            localStorage.setItem(KEY4, JSON.stringify({ v: v.web, js, css, notes: v.notes || "" }));
          } catch (e) {
            throw new Error("No hay espacio para guardar la actualizaci\xF3n");
          }
        }
        patch.ready = stored();
        set(Object.assign(patch, { checking: false }));
      } catch (e) {
        set({ checking: false, error: e.message, ready: stored() });
        if (manual) throw e;
      }
      return state;
    });
  }
  function applyNow() {
    if (!stored()) return false;
    location.reload();
    return true;
  }
  function applyIfReady() {
    return stored() ? applyNow() : false;
  }
  function installApk() {
    const v = state.apk || state.remote;
    if (!isAndroid() || !v) return false;
    const A2 = window.AndroidApp;
    if (!A2.installUpdate) return false;
    A2.installUpdate(base2() + (v.apk || "MiCine.apk"));
    return true;
  }
  function laterInfo() {
    try {
      return JSON.parse(localStorage.getItem("mc.upd.later") || "{}");
    } catch (e) {
      return {};
    }
  }
  function setLater(v) {
    try {
      localStorage.setItem("mc.upd.later", JSON.stringify({ v, ts: Date.now() }));
    } catch (e) {
    }
  }
  function startAuto2(onFound) {
    const run = () => {
      const last = +localStorage.getItem(LAST) || 0;
      if (Date.now() - last < CHECK_EVERY) {
        set({ ready: stored() });
        if (onFound && (state.ready || state.apk)) onFound(state);
        return;
      }
      check(false).then((s) => {
        if (onFound && (s.ready || s.apk)) onFound(s);
      });
    };
    setTimeout(run, 8e3);
    setInterval(run, 20 * 60 * 1e3);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) setTimeout(run, 1500);
    });
  }
  function bootOk() {
    try {
      localStorage.removeItem("mc.upd.boot");
    } catch (e) {
    }
  }
  window.MiCineUpdate = function(msg) {
    set({ apkMsg: msg });
  };

  // src/kids.js
  var KID_CAT = /infantil|niñ[oa]s?|kids?\b|child|anima(ci[oó]n|cion|da|do|tion)|disney|pixar|dreamworks|famil|dibujo|cartoon|peque|junior|nick|baby|beb[eé]|toons?\b/i;
  var NO_KIDS = /adult|xxx|\+ ?18|18 ?\+|er[oó]tic|terror|horror|anime/i;
  function suggestKidCats(cats) {
    return cats.filter((c) => KID_CAT.test(c.category_name) && !NO_KIDS.test(c.category_name)).map((c) => String(c.category_id));
  }
  var CERT_AGE = {
    TP: 0,
    A: 0,
    APTA: 0,
    AL: 0,
    L: 0,
    U: 0,
    G: 0,
    "TV-Y": 0,
    "TV-G": 0,
    "0": 0,
    "TV-Y7": 7,
    "TV-Y7-FV": 7,
    PG: 8,
    "TV-PG": 10,
    "PG-13": 13,
    "TV-14": 14,
    R: 17,
    "TV-MA": 17,
    "NC-17": 18,
    X: 18
  };
  function certToAge(c) {
    if (c == null) return null;
    c = String(c).trim().toUpperCase();
    if (!c) return null;
    if (c in CERT_AGE) return CERT_AGE[c];
    c = c.replace(/^[A-Z]{2}[-/ ]/, "");
    if (c === "APTA" || c === "TP" || c === "ER") return 0;
    if (c === "NR" || c === "UNRATED" || c === "NOT RATED") return null;
    if (c in CERT_AGE) return CERT_AGE[c];
    const m = c.match(/(\d{1,2})/);
    return m ? +m[1] : null;
  }
  var KID_GENRES = [16, 10751, 10762];
  var meta = load("mc.meta", {});
  var dirty = 0;
  function saveMeta(force) {
    if (++dirty >= 25 || force) {
      dirty = 0;
      save("mc.meta", meta);
    }
  }
  function clearMeta() {
    meta = {};
    save("mc.meta", meta);
  }
  function hasTmdb() {
    const c = S.cfg();
    return !!(c && c.tmdbKey);
  }
  function passes(p, m) {
    if (m.a == null) return !!m.kg;
    if (m.a > p.age) return false;
    if (p.age <= 7 && !m.kg) return false;
    return true;
  }
  var KID_GENRE_NAMES = /anima|famil|infantil|kids|child|niñ/i;
  function serverMeta(item) {
    if (!item.cert && !(item.genres && item.genres.length)) return null;
    const a = certToAge(item.cert);
    const kg = (item.genres || []).some((g) => KID_GENRE_NAMES.test(g));
    return { a, kg };
  }
  function ageOf(item) {
    const a = certToAge(item.cert);
    if (a != null) return a;
    const m = meta[item.key];
    return m && m.a != null ? m.a : null;
  }
  function isAllowed(p, item) {
    if (!p || !p.kids) return true;
    const k = item.key;
    if (p.block && p.block[k]) return false;
    if (p.allow && p.allow[k]) return true;
    const cats = p.cats && p.cats[item.kind === "movie" ? "vod" : "series"] || [];
    if (!cats.some((c) => inCat(item, c))) return false;
    const sm = serverMeta(item);
    const m = sm && sm.a != null ? sm : meta[k] || sm;
    if (m) return passes(p, m);
    if (hasTmdb()) return false;
    return !(S.cfg() && S.cfg().type === "emby");
  }
  function needsCheck(item) {
    return hasTmdb() && !meta[item.key] && certToAge(item.cert) == null;
  }
  function tmdb(path, params) {
    const key = S.cfg().tmdbKey.trim();
    const bearer = key.length > 40;
    const base3 = window.MICINE_TMDB_BASE || "https://api.themoviedb.org/3";
    const url = base3 + path + "?" + (params || "") + (bearer ? "" : "&api_key=" + encodeURIComponent(key));
    return fetchJson(url, bearer ? { headers: { Authorization: "Bearer " + key } } : void 0, 15e3);
  }
  function testTmdb(key) {
    const c = S.cfg() || {};
    const prev = c.tmdbKey;
    c.tmdbKey = key;
    S.setCfg(c);
    return tmdb("/configuration", "").then(
      () => true,
      (e) => {
        c.tmdbKey = prev;
        S.setCfg(c);
        throw e;
      }
    );
  }
  function classify(item) {
    return __async(this, null, function* () {
      const tv = item.kind !== "movie";
      let id = item.tmdb;
      if (!id) {
        const n = cleanName(item.title);
        const q = "query=" + encodeURIComponent(n.title) + "&language=es-ES&include_adult=false";
        const y = item.year || n.year;
        let r = y ? yield tmdb("/search/" + (tv ? "tv" : "movie"), q + (tv ? "&first_air_date_year=" : "&year=") + y) : null;
        if (!r || !r.results || !r.results.length) r = yield tmdb("/search/" + (tv ? "tv" : "movie"), q);
        const best = r && r.results && r.results[0];
        if (!best) return { a: null, kg: false, nf: 1 };
        if (best.adult) return { a: 18, kg: false };
        id = best.id;
      }
      const d = yield tmdb("/" + (tv ? "tv" : "movie") + "/" + id, "append_to_response=" + (tv ? "content_ratings" : "release_dates"));
      const genres = (d.genres || []).map((g) => g.id);
      const kg = genres.some((g) => KID_GENRES.indexOf(g) >= 0);
      const certs = {};
      if (tv) {
        (d.content_ratings && d.content_ratings.results || []).forEach((r) => certs[r.iso_3166_1] = r.rating);
      } else {
        (d.release_dates && d.release_dates.results || []).forEach((r) => {
          const c = (r.release_dates || []).map((x) => x.certification).filter(Boolean)[0];
          if (c) certs[r.iso_3166_1] = c;
        });
      }
      let a = certToAge(certs.ES);
      if (a == null) a = certToAge(certs.US);
      if (a == null) a = certToAge(certs.MX);
      if (a == null) a = certToAge(certs.GB);
      if (d.adult) a = 18;
      return { a, kg };
    });
  }
  function checkAll(list, onProgress, isCancelled) {
    return __async(this, null, function* () {
      const todo = list.filter(needsCheck);
      let done2 = 0;
      let i = 0;
      const worker = () => __async(null, null, function* () {
        while (i < todo.length && !(isCancelled && isCancelled())) {
          const it = todo[i++];
          try {
            meta[it.key] = yield classify(it);
            saveMeta();
          } catch (e) {
            console.warn("TMDB", it.title, e && e.message);
          }
          done2++;
          if (onProgress) onProgress(done2, todo.length);
        }
      });
      yield Promise.all([worker(), worker(), worker(), worker()]);
      saveMeta(true);
      return todo.length;
    });
  }
  function kidsCatalog(p) {
    return __async(this, null, function* () {
      const out = { movie: [], series: [] };
      const jobs = [];
      (p.cats.vod || []).forEach((c) => jobs.push(items("movie", c).then((l) => out.movie = out.movie.concat(l), () => {
      })));
      (p.cats.series || []).forEach((c) => jobs.push(items("series", c).then((l) => out.series = out.series.concat(l), () => {
      })));
      yield Promise.all(jobs);
      ["movie", "series"].forEach((kind) => {
        const seen = {};
        out[kind] = out[kind].filter((i) => !seen[i.key] && (seen[i.key] = 1));
      });
      const snaps = p.allowSnap || {};
      Object.keys(snaps).forEach((k) => {
        const it = snaps[k];
        const l = out[it.kind];
        if (!l.some((x) => x.key === k)) l.push(it);
      });
      return out;
    });
  }
  function setKidAccess(p, item, visible) {
    p.allow = p.allow || {};
    p.block = p.block || {};
    p.allowSnap = p.allowSnap || {};
    delete p.allow[item.key];
    delete p.block[item.key];
    delete p.allowSnap[item.key];
    p.block[item.key] = 1;
    if (visible) {
      delete p.block[item.key];
      p.allow[item.key] = 1;
      p.allowSnap[item.key] = item;
    }
    S.saveProfile(p);
  }

  // src/screens/login.js
  var DEFAULT_SERVER = "http://tuemby11.ddns.net:8097";
  var OLD_SERVERS = /tuemby13\.ddns\.net/i;
  var sameServer = (a, b) => String(a || "").replace(/^https?:\/\//i, "").replace(/\/+$/, "").toLowerCase() === String(b || "").replace(/^https?:\/\//i, "").replace(/\/+$/, "").toLowerCase();
  function relinkTitles() {
    return __async(this, null, function* () {
      try {
        const [m, se] = yield Promise.all([items("movie", null), items("series", null)]);
        return remap(m.concat(se));
      } catch (e) {
        return null;
      }
    });
  }
  function LoginScreen(onDone) {
    const old = S.cfg() || {};
    return {
      theme: "adult",
      focusFirst: "#f-user",
      render() {
        const server = h("input", { id: "f-server", f: true, type: "url", value: old.server || DEFAULT_SERVER, placeholder: "http://servidor:puerto" });
        const user = h("input", { id: "f-user", f: true, type: "text", value: old.user || "", placeholder: "Usuario o email", autocapitalize: "off", autocomplete: "off" });
        const pass = h("input", { id: "f-pass", f: true, type: "password", value: old.pass || "", placeholder: "Contrase\xF1a" });
        const msg = h("div", { class: "form-msg" });
        const btn = h("button", { class: "btn primary", f: true, onclick: go }, "Entrar");
        function go() {
          return __async(this, null, function* () {
            const cfg = Object.assign({}, old, { server: server.value.trim(), user: user.value.trim(), pass: pass.value });
            if (!cfg.server || !cfg.user || !cfg.pass) {
              msg.textContent = "Completa los tres campos";
              return;
            }
            msg.textContent = "Conectando\u2026";
            msg.className = "form-msg";
            btn.disabled = true;
            try {
              Object.assign(cfg, yield login(cfg));
              const moved = old.oldServer || old.server && old.user && (!sameServer(old.server, cfg.server) || old.user !== cfg.user);
              delete cfg.oldServer;
              S.setCfg(cfg);
              setConfig(cfg);
              if (moved) {
                msg.textContent = "Buscando tus t\xEDtulos en el servidor nuevo\u2026";
                const r = yield relinkTitles();
                if (r && (r.ok || r.lost)) toast("Lo visto y tus listas se han pasado al servidor nuevo (" + r.ok + " t\xEDtulos" + (r.lost ? ", " + r.lost + " no est\xE1n en este servidor" : "") + ")");
              }
              onDone();
            } catch (e) {
              msg.textContent = e.message;
              msg.className = "form-msg err";
            } finally {
              btn.disabled = false;
            }
          });
        }
        [server, user, pass].forEach((i) => i.addEventListener("keydown", (e) => {
          if (e.keyCode === 13 && i === pass) go();
        }));
        return h(
          "div",
          { class: "screen center" },
          h(
            "div",
            { class: "login-box" },
            brand(true),
            h("p", { class: "muted" }, S.cfg() && S.cfg().user ? "Escribe los datos de tu servicio." : "Escribe los datos de tu servicio. Si usas la cuenta de familia, se guardan para todos tus aparatos."),
            h("label", null, "Servidor"),
            server,
            h("label", null, "Usuario o email"),
            user,
            h("label", null, "Contrase\xF1a"),
            pass,
            msg,
            btn
          )
        );
      }
    };
  }

  // src/screens/updateBox.js
  function updateBox() {
    const status = h("div", { class: "form-msg" });
    const btns = h("div", { class: "btns" });
    const box = h(
      "div",
      { class: "update-box" },
      h(
        "p",
        { class: "muted small" },
        "Versi\xF3n de la app: " + fmtVersion(webVersion()) + (isAndroid() ? "  \xB7  Android " + (nativeVersion() || 1) : "")
      ),
      h("p", { class: "muted small" }, "Mi Cine busca versiones nuevas sola cada pocas horas y las pone al volver a la pantalla de perfiles. No hace falta reinstalar."),
      status,
      btns
    );
    const draw = (st3) => {
      const had = btns.contains(document.activeElement) ? document.activeElement.getAttribute("data-fid") : null;
      btns.innerHTML = "";
      status.className = "form-msg";
      if (st3.checking) status.textContent = "Buscando\u2026";
      else if (st3.error) {
        status.textContent = st3.error;
        status.className = "form-msg err";
      } else if (st3.ready) status.textContent = "Versi\xF3n nueva descargada (" + fmtVersion(st3.ready.v) + ")" + (st3.ready.notes ? ": " + st3.ready.notes : "");
      else if (st3.remote) status.textContent = "Tienes la \xFAltima versi\xF3n.";
      else status.textContent = "";
      if (st3.apkMsg) status.textContent += (status.textContent ? "  " : "") + st3.apkMsg;
      if (st3.apk || st3.ready) btns.appendChild(h("button", { class: "btn primary", f: "upd-go", onclick: () => {
        if (st3.apk && installApk()) return toast("Descargando la app nueva\u2026 Android te pedir\xE1 instalarla");
        if (st3.apk && !st3.ready) return toast("Esta versi\xF3n de la app no puede instalarse sola: descarga el APK nuevo");
        applyNow();
      } }, "Actualizar"));
      btns.appendChild(h("button", { class: "btn", f: "upd-check", onclick: () => check(true).catch(() => {
      }) }, "Buscar actualizaciones"));
      if (had) {
        const t = btns.querySelector('[data-fid="' + had + '"]:not([disabled])') || btns.querySelector("[data-f]:not([disabled])");
        if (t) focusEl(t);
      }
    };
    draw(getState());
    const off = onChange((st3) => {
      if (!document.body.contains(box)) return off();
      draw(st3);
    });
    return box;
  }
  function updatesModal() {
    openModal([
      h("h2", { class: "modal-title" }, "Actualizaciones"),
      updateBox(),
      h("div", { class: "btns" }, h("button", { class: "btn", f: "upd-close", onclick: () => closeModal() }, "Cerrar"))
    ], { focus: '[data-fid="upd-go"],[data-fid="upd-check"]' });
  }

  // src/screens/langBox.js
  function langBox(cur, onPick, pre) {
    pre = pre || "lang";
    const box = h("div", { class: "lang-box" });
    const draw = () => {
      box.innerHTML = "";
      box.appendChild(h("label", null, "Audio"));
      box.appendChild(h("div", { class: "chips wrap", role: "radiogroup", "aria-label": "Idioma del audio" }, AUDIO.map(([id, name]) => h("button", { class: "chip" + (cur.audio === id ? " on" : ""), role: "radio", "aria-checked": cur.audio === id ? "true" : "false", f: pre + "-a-" + id, onclick: () => {
        cur.audio = id;
        draw();
        focus(pre + "-a-" + id);
        onPick(cur);
      } }, (cur.audio === id ? "\u2713 " : "") + name))));
      box.appendChild(h("label", null, "Subt\xEDtulos"));
      box.appendChild(h("div", { class: "chips wrap", role: "radiogroup", "aria-label": "Subt\xEDtulos" }, SUBS.map(([id, name]) => h("button", { class: "chip" + (cur.subs === id ? " on" : ""), role: "radio", "aria-checked": cur.subs === id ? "true" : "false", f: pre + "-s-" + id, onclick: () => {
        cur.subs = id;
        draw();
        focus(pre + "-s-" + id);
        onPick(cur);
      } }, (cur.subs === id ? "\u2713 " : "") + name))));
      box.appendChild(h("p", { class: "muted small" }, SUBS_HINT + ' Si una pel\xEDcula no tiene el idioma elegido, se pone el que tenga. Durante la reproducci\xF3n se puede cambiar con \u25BC o el bot\xF3n "Idioma".'));
    };
    const focus = (fid) => setTimeout(() => {
      const e = box.querySelector('[data-fid="' + fid + '"]');
      if (e) e.focus();
    }, 0);
    draw();
    return box;
  }

  // src/playback.js
  var QUALITY = [
    ["auto", "Autom\xE1tica", "La mejor posible; si se para, baja sola"],
    ["max", "Original siempre", "Nunca baja, aunque se pare"],
    [2e7, "Alta (20 Mbps)", ""],
    [1e7, "Full HD (10 Mbps)", ""],
    [6e6, "HD (6 Mbps)", ""],
    [3e6, "Media (3 Mbps)", ""],
    [15e5, "Baja (1,5 Mbps)", "Para conexiones muy lentas"]
  ];
  var VOICE = [
    [0, "Normal", "El sonido tal cual"],
    [1, "Voz clara", "Di\xE1logos m\xE1s claros y menos diferencia entre explosiones y susurros"],
    [2, "Voz clara + volumen", "Lo mismo y adem\xE1s m\xE1s volumen"]
  ];
  function quality() {
    const q = load("mc.quality", "auto");
    return QUALITY.some((x) => x[0] === q) ? q : "auto";
  }
  function setQuality(q) {
    save("mc.quality", q);
    autoCap = 0;
  }
  var matchRate = () => load("mc.matchrate", true) !== false;
  var setMatchRate = (v) => save("mc.matchrate", !!v);
  var voice = () => {
    const v = +load("mc.voice", 0);
    return v === 1 || v === 2 ? v : 0;
  };
  var setVoice = (v) => save("mc.voice", v);
  var BOOST_MAX = 6;
  var boost = () => {
    const b = Math.round(+load("mc.boost", 3));
    return b >= 1 && b <= BOOST_MAX ? b : 3;
  };
  var setBoost = (b) => save("mc.boost", Math.max(1, Math.min(BOOST_MAX, Math.round(+b) || 3)));
  var boostDb = (b) => 3 + 2 * b;
  var autoCap = 0;
  var LADDER = [2e7, 1e7, 6e6, 3e6, 15e5];
  function maxBitrate() {
    const q = quality();
    if (q === "auto") return autoCap;
    if (q === "max") return 0;
    return q;
  }
  var isAuto = () => quality() === "auto";
  function stepDown(sourceBitrate) {
    const cur = autoCap || (sourceBitrate || 4e7);
    const next = LADDER.filter((b) => b < cur * 0.85)[0];
    if (!next) return false;
    autoCap = next;
    return true;
  }
  function qualityLabel(b) {
    const x = QUALITY.filter((q) => q[0] === b)[0];
    return x ? x[1] : b ? (b / 1e6).toLocaleString("es-ES", { maximumFractionDigits: 1 }) + " Mbps" : "Original";
  }
  function streamInfo(r) {
    const out = [];
    const v = r && r.video;
    if (v) {
      const w = v.Width || 0;
      const hgt = v.Height || 0;
      out.push(w >= 3200 || hgt >= 1800 ? "4K" : w >= 1800 || hgt >= 1e3 ? "Full HD" : w >= 1200 || hgt >= 700 ? "HD" : hgt ? hgt + "p" : "");
      const range = String(v.VideoRange || "") + " " + String(v.VideoRangeType || "") + " " + String(v.DisplayTitle || "");
      if (/dovi|dolby ?vision/i.test(range)) out.push("Dolby Vision");
      else if (/hdr10\+/i.test(range)) out.push("HDR10+");
      else if (/hdr|hlg|pq/i.test(range)) out.push("HDR");
      if (v.Codec) out.push(String(v.Codec).toUpperCase().replace("H264", "H.264").replace("HEVC", "HEVC (H.265)"));
    }
    const a = r && r.audio;
    if (a) {
      const t = [a.Codec, a.Profile, a.Title, a.DisplayTitle].filter(Boolean).join(" ");
      let s = /atmos/i.test(t) ? "Dolby Atmos" : /truehd/i.test(t) ? "Dolby TrueHD" : /dts/i.test(t) ? "DTS" : /eac3/i.test(t) ? "Dolby Digital Plus" : /ac3/i.test(t) ? "Dolby Digital" : a.Codec ? String(a.Codec).toUpperCase() : "";
      if (a.Channels) s += (s ? " " : "") + (a.Channels >= 8 ? "7.1" : a.Channels >= 6 ? "5.1" : a.Channels === 2 ? "est\xE9reo" : a.Channels + " canales");
      if (s) out.push(s);
    }
    if (r && r.transcoding) out.push("convertido por el servidor" + (r.cap ? " (m\xE1x. " + qualityLabel(r.cap) + ")" : ""));
    else if (r) out.push("archivo original");
    return out.filter(Boolean).join(" \xB7 ");
  }

  // src/screens/deviceBox.js
  function deviceBox() {
    const box = h("div", { class: "device-box" });
    function draw() {
      box.innerHTML = "";
      const txt2 = capsText();
      const a = androidCaps();
      box.appendChild(h(
        "p",
        { class: "muted" },
        "Admite: " + (txt2 || "lo b\xE1sico") + (a && a.model ? " (" + a.model + ")" : "") + ". ",
        "Mi Cine pide al servidor el archivo original siempre que este aparato puede con \xE9l; si no, convierte solo lo justo."
      ));
      const A2 = window.AndroidApp;
      if (A2 && A2.resetPlayer && !a) {
        box.appendChild(h("p", { class: "muted small" }, "En este aparato se usa el reproductor sencillo, porque el nuevo se cerr\xF3 una vez."));
        box.appendChild(h("div", { class: "btns" }, h("button", { class: "btn", f: "dev-retry", onclick: () => {
          A2.resetPlayer();
          toast("Listo: la pr\xF3xima pel\xEDcula se abrir\xE1 con el reproductor nuevo");
          setTimeout(() => location.reload(), 1200);
        } }, "Volver a probar el reproductor nuevo")));
      }
      const chips = (list, cur, fid, set2) => h("div", { class: "chips wrap" }, list.map(([v, l]) => h("button", {
        class: "chip" + (cur === v ? " on" : ""),
        f: fid + "-" + v,
        onclick: () => {
          set2(v);
          draw();
          const b = box.querySelector('[data-fid="' + fid + "-" + v + '"]');
          if (b) b.focus();
        }
      }, (cur === v ? "\u2713 " : "") + l)));
      box.appendChild(h("label", null, "Calidad"));
      box.appendChild(chips(QUALITY.map((q) => [q[0], q[1]]), quality(), "dq", (v) => {
        setQuality(v);
        toast("Calidad: " + QUALITY.filter((q) => q[0] === v)[0][1]);
      }));
      box.appendChild(h("label", null, "Sonido"));
      box.appendChild(chips(VOICE.map((v) => [v[0], v[1]]), voice(), "dv", (v) => {
        setVoice(v);
        toast("Sonido: " + VOICE[v][1]);
      }));
      box.appendChild(h("p", { class: "muted small" }, "Voz clara: di\xE1logos m\xE1s claros y menos diferencia entre explosiones y susurros. Si el sonido va directo a una barra de sonido (Dolby/DTS), usa el modo di\xE1logo de la barra. En el m\xF3vil y la tableta, los cascos recuerdan su propio ajuste de sonido, y al quit\xE1rtelos la pel\xEDcula se pone en pausa."));
      if (a && a.tv) {
        box.appendChild(h("label", null, "Frecuencia de la pantalla"));
        box.appendChild(chips([[true, "Igual que la pel\xEDcula"], [false, "No cambiarla"]], matchRate(), "dr", (v) => setMatchRate(v)));
        box.appendChild(h("p", { class: "muted small" }, "La tele se pone a 24 im\xE1genes por segundo con las pel\xEDculas: los movimientos de c\xE1mara van suaves, sin saltitos. Algunas teles se quedan un segundo en negro al cambiar."));
      }
    }
    draw();
    return box;
  }

  // src/screens/logScreen.js
  var p2 = (n) => (n < 10 ? "0" : "") + n;
  function when(t) {
    const d = new Date(t);
    const today = /* @__PURE__ */ new Date();
    const same = d.toDateString() === today.toDateString();
    return (same ? "hoy" : p2(d.getDate()) + "/" + p2(d.getMonth() + 1)) + " " + p2(d.getHours()) + ":" + p2(d.getMinutes());
  }
  function LogScreen() {
    let devs = null;
    let onlyErr = true;
    let box;
    const s = {
      theme: "adult",
      focusFirst: '[data-fid="log-copy"]',
      render() {
        box = h("div", { class: "log-list" }, spinner("Cargando\u2026"));
        const el = h(
          "div",
          { class: "screen vscroll" },
          h(
            "div",
            { class: "form" },
            h("h1", { class: "title" }, "Registro de fallos"),
            h("p", { class: "muted" }, "Lo que ha salido mal en cada aparato: v\xEDdeos que no se abren, errores del servidor\u2026 Pulsa \xABCopiar todo\xBB y p\xE9galo en el chat para que se pueda ver qu\xE9 pas\xF3. No incluye contrase\xF1as ni claves."),
            h(
              "div",
              { class: "btns" },
              h("button", { class: "btn primary", f: "log-copy", onclick: copyAll }, "Copiar todo"),
              h("button", { class: "btn", f: "log-only", onclick: () => {
                onlyErr = !onlyErr;
                draw();
              } }, h("span", { class: "log-only-t" }, "")),
              h("button", { class: "btn", f: "log-reload", onclick: () => replace(LogScreen()) }, "Actualizar"),
              h("button", { class: "btn", f: "log-clear", onclick: clearAll2 }, "Borrar registro")
            ),
            box
          )
        );
        setTimeout(load2, 0);
        return el;
      }
    };
    function load2() {
      return __async(this, null, function* () {
        if (linked()) {
          try {
            yield uploadNow();
          } catch (e) {
          }
          try {
            devs = yield readLogs();
          } catch (e) {
            devs = null;
            toast("No se pudieron traer los registros de los otros aparatos");
          }
        }
        draw();
      });
    }
    function all() {
      const mine = { name: "Este aparato", me: true, info: deviceInfo(), list: entries() };
      const others = (devs || []).filter((d) => !d.me);
      const meCloud = (devs || []).filter((d) => d.me)[0];
      if (meCloud) mine.name = meCloud.name + " (este aparato)";
      return [mine].concat(others);
    }
    function draw() {
      if (!document.body.contains(box)) return;
      const t = document.querySelector(".log-only-t");
      if (t) t.textContent = onlyErr ? "Ver tambi\xE9n lo normal" : "Ver solo fallos";
      box.innerHTML = "";
      all().forEach((d, di) => {
        const list = d.list.filter((e) => !onlyErr || e.l !== "info").slice().reverse();
        box.appendChild(h("h2", { class: "log-dev" }, icon("tv"), d.name));
        if (d.info) box.appendChild(h("p", { class: "muted small log-dinfo" }, d.info));
        if (!list.length) {
          box.appendChild(h("p", { class: "muted" }, d.list.length ? "Sin fallos." : "Nada apuntado."));
          return;
        }
        list.slice(0, 60).forEach((e, i) => box.appendChild(h(
          "div",
          { class: "log-row log-" + (e.l || "error"), f: "log-" + di + "-" + i, tabindex: "0" },
          h("span", { class: "log-t" }, when(e.t) + (e.n > 1 ? " \xD7" + e.n : "")),
          h("span", { class: "log-m" }, e.m, e.s ? h("em", null, " \xB7 " + e.s) : null, e.d ? h("small", null, e.d) : null)
        )));
      });
    }
    function copyAll() {
      const txt2 = all().map((d) => asText(d.list, d.name + (d.info ? " \xB7 " + d.info : ""))).join("\n\n");
      copyText(txt2).then((ok) => toast(ok ? "Copiado: p\xE9galo en el chat" : "No se pudo copiar"));
    }
    function clearAll2() {
      confirmBox("\xBFBorrar el registro de fallos de todos los aparatos?", "Borrar", () => __async(null, null, function* () {
        clear();
        if (linked()) yield clearLogs().catch(() => {
        });
        toast("Registro borrado");
        replace(LogScreen());
      }));
    }
    return s;
  }

  // src/screens/settings.js
  var errCount = () => entries().filter((e) => e.l === "error" && Date.now() - e.t < 7 * 864e5).length;
  function SettingsScreen(focusFid, profile, opts) {
    opts = opts || {};
    const limited = !!profile && !S.isAdmin(profile) && !opts.admin;
    const s = {
      theme: "adult",
      focusFirst: focusFid ? '[data-fid="' + focusFid + '"]' : null,
      rerender: true,
      render() {
        if (limited) return renderLimited();
        const cfg = S.cfg() || {};
        const tmdb2 = h("input", { f: "tmdb", type: "text", value: cfg.tmdbKey || "", placeholder: "Clave de API de TMDB (opcional)" });
        const tmdbMsg = h("div", { class: "form-msg" });
        const traktId = h("input", { f: "trakt-id", type: "text", value: cfg.traktId || "", placeholder: "Client ID de Trakt" });
        const traktSecret = h("input", { f: "trakt-secret", type: "text", value: cfg.traktSecret || "", placeholder: "Client Secret (solo si tu app lo tiene)" });
        return h(
          "div",
          { class: "screen vscroll" },
          h(
            "div",
            { class: "form" },
            h("h1", { class: "title" }, "Ajustes"),
            h("h2", null, "Actualizaciones"),
            updateBox(),
            enabled() ? h("h2", null, "Cuenta de familia") : null,
            familySection((fid) => replace(SettingsScreen(fid, profile, opts)), opts.admin ? null : profile),
            h("h2", null, profile ? "Tema de " + (S.profile(profile.id) || profile).name : "Tema"),
            themeBox(),
            profile ? h("h2", null, "Tema por defecto") : null,
            profile ? defaultThemeBox() : null,
            h("h2", null, "PIN del administrador"),
            h("p", { class: "muted" }, S.pin() ? "Hay un PIN activo. Es el de " + ((S.admin() || {}).name || "el superadministrador") + ", abre cualquier perfil y es el \xFAnico que deja administrar perfiles. Cada adulto puede tener adem\xE1s su propio PIN (Administrar perfiles \u2192 su perfil)." : "Sin PIN, los ni\xF1os podr\xEDan entrar a los perfiles de adultos. Te recomendamos crear uno."),
            h(
              "div",
              { class: "btns" },
              h("button", { class: "btn primary", f: "pin", onclick: changePin }, S.pin() ? "Cambiar PIN" : "Crear PIN"),
              S.pin() ? h("button", { class: "btn", f: "pin-off", onclick: () => confirmBox("\xBFQuitar el PIN de padres?", "Quitar", () => {
                S.setPin("");
                toast("PIN quitado");
                replace(SettingsScreen(curFid(), profile, opts));
              }) }, "Quitar PIN") : null
            ),
            profile && S.isAdmin(profile) ? ownPinBox() : null,
            profile ? h("h2", null, "Idioma de pel\xEDculas y series (" + (S.profile(profile.id) || profile).name + ")") : null,
            profile ? langBox(prefs(profile), (v) => {
              setPrefs(profile, v);
              toast("Idioma guardado");
            }) : null,
            profile ? h("p", { class: "muted small" }, "El de cada perfil se cambia en Administrar perfiles \u2192 el perfil.") : null,
            h("h2", null, "Este aparato: imagen y sonido"),
            deviceBox(),
            h("h2", null, "Casas"),
            groupsBox(),
            h("h2", null, "Filtro por edad: clave de TMDB (opcional)"),
            h(
              "p",
              { class: "muted" },
              "Con un servidor Emby no hace falta: Emby ya dice la edad recomendada de cada t\xEDtulo y la app la usa. ",
              "La clave de TMDB (themoviedb.org, gratis) solo sirve para los t\xEDtulos que no traigan edad, o con servidores que no la den. ",
              "Sin edad y sin clave, los ni\xF1os ver\xE1n lo que haya en las categor\xEDas que elegiste para ellos."
            ),
            tmdb2,
            tmdbMsg,
            h(
              "div",
              { class: "btns" },
              h("button", { class: "btn primary", f: "tmdb-save", onclick: () => __async(null, null, function* () {
                const v = tmdb2.value.trim();
                const c = S.cfg();
                if (!v) {
                  c.tmdbKey = "";
                  S.setCfg(c);
                  tmdbMsg.textContent = "Filtro por edad desactivado";
                  return;
                }
                tmdbMsg.textContent = "Comprobando\u2026";
                tmdbMsg.className = "form-msg";
                try {
                  yield testTmdb(v);
                  tmdbMsg.textContent = "Clave correcta. El filtro por edad est\xE1 activo.";
                  tmdbMsg.className = "form-msg ok";
                } catch (e) {
                  tmdbMsg.textContent = "La clave no funciona: " + e.message;
                  tmdbMsg.className = "form-msg err";
                }
              }) }, "Guardar clave"),
              h("button", { class: "btn", f: "meta-clear", onclick: () => {
                clearMeta();
                toast("Se volver\xE1n a revisar todos los t\xEDtulos");
              } }, "Volver a revisar t\xEDtulos")
            ),
            h("h2", null, "Trakt: guardar todo lo que se ve"),
            h(
              "p",
              { class: "muted" },
              "Lo que se vea en la app se apunta solo en Trakt (trakt.tv), y Trakt te recomienda pel\xEDculas y series seg\xFAn lo que ves. ",
              'Con "Cada perfil la suya", cada persona tiene su historial y sus recomendaciones. Los perfiles de grupo ("Juntos", "Ni\xF1os") guardan solos en la cuenta de cada miembro. ',
              "Para los ni\xF1os, lo mejor es una cuenta de Trakt aparte (gratis): con\xE9ctala en Marc y en Leo y as\xED sus dibujos no se mezclan con lo tuyo. ",
              "Primero, una sola vez: entra en developer.trakt.tv (con tu cuenta de Trakt y conectando GitHub), crea una app con cualquier nombre ",
              'y, si te pide "Redirect URI", escribe urn:ietf:wg:oauth:2.0:oob. Copia aqu\xED el Client ID. ',
              "Las apps nuevas no tienen Client Secret: deja ese campo vac\xEDo."
            ),
            traktId,
            traktSecret,
            h(
              "div",
              { class: "btns" },
              h("button", { class: "btn primary", f: "trakt-save", onclick: () => {
                const c = S.cfg();
                c.traktId = traktId.value.trim();
                c.traktSecret = traktSecret.value.trim();
                S.setCfg(c);
                toast(c.traktId ? "Datos de Trakt guardados" : "Trakt desactivado");
                replace(SettingsScreen(curFid(), profile, opts));
              } }, "Guardar datos de Trakt")
            ),
            traktReady() ? traktBox() : null,
            h("h2", null, "Registro de fallos"),
            h("p", { class: "muted" }, "Qu\xE9 ha fallado en cada aparato (tambi\xE9n en las teles), para poder solucionarlo."),
            h(
              "div",
              { class: "btns" },
              h("button", { class: "btn", f: "log", onclick: () => push2(LogScreen()) }, "Ver registro de fallos" + (errCount() ? " (" + errCount() + ")" : ""))
            ),
            h("h2", null, "Cuenta del servicio"),
            h("p", { class: "muted" }, "Servidor: " + (cfg.server || "") + " \xB7 Usuario: " + (cfg.user || "")),
            h(
              "div",
              { class: "btns" },
              h("button", { class: "btn", f: "account", onclick: () => push2(LoginScreen(() => restart())) }, "Cambiar datos de acceso")
            )
          )
        );
      }
    };
    const THEMES = [["micine", "MiCine", "El de la marca: azul noche y cian luminoso"], ["pastel", "Pastel", "Colores suaves y claros"], ["glass", "Cristal", "Oscuro y elegante, estilo Apple TV"]];
    function themeBox() {
      const me = profile && (S.profile(profile.id) || profile);
      const cur = me ? me.theme || "" : S.defaultTheme();
      const pick = (id) => {
        if (me) S.setProfileTheme(me.id, id);
        else S.setTheme(id);
        applyTheme();
        replace(SettingsScreen("theme-" + (id || "def"), profile, opts));
      };
      const card2 = (id, name, desc) => h(
        "button",
        { class: "theme-card t-" + (id || S.defaultTheme()) + (cur === id ? " on" : ""), f: "theme-" + (id || "def"), onclick: () => pick(id) },
        h("div", { class: "theme-preview" }, h("i"), h("i"), h("i")),
        h("div", { class: "theme-name" }, name, cur === id ? "  \u2713" : ""),
        h("div", { class: "muted small" }, desc)
      );
      return h(
        "div",
        null,
        h(
          "div",
          { class: "theme-pick" },
          THEMES.map(([id, name, desc]) => card2(id, name, desc)),
          me ? card2("", "Como la casa", "Usa el tema por defecto (" + themeName(S.defaultTheme()) + ")") : null
        ),
        me ? h("p", { class: "muted small" }, "Cada perfil elige el suyo. Solo cambia este perfil.") : null
      );
    }
    function defaultThemeBox() {
      return h(
        "div",
        null,
        h("p", { class: "muted small" }, "Se usa en la pantalla de perfiles y en los perfiles que no han elegido uno."),
        h("div", { class: "chips" }, THEMES.map(([id, name]) => h("button", { class: "chip" + (S.defaultTheme() === id ? " on" : ""), f: "deftheme-" + id, onclick: () => {
          S.setTheme(id);
          applyTheme();
          replace(SettingsScreen("deftheme-" + id, profile, opts));
        } }, name)))
      );
    }
    const themeName = (id) => (THEMES.filter((x) => x[0] === id)[0] || THEMES[0])[1];
    function renderLimited() {
      const me = S.profile(profile.id) || profile;
      const tr = traktReady() && mode() === "each";
      const acc = tr ? account(me) : null;
      return h(
        "div",
        { class: "screen vscroll" },
        h(
          "div",
          { class: "form" },
          h("h1", { class: "title" }, "Ajustes de " + me.name),
          h("p", { class: "muted" }, "Los ajustes avanzados (servidor, Trakt, perfiles, filtros) solo los puede cambiar " + ((S.admin() || {}).name || "el superadministrador") + "."),
          h("div", { class: "btns" }, h("button", { class: "btn", f: "adm-settings", onclick: () => guard(() => replace(SettingsScreen(null, profile, { admin: true }))) }, "Ajustes de administrador (pide su PIN)")),
          familyStatus(),
          linked() && !me.kids ? h("h2", null, "Aparatos") : null,
          linked() && !me.kids ? familySection((fid) => replace(SettingsScreen(fid, profile, opts)), me) : null,
          h("h2", null, "Actualizaciones"),
          updateBox(),
          h("h2", null, "Tu tema"),
          themeBox(),
          h("h2", null, "Tu PIN"),
          h("p", { class: "muted" }, me.pin ? "Tienes tu propio PIN para entrar." : S.pin() ? "Ahora entras con el PIN del administrador. Puedes poner uno tuyo." : "Ahora cualquiera puede entrar a tu perfil."),
          h(
            "div",
            { class: "btns" },
            h("button", { class: "btn primary", f: "my-pin", onclick: () => askPin("Tu PIN nuevo (4 n\xFAmeros)", (a) => {
              askPin("Repite el PIN", (b) => {
                if (a !== b) return toast("Los PIN no coinciden");
                S.setProfilePin(me, a);
                toast("PIN guardado");
                replace(SettingsScreen("my-pin", profile, opts));
              }, { check: false });
            }, { check: false }) }, me.pin ? "Cambiar mi PIN" : "Poner mi PIN"),
            me.pin ? h("button", { class: "btn", f: "my-pin-off", onclick: () => confirmBox("\xBFQuitar tu PIN?", "Quitar", () => {
              S.setProfilePin(me, "");
              toast("PIN quitado");
              replace(SettingsScreen("my-pin", profile, opts));
            }) }, "Quitar mi PIN") : null
          ),
          h("h2", null, "Idioma de pel\xEDculas y series"),
          langBox(prefs(me), (v) => {
            setPrefs(me, v);
            toast("Idioma guardado");
          }),
          h("h2", null, "Este aparato: imagen y sonido"),
          deviceBox(),
          h("h2", null, "A\xF1o de nacimiento"),
          h("p", { class: "muted" }, me.born ? "Naciste en " + me.born + ". Se usa para la fila de Nostalgia." : "Ponlo para ver la fila de Nostalgia con lo que ve\xEDas de peque\xF1o."),
          h("div", { class: "btns" }, h("button", { class: "btn", f: "my-born", onclick: () => askBirthYear(me, () => replace(SettingsScreen("my-born", profile, opts))) }, me.born ? "Cambiar (" + me.born + ")" : "Poner a\xF1o")),
          tr ? h("h2", null, "Tu cuenta de Trakt") : null,
          tr ? h(
            "div",
            { class: "trakt-row" },
            avatar(me),
            h("div", { class: "trakt-name" }, me.name, h("span", { class: "muted small" }, acc ? "  \xB7 conectada" + (acc.user ? " como " + acc.user : "") : "  \xB7 sin conectar")),
            acc ? h("button", { class: "btn", f: "tr-" + me.id, onclick: () => confirmBox("\xBFDesconectar tu Trakt?", "Desconectar", () => __async(null, null, function* () {
              yield unlink2(me);
              replace(SettingsScreen(curFid(), profile, opts));
            })) }, "Desconectar") : h("button", { class: "btn primary", f: "tr-" + me.id, onclick: () => linkTrakt(me) }, "Conectar mi Trakt")
          ) : null
        )
      );
    }
    function curFid() {
      const a = document.activeElement;
      return a && a.getAttribute && a.getAttribute("data-fid") || null;
    }
    function traktBox() {
      const shared = mode() === "shared";
      const acc = account(null);
      const modeBtns = h(
        "div",
        { class: "chips" },
        h("button", { class: "chip" + (shared ? " on" : ""), f: "tm-shared", onclick: () => switchMode("shared") }, "Una cuenta para todos"),
        h("button", { class: "chip" + (!shared ? " on" : ""), f: "tm-each", onclick: () => switchMode("each") }, "Cada perfil la suya")
      );
      let rows;
      if (shared) {
        rows = [
          h(
            "div",
            { class: "trakt-row" },
            h(
              "div",
              { class: "trakt-name" },
              "Cuenta compartida",
              h("span", { class: "muted small" }, acc ? "  \xB7 conectada" + (acc.user ? " como " + acc.user : "") : "  \xB7 sin conectar")
            ),
            acc ? h("button", { class: "btn", f: "tr-shared", onclick: () => confirmBox("\xBFDesconectar la cuenta de Trakt?", "Desconectar", () => __async(null, null, function* () {
              yield unlink2(null);
              replace(SettingsScreen(curFid(), profile, opts));
            })) }, "Desconectar") : h("button", { class: "btn primary", f: "tr-shared", onclick: () => linkTrakt(null) }, "Conectar")
          ),
          acc ? h("p", { class: "muted small trakt-hint" }, "Elige qu\xE9 perfiles guardan lo que ven en esta cuenta:") : null,
          acc ? S.profiles().map((p) => {
            const on = !p.traktOff;
            return h(
              "div",
              { class: "trakt-row" },
              avatar(p),
              h("div", { class: "trakt-name" }, p.name),
              h("button", { class: "chip" + (on ? " on" : ""), f: "tro-" + p.id, onclick: () => {
                setProfileOff(p, on);
                replace(SettingsScreen(curFid(), profile, opts));
              } }, on ? "Se guarda" : "No se guarda")
            );
          }) : null
        ];
      } else {
        const all = S.profiles();
        const withOwn = all.filter((x) => account(x));
        rows = all.map((p) => {
          const a = account(p);
          const others = withOwn.filter((x) => x.id !== p.id);
          const use = p.traktUse || [];
          return h(
            "div",
            { class: "trakt-block" },
            h(
              "div",
              { class: "trakt-row" },
              avatar(p),
              h(
                "div",
                { class: "trakt-name" },
                p.name,
                h("span", { class: "muted small" }, a ? "  \xB7 su cuenta: " + (a.user || "conectada") : "  \xB7 sin cuenta propia")
              ),
              a ? h("button", { class: "btn", f: "tr-" + p.id, onclick: () => confirmBox("\xBFDesconectar Trakt de " + p.name + "?", "Desconectar", () => __async(null, null, function* () {
                yield unlink2(p);
                replace(SettingsScreen(curFid(), profile, opts));
              })) }, "Desconectar") : h("button", { class: "btn primary", f: "tr-" + p.id, onclick: () => linkTrakt(p) }, "Conectar su cuenta")
            ),
            kidsInAdult(p).length ? h("p", { class: "err small" }, "Ojo: lo que ve " + p.name + " se guarda en la cuenta de " + kidsInAdult(p).map((x) => x.name).join(" y ") + ", as\xED que a " + (kidsInAdult(p).length > 1 ? "ellos" : kidsInAdult(p)[0].name) + " le saldr\xE1n recomendaciones infantiles. Mejor conecta aqu\xED una cuenta de Trakt para los ni\xF1os y quita esa marca.") : null,
            others.length ? h(
              "div",
              { class: "trakt-use" },
              h("span", { class: "muted small" }, a ? "Guardar tambi\xE9n en la cuenta de:" : "O guardar lo que ve en la cuenta de:"),
              others.map((o) => {
                const on = use.indexOf(o.id) >= 0;
                return h("button", { class: "chip small" + (on ? " on" : ""), f: "tru-" + p.id + "-" + o.id, onclick: () => {
                  toggleUse(p, o.id);
                  replace(SettingsScreen(curFid(), profile, opts));
                } }, on ? "\u2713 " + o.name : o.name);
              })
            ) : null
          );
        });
      }
      return h("div", { class: "trakt-list" }, h("label", null, "\xBFC\xF3mo quieres usar Trakt?"), modeBtns, h("div", { class: "trakt-rows" }, rows));
    }
    function switchMode(m) {
      if (mode() === m) return;
      setMode(m);
      toast(m === "shared" ? "Todos los perfiles usar\xE1n la misma cuenta" : "Cada perfil usar\xE1 su propia cuenta");
      replace(SettingsScreen(curFid(), profile, opts));
    }
    function linkTrakt(p) {
      return __async(this, null, function* () {
        const body = h("div", { class: "trakt-modal" }, spinner("Pidiendo c\xF3digo a Trakt\u2026"));
        const node = openModal([body, h("div", { class: "btns center" }, h("button", { class: "btn", f: "tr-cancel", onclick: () => closeModal() }, "Cancelar"))]);
        const open = () => document.body.contains(node);
        let d;
        try {
          d = yield deviceCode();
        } catch (e) {
          body.innerHTML = "";
          body.appendChild(h("p", { class: "err" }, "Trakt no respondi\xF3 (" + e.message + "). Revisa el Client ID."));
          return;
        }
        body.innerHTML = "";
        body.appendChild(h("h2", null, p ? "Conectar " + p.name + " con Trakt" : "Conectar la cuenta de Trakt de la familia"));
        const url = d.verification_url || "https://trakt.tv/activate";
        body.appendChild(h("p", null, "Con el m\xF3vil o el ordenador entra en"));
        body.appendChild(h("a", { class: "trakt-url", href: url, target: "_blank", rel: "noopener", onclick: (e) => {
          e.preventDefault();
          goTrakt();
        } }, url.replace(/^https?:\/\//, "")));
        body.appendChild(h("p", null, "inicia sesi\xF3n (en una ventana de inc\xF3gnito si conectas la cuenta de otra persona) y escribe este c\xF3digo:"));
        body.appendChild(h("div", { class: "trakt-code", title: "Toca para copiar", onclick: () => copyCode() }, d.user_code));
        const copyCode = () => copyText(d.user_code).then((ok) => toast(ok ? "C\xF3digo " + d.user_code + " copiado" : "No se pudo copiar: escr\xEDbelo a mano"));
        function goTrakt() {
          copyText(d.user_code).then((ok) => {
            if (openLink(url)) toast(ok ? "C\xF3digo copiado: p\xE9galo en Trakt y vuelve aqu\xED" : "Escribe el c\xF3digo " + d.user_code + " en Trakt y vuelve aqu\xED");
            else toast("Este aparato no tiene navegador: abre " + url.replace(/^https?:\/\//, "") + " en el m\xF3vil");
          });
        }
        const touch = document.documentElement.classList.contains("touch");
        const openBtn = h("button", { class: "btn" + (touch ? " primary" : ""), f: "tr-open", onclick: goTrakt }, icon("link"), "Copiar c\xF3digo y abrir Trakt");
        const copyBtn = h("button", { class: "btn" + (touch ? "" : " primary"), f: "tr-copy", onclick: copyCode }, icon("copy"), "Copiar c\xF3digo");
        body.appendChild(h("div", { class: "btns center" }, touch ? [openBtn, copyBtn] : [copyBtn, openBtn]));
        const status = h("p", { class: "muted small" }, "Esperando\u2026");
        body.appendChild(status);
        const until = Date.now() + (d.expires_in || 600) * 1e3;
        const every = Math.max(5, d.interval || 5) * 1e3;
        while (open() && Date.now() < until) {
          yield new Promise((r) => setTimeout(r, every));
          if (!open()) return;
          try {
            const tok = yield pollToken(d.device_code);
            if (tok) {
              yield finishLink(p, tok);
              closeModal();
              const fid = p ? "tr-" + p.id : "tr-shared";
              toast(p ? p.name + " ya est\xE1 conectado a Trakt" : "Cuenta de Trakt conectada");
              replace(SettingsScreen(fid, profile, opts));
              return;
            }
          } catch (e) {
            status.textContent = e.message;
            status.className = "err";
            return;
          }
        }
        if (open()) {
          status.textContent = "El c\xF3digo caduc\xF3. Cierra y vuelve a intentarlo.";
          status.className = "err";
        }
      });
    }
    function ownPinBox() {
      const me = S.profile(profile.id) || profile;
      return h(
        "div",
        null,
        h("h2", null, "PIN de tu perfil (" + me.name + ")"),
        h("p", { class: "muted" }, me.pin ? "Tu perfil tiene su propio PIN para entrar. El PIN del administrador sigue sirviendo para todo." : "Ahora entras a tu perfil con el PIN del administrador. Puedes poner uno distinto solo para entrar a tu perfil."),
        h(
          "div",
          { class: "btns" },
          h("button", { class: "btn", f: "own-pin", onclick: () => askPin("PIN nuevo para tu perfil", (a) => {
            askPin("Repite el PIN", (b) => {
              if (a !== b) return toast("Los PIN no coinciden");
              S.setProfilePin(me, a);
              toast("PIN de tu perfil guardado");
              replace(SettingsScreen("own-pin", profile, opts));
            }, { check: false });
          }, { check: false }) }, me.pin ? "Cambiar PIN de mi perfil" : "Poner PIN propio a mi perfil"),
          me.pin ? h("button", { class: "btn", f: "own-pin-off", onclick: () => {
            S.setProfilePin(me, "");
            toast("Tu perfil vuelve a usar el PIN del administrador");
            replace(SettingsScreen("own-pin", profile, opts));
          } }, "Quitar PIN propio") : null
        )
      );
    }
    function groupsBox() {
      const gs2 = S.groups();
      const dev = S.devGroup();
      const again = (fid) => replace(SettingsScreen(fid, profile, opts));
      const box = h(
        "div",
        { class: "groups-box" },
        h(
          "p",
          { class: "muted" },
          "Crea casas (por ejemplo \xABCasa\xBB y \xABAbuelos\xBB) y elige sus perfiles con el bot\xF3n \xABPerfiles\xBB (o en cada perfil, desde Administrar perfiles). ",
          "Cada tele muestra solo los perfiles de su casa. Un perfil sin casa sale en todas. Los m\xF3viles personales muestran el perfil de su due\xF1o y sus perfiles de grupo."
        )
      );
      gs2.forEach((g) => {
        const n = S.profiles().filter((p) => p.groups && p.groups.indexOf(g.id) >= 0).length;
        box.appendChild(h(
          "div",
          { class: "trakt-row" },
          h("div", { class: "trakt-name" }, g.name, h("span", { class: "muted small" }, "  \xB7 " + (n === 1 ? "1 perfil" : n + " perfiles"))),
          h("button", { class: "btn small", f: "gr-pf-" + g.id, onclick: () => casaProfiles(g, () => again("gr-pf-" + g.id)) }, "Perfiles"),
          h("button", { class: "btn small", f: "gr-ren-" + g.id, onclick: () => askText("Nombre de la casa", g.name, "Guardar", (v) => {
            S.setGroups(S.groups().map((x) => x.id === g.id ? Object.assign({}, x, { name: v }) : x));
            again("gr-ren-" + g.id);
          }, null, { placeholder: "Nombre de la casa" }) }, "Renombrar"),
          h("button", { class: "btn small", f: "gr-del-" + g.id, onclick: () => confirmBox("\xBFBorrar la casa \xAB" + g.name + "\xBB? Los perfiles no se borran.", "Borrar", () => {
            S.setGroups(S.groups().filter((x) => x.id !== g.id));
            S.setProfiles(S.profiles().map((p) => p.groups ? Object.assign({}, p, { groups: p.groups.filter((x) => x !== g.id) }) : p));
            again("gr-add");
          }) }, "Borrar")
        ));
      });
      box.appendChild(h("div", { class: "btns" }, h("button", { class: "btn primary", f: "gr-add", onclick: () => askText("Nueva casa", "", "Crear", (v) => {
        S.setGroups(S.groups().concat([{ id: "g" + uid(), name: v }]));
        const ng = S.groups().filter((x) => x.name === v).pop();
        toast("Casa \xAB" + v + "\xBB creada. Elige qu\xE9 perfiles salen en ella.");
        if (ng) casaProfiles(ng, () => again("gr-pf-" + ng.id));
        else again("gr-add");
      }, null, { placeholder: "Por ejemplo: Abuelos" }) }, "Crear casa")));
      if (gs2.length) {
        box.appendChild(h("label", null, "Este aparato muestra"));
        box.appendChild(h(
          "div",
          { class: "chips wrap" },
          [{ id: null, name: "Todas las casas" }].concat(gs2).map((g) => h("button", { class: "chip" + (dev === g.id ? " on" : ""), f: "gr-dev-" + (g.id || "all"), onclick: () => {
            S.setDevGroup(g.id);
            toast(g.id ? "Este aparato mostrar\xE1 la casa \xAB" + g.name + "\xBB" : "Este aparato mostrar\xE1 todos los perfiles");
            again("gr-dev-" + (g.id || "all"));
          } }, g.name))
        ));
      }
      return box;
    }
    function casaProfiles(g, done2) {
      const all = S.profiles();
      const on = {};
      all.forEach((p) => {
        on[p.id] = !!(p.groups && p.groups.indexOf(g.id) >= 0);
      });
      const chip = (p) => h("button", { class: "chip casa-pf" + (on[p.id] ? " on" : ""), f: "cp-" + p.id, "aria-pressed": on[p.id] ? "true" : "false", onclick: (e) => {
        on[p.id] = !on[p.id];
        e.currentTarget.classList.toggle("on", on[p.id]);
        e.currentTarget.setAttribute("aria-pressed", on[p.id] ? "true" : "false");
        e.currentTarget.querySelector(".cp-name").textContent = (on[p.id] ? "\u2713 " : "") + p.name;
      } }, avatar(p), h("span", { class: "cp-name" }, (on[p.id] ? "\u2713 " : "") + p.name));
      openModal([
        h("h2", { class: "modal-title" }, "Perfiles de \xAB" + g.name + "\xBB"),
        h("p", { class: "muted small" }, "Marca los perfiles que salen en las teles de esta casa. Un perfil sin ninguna casa marcada sale en todas."),
        h("div", { class: "chips wrap" }, all.map(chip)),
        h(
          "div",
          { class: "btns" },
          h("button", { class: "btn", f: "cp-cancel", onclick: () => closeModal() }, "Cancelar"),
          h("button", { class: "btn primary", f: "cp-save", onclick: () => {
            S.setProfiles(S.profiles().map((p) => {
              const gs2 = (p.groups || []).filter((x) => x !== g.id);
              if (on[p.id]) gs2.push(g.id);
              return Object.assign({}, p, { groups: gs2 });
            }));
            closeModal();
            const n = all.filter((p) => on[p.id]).length;
            toast("\xAB" + g.name + "\xBB: " + (n === 1 ? "1 perfil" : n + " perfiles"));
            done2();
          } }, "Guardar")
        )
      ], { focus: '[data-f="cp-save"]' });
    }
    function changePin() {
      askPin("Escribe el nuevo PIN (4 n\xFAmeros)", (first2) => {
        askPin("Repite el nuevo PIN", (second) => {
          if (first2 !== second) return toast("Los PIN no coinciden");
          S.setPin(first2);
          toast("PIN guardado");
          replace(SettingsScreen(curFid(), profile, opts));
        }, { check: false });
      }, { check: false });
    }
    return s;
  }

  // src/layout.js
  var SECTIONS = {
    cont: "Seguir viendo",
    again: "Vistos recientemente",
    new: "Estrenos",
    rec: "Recomendado para ti",
    xmas: "Pel\xEDculas de Navidad",
    mine: "Favoritos y mis listas",
    taste: "Seg\xFAn tus gustos",
    nostalgia: "Nostalgia de tu infancia",
    top: "Las mejor valoradas",
    classics: "Cl\xE1sicos imprescindibles",
    gems: "Joyas por descubrir",
    cats: "Categor\xEDas del servicio",
    hero: "Portada destacada"
  };
  var DEFAULT = [
    { id: "cont", on: true },
    { id: "again", on: true },
    { id: "rec", on: true },
    { id: "xmas", on: true },
    { id: "mine", on: true },
    { id: "new", on: true },
    { id: "taste", on: true },
    { id: "nostalgia", on: true },
    { id: "top", on: true },
    { id: "classics", on: true },
    { id: "gems", on: true },
    { id: "cats", on: true },
    { id: "hero", on: false }
  ];
  var LAYOUT_V = 6;
  function getLayout(p) {
    const fresh = S.profile(p.id) || p;
    const saved = (fresh.home || []).filter((s) => SECTIONS[s.id]);
    const out = saved.map((s) => ({ id: s.id, on: !!s.on }));
    const v = fresh.homeV || 1;
    const moveTo = (id, pos) => {
      const i = out.findIndex((s) => s.id === id);
      const sec = i >= 0 ? out.splice(i, 1)[0] : { id };
      sec.on = true;
      out.splice(Math.min(pos, out.length), 0, sec);
    };
    if (saved.length && v < 2) moveTo("rec", 1);
    if (saved.length && v < 3) {
      const r = out.findIndex((s) => s.id === "rec");
      moveTo("xmas", r + 1);
      moveTo("mine", r + 2);
    }
    if (saved.length && v < 4) {
      ["taste", "top", "classics", "gems"].forEach((id) => {
        if (out.some((s) => s.id === id)) return;
        const c = out.findIndex((s) => s.id === "cats");
        out.splice(c >= 0 ? c : out.length, 0, { id, on: true });
      });
    }
    if (saved.length && v < 5 && !out.some((s) => s.id === "nostalgia")) {
      const t = out.findIndex((s) => s.id === "taste");
      const c = out.findIndex((s) => s.id === "cats");
      out.splice(t >= 0 ? t + 1 : c >= 0 ? c : out.length, 0, { id: "nostalgia", on: true });
    }
    if (saved.length && v < 6 && !out.some((s) => s.id === "again")) {
      const c = out.findIndex((s) => s.id === "cont");
      out.splice(c >= 0 ? c + 1 : 0, 0, { id: "again", on: true });
    }
    DEFAULT.forEach((d) => {
      if (!out.some((s) => s.id === d.id)) out.push({ id: d.id, on: d.on });
    });
    return out;
  }
  function saveLayout(p, layout) {
    const fresh = S.profile(p.id) || p;
    fresh.home = layout.map((s) => ({ id: s.id, on: !!s.on }));
    fresh.homeTs = Date.now();
    fresh.homeV = LAYOUT_V;
    S.saveProfile(fresh);
    p.home = fresh.home;
    p.homeTs = fresh.homeTs;
  }
  var layoutStamp = (p) => (S.profile(p.id) || p).homeTs || 0;

  // src/screens/homeLayout.js
  function HomeLayoutScreen(profile, src) {
    let layout = getLayout(profile);
    const skip = (id) => profile.kids && id === "nostalgia";
    let list;
    let catsBox;
    const s = {
      theme: profile.kids ? "kids" : "adult",
      focusFirst: ".layout-row [data-f]:not([disabled])",
      render() {
        list = h("div", { class: "layout-list" });
        draw();
        setTimeout(drawCats, 0);
        return h(
          "div",
          { class: "screen vscroll" },
          h(
            "div",
            { class: "form" },
            h("h1", { class: "title" }, "Ordenar inicio" + (profile.kids ? " de " + profile.name : "")),
            h("p", { class: "muted" }, "Con \u25B2 y \u25BC cambias el orden de las filas. Con el bot\xF3n de la derecha las muestras u ocultas. Los cambios se guardan solos."),
            list,
            h("h2", null, "Categor\xEDas en el inicio"),
            h("p", { class: "muted" }, "Marca las categor\xEDas que quieres ver en el inicio y desmarca las que no."),
            catsBox = h("div", null, spinner()),
            h("div", { class: "btns" }, h("button", { class: "btn primary", f: "lay-done", onclick: () => back() }, "Listo"))
          )
        );
      }
    };
    function draw(focusFid) {
      list.innerHTML = "";
      layout.forEach((sec, i) => {
        if (skip(sec.id)) return;
        let note2 = null;
        if (sec.id === "rec") note2 = traktReady() && linked2(profile) ? "Trakt y lo que se ha visto en este perfil" : "Seg\xFAn lo que se ha visto en este perfil (mejor con Trakt)";
        if (sec.id === "xmas") note2 = "Solo aparece del 15 de noviembre al 7 de enero";
        if (sec.id === "mine") note2 = "Una fila por cada lista que tenga t\xEDtulos";
        if (sec.id === "taste") note2 = "\xABPorque viste\u2026\xBB y lo mejor de tus g\xE9neros favoritos";
        if (sec.id === "nostalgia") note2 = "Lo que ve\xEDais de peque\xF1os, seg\xFAn el a\xF1o de nacimiento del perfil";
        if (sec.id === "classics") note2 = "De hace 25 a\xF1os o m\xE1s, con buena nota";
        if (sec.id === "gems") note2 = "Muy bien valoradas que llevan tiempo en el servidor y no hab\xE9is visto";
        if (sec.id === "cats") note2 = "Una fila por cada categor\xEDa. Elige cu\xE1les m\xE1s abajo";
        list.appendChild(h(
          "div",
          { class: "layout-row" + (sec.on ? "" : " off") },
          h("div", { class: "layout-pos" }, String(layout.slice(0, i + 1).filter((x) => !skip(x.id)).length)),
          h("div", { class: "layout-name" }, SECTIONS[sec.id], note2 ? h("div", { class: "muted small" }, note2) : null),
          h("button", { class: "chip icon-btn", f: "lay-up-" + i, disabled: !layout.slice(0, i).some((x) => !skip(x.id)), onclick: () => move2(i, -1) }, "\u25B2"),
          h("button", { class: "chip icon-btn", f: "lay-down-" + i, disabled: !layout.slice(i + 1).some((x) => !skip(x.id)), onclick: () => move2(i, 1) }, "\u25BC"),
          h(
            "button",
            { class: "chip" + (sec.on ? " on" : ""), f: "lay-on-" + i, onclick: () => toggle2(i) },
            icon(sec.on ? "eye" : "eyeOff"),
            sec.on ? "Visible" : "Oculta"
          )
        ));
      });
      if (focusFid) {
        const t = list.querySelector('[data-fid="' + focusFid + '"]:not([disabled])') || list.querySelector("[data-f]:not([disabled])");
        if (t) focusEl(t);
      }
    }
    function move2(i, d) {
      let j = i + d;
      while (j >= 0 && j < layout.length && skip(layout[j].id)) j += d;
      if (j < 0 || j >= layout.length) return;
      const tmp = layout[i];
      layout[i] = layout[j];
      layout[j] = tmp;
      saveLayout(profile, layout);
      draw("lay-" + (d < 0 ? "up-" : "down-") + j);
    }
    function drawCats() {
      return __async(this, null, function* () {
        let vc, sc;
        try {
          if (src) [vc, sc] = yield Promise.all([src.categories("movie"), src.categories("series")]);
          else {
            const [a, b] = yield Promise.all([categories("movie"), categories("series")]);
            const m = (c) => ({ id: String(c.category_id), name: c.category_name });
            vc = a.map(m);
            sc = b.map(m);
            const pc = (S.profile(profile.id) || profile).cats;
            if (profile.kids && pc) {
              vc = vc.filter((c) => (pc.vod || []).map(String).indexOf(c.id) >= 0);
              sc = sc.filter((c) => (pc.series || []).map(String).indexOf(c.id) >= 0);
            }
          }
        } catch (e) {
          catsBox.innerHTML = "";
          catsBox.appendChild(h("p", { class: "err" }, "No se pudieron cargar las categor\xEDas: " + e.message));
          return;
        }
        catsBox.innerHTML = "";
        const hidden = (S.profile(profile.id) || profile).hideCats || {};
        const group = (kind, cats, label2) => {
          if (!cats.length) return;
          catsBox.appendChild(h("label", null, label2));
          catsBox.appendChild(h("div", { class: "chips wrap" }, cats.map((c) => {
            const k = kind + ":" + c.id;
            const b = h("button", { class: "chip" + (hidden[k] ? "" : " on"), f: "hc-" + k, onclick: () => {
              const f = S.profile(profile.id) || profile;
              f.hideCats = f.hideCats || {};
              if (f.hideCats[k]) delete f.hideCats[k];
              else f.hideCats[k] = 1;
              S.saveProfile(f);
              profile.hideCats = f.hideCats;
              saveLayout(profile, layout);
              const off = !!f.hideCats[k];
              hidden[k] = off;
              b.classList.toggle("on", !off);
              b.textContent = (off ? "" : "\u2713 ") + c.name;
              toast(off ? "\xAB" + c.name + "\xBB ya no sale en el inicio" : "\xAB" + c.name + "\xBB sale en el inicio");
            } }, (hidden[k] ? "" : "\u2713 ") + c.name);
            return b;
          })));
        };
        group("movie", vc, "Pel\xEDculas");
        group("series", sc, "Series");
        if (!vc.length && !sc.length) catsBox.appendChild(h("p", { class: "muted" }, "No hay categor\xEDas."));
      });
    }
    function toggle2(i) {
      layout[i].on = !layout[i].on;
      saveLayout(profile, layout);
      draw("lay-on-" + i);
    }
    return s;
  }

  // src/screens/profileEdit.js
  var KEEP = ["home", "homeTs", "homeV", "hideCats", "trakt", "traktUse", "traktOff", "allow", "block", "allowSnap", "noNostalgia"];
  function ProfileEditScreen(orig) {
    const p = orig ? JSON.parse(JSON.stringify(orig)) : { id: uid(), name: "", color: COLORS[S.profiles().length % COLORS.length], kids: false, age: 5, cats: null };
    return {
      theme: "adult",
      focusFirst: "#f-name",
      render() {
        const preview = h("div", { class: "edit-avatar" }, avatar(p, true));
        const redrawAvatar = () => {
          preview.innerHTML = "";
          preview.appendChild(avatar(p, true));
        };
        const name = h("input", { id: "f-name", f: true, type: "text", value: p.name, placeholder: "Nombre", maxlength: 14 });
        name.addEventListener("input", () => {
          p.name = name.value;
          redrawAvatar();
        });
        const colors = h(
          "div",
          { class: "chips" },
          COLORS.map((c, ci) => h("button", { class: "swatch" + (c === p.color ? " on" : ""), style: { background: c }, "data-c": String(ci), f: true, onclick: (e) => {
            p.color = c;
            Array.prototype.forEach.call(colors.children, (b) => b.classList.remove("on"));
            e.currentTarget.classList.add("on");
            redrawAvatar();
          } }))
        );
        const themeBtns = h(
          "div",
          { class: "chips" },
          [["", "Como la casa"], ["micine", "MiCine"], ["pastel", "Pastel"], ["glass", "Cristal"]].map(([id, label2]) => h("button", { class: "chip" + ((p.theme || "") === id ? " on" : ""), f: "pt-" + (id || "def"), onclick: (e) => {
            if (id) p.theme = id;
            else delete p.theme;
            Array.prototype.forEach.call(themeBtns.children, (b) => b.classList.remove("on"));
            e.currentTarget.classList.add("on");
          } }, label2))
        );
        const kidsBox = h("div", { class: "kids-box" });
        const typeBtns = h(
          "div",
          { class: "chips" },
          h("button", { class: "chip" + (!p.kids ? " on" : ""), f: "t-adult", onclick: () => setKids(false) }, "Adulto"),
          h("button", { class: "chip" + (p.kids ? " on" : ""), f: "t-kids", onclick: () => setKids(true) }, "Ni\xF1o o ni\xF1a")
        );
        function setKids(v) {
          if (v && p.admin) return toast("El superadministrador no puede ser un perfil infantil");
          p.kids = v;
          typeBtns.children[0].classList.toggle("on", !v);
          typeBtns.children[1].classList.toggle("on", v);
          redrawAvatar();
          drawKids();
          drawPin();
          drawMembers();
        }
        function drawKids() {
          kidsBox.innerHTML = "";
          if (!p.kids) return;
          const ages = h(
            "div",
            { class: "chips" },
            [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(
              (a) => h("button", { class: "chip small" + (a === p.age ? " on" : ""), f: "age" + a, onclick: (e) => {
                p.age = a;
                Array.prototype.forEach.call(ages.children, (b) => b.classList.remove("on"));
                e.currentTarget.classList.add("on");
                redrawAvatar();
              } }, String(a))
            )
          );
          const catsBox = h("div", null, spinner("Cargando categor\xEDas\u2026"));
          kidsBox.appendChild(h("label", null, "Edad"));
          kidsBox.appendChild(ages);
          kidsBox.appendChild(h("p", { class: "muted small" }, "Solo ver\xE1 t\xEDtulos clasificados para su edad. Con 7 a\xF1os o menos, adem\xE1s, solo dibujos animados y cine familiar."));
          kidsBox.appendChild(catsBox);
          Promise.all([vodCategories(), seriesCategories()]).then(([vc, sc]) => {
            if (!p.cats) p.cats = { vod: suggestKidCats(vc), series: suggestKidCats(sc) };
            catsBox.innerHTML = "";
            catsBox.appendChild(catPicker("Categor\xEDas de pel\xEDculas permitidas", vc, p.cats.vod, "cv"));
            catsBox.appendChild(catPicker("Categor\xEDas de series permitidas", sc, p.cats.series, "cs"));
          }, (e) => {
            catsBox.innerHTML = "";
            catsBox.appendChild(h("p", { class: "err" }, "No se pudieron cargar las categor\xEDas: " + e.message));
          });
        }
        function catPicker(label2, cats, selected, pre) {
          const sorted = cats.slice().sort((a, b) => (selected.indexOf(String(b.category_id)) >= 0) - (selected.indexOf(String(a.category_id)) >= 0));
          return h(
            "div",
            null,
            h("label", null, label2, h("span", { class: "muted small" }, "  (marcadas en color)")),
            h(
              "div",
              { class: "chips wrap" },
              sorted.map((c) => {
                const id = String(c.category_id);
                return h("button", { class: "chip small" + (selected.indexOf(id) >= 0 ? " on" : ""), f: pre + id, onclick: (e) => {
                  const i = selected.indexOf(id);
                  if (i >= 0) selected.splice(i, 1);
                  else selected.push(id);
                  e.currentTarget.classList.toggle("on", i < 0);
                } }, c.category_name);
              })
            )
          );
        }
        function saveIt() {
          p.name = name.value.trim();
          if (!p.name) return toast("Escribe un nombre");
          if (p.kids && !p.cats) p.cats = { vod: [], series: [] };
          if (p.members && !p.members.length) delete p.members;
          const fresh = orig && S.profile(p.id);
          if (fresh) KEEP.forEach((k) => {
            if (k in fresh) p[k] = fresh[k];
            else delete p[k];
          });
          S.saveProfile(p);
          back();
        }
        function del() {
          confirmBox("\xBFEliminar el perfil de " + p.name + "?", "Eliminar", () => {
            S.deleteProfile(p.id);
            back();
          });
        }
        const pinBox = h("div", { class: "pin-box" });
        function drawPin() {
          pinBox.innerHTML = "";
          if (p.kids) return;
          pinBox.appendChild(h("label", null, "A\xF1o de nacimiento (para la fila de Nostalgia)"));
          pinBox.appendChild(h("div", { class: "btns" }, h("button", { class: "btn", f: "pborn", onclick: () => {
            if (!orig) return toast("Guarda primero el perfil");
            askBirthYear(p, (y) => {
              if (y) p.born = y;
              else delete p.born;
              drawPin();
            });
          } }, p.born ? "Naci\xF3 en " + p.born + " (cambiar)" : "Poner a\xF1o de nacimiento")));
          pinBox.appendChild(h("label", null, "PIN para entrar"));
          pinBox.appendChild(h("p", { class: "muted small" }, (p.pin ? "Tiene su propio PIN. El del administrador tambi\xE9n sirve." : S.pin() ? "Sin PIN propio: se entra con el PIN del administrador." : "Sin PIN: cualquiera puede entrar.") + (p.admin ? " Es el superadministrador: su PIN de perfil puede ser distinto del PIN del administrador (el que abre todo y deja administrar)." : "")));
          pinBox.appendChild(h(
            "div",
            { class: "btns" },
            h("button", { class: "btn", f: "ppin", onclick: () => askPin("PIN nuevo para " + (p.name || "este perfil"), (a) => {
              askPin("Repite el PIN", (b) => {
                if (a !== b) return toast("Los PIN no coinciden");
                p.pin = a;
                toast("PIN guardado (pulsa Guardar)");
                drawPin();
              }, { check: false });
            }, { check: false }) }, p.pin ? "Cambiar su PIN" : "Ponerle PIN propio"),
            p.pin ? h("button", { class: "btn", f: "ppin-off", onclick: () => {
              delete p.pin;
              toast("PIN quitado (pulsa Guardar)");
              drawPin();
            } }, "Quitar su PIN") : null,
            orig && !p.admin ? h("button", { class: "btn", f: "padmin", onclick: () => confirmBox("\xBFHacer a " + p.name + " superadministrador? Ser\xE1 el \xFAnico con acceso a todos los ajustes.", "S\xED", () => {
              S.makeAdmin(p.id);
              p.admin = true;
              toast(p.name + " es ahora el superadministrador");
              drawPin();
            }) }, "Hacer superadministrador") : null
          ));
        }
        const memBox = h("div");
        function drawMembers() {
          memBox.innerHTML = "";
          const cands = S.profiles().filter((x) => x.id !== p.id && !(x.members && x.members.length) && (!p.kids || x.kids));
          if (!cands.length) return;
          p.members = (p.members || []).filter((id) => cands.some((x) => x.id === id));
          memBox.appendChild(h("label", null, "Perfil de grupo: qui\xE9n lo forma", h("span", { class: "muted small" }, "  (d\xE9jalo vac\xEDo si es de una sola persona)")));
          memBox.appendChild(h("div", { class: "chips wrap" }, cands.map((x) => h("button", { class: "chip" + (p.members.indexOf(x.id) >= 0 ? " on" : ""), f: "pm-" + x.id, onclick: () => {
            const i = p.members.indexOf(x.id);
            if (i >= 0) p.members.splice(i, 1);
            else p.members.push(x.id);
            drawMembers();
            focusEl(memBox.querySelector('[data-fid="pm-' + x.id + '"]'));
          } }, x.name))));
          const kidsM = p.members.map((id) => S.profile(id)).filter((x) => x && x.kids);
          if (p.members.length) {
            memBox.appendChild(h(
              "p",
              { class: "muted small" },
              "Lo que se vea aqu\xED se marca como visto tambi\xE9n en cada uno (y en su Trakt). Un t\xEDtulo sale como visto cuando lo hab\xE9is visto todos; si solo lo vio alguno, sale su inicial. ",
              'Las recomendaciones mezclan los gustos de todos y no incluyen lo que ya haya visto alguno. Lo que dej\xE9is a medias aparece tambi\xE9n en el "Seguir viendo" de cada uno.' + (p.kids && kidsM.length ? " El grupo ve todo lo que puede ver el mayor: " + Math.max.apply(null, kidsM.map((x) => +x.age || 18)) + " a\xF1os, con las categor\xEDas permitidas de todos (se ajusta solo al guardar)." : "")
            ));
          }
        }
        const famBox = h("div");
        function drawFam() {
          famBox.innerHTML = "";
          const gs2 = S.groups();
          if (!gs2.length) return;
          p.groups = (p.groups || []).filter((id) => gs2.some((g) => g.id === id));
          famBox.appendChild(h("label", null, "Casas", h("span", { class: "muted small" }, "  (sin marcar ninguna, sale en todas)")));
          famBox.appendChild(h("div", { class: "chips wrap" }, gs2.map((g) => h("button", { class: "chip" + (p.groups.indexOf(g.id) >= 0 ? " on" : ""), f: "pg-" + g.id, onclick: (e) => {
            const i = p.groups.indexOf(g.id);
            if (i >= 0) p.groups.splice(i, 1);
            else p.groups.push(g.id);
            e.currentTarget.classList.toggle("on", i < 0);
          } }, g.name))));
        }
        drawKids();
        drawPin();
        drawMembers();
        drawFam();
        return h(
          "div",
          { class: "screen vscroll" },
          h(
            "div",
            { class: "form" },
            h("h1", { class: "title" }, orig ? "Editar perfil" : "Nuevo perfil"),
            preview,
            h("label", null, "Nombre"),
            name,
            h("label", null, "Color"),
            colors,
            h("label", null, "Tipo de perfil"),
            typeBtns,
            h("label", null, "Tema"),
            themeBtns,
            kidsBox,
            memBox,
            famBox,
            h("label", null, "Idioma de pel\xEDculas y series"),
            langBox(prefs(p), (v) => {
              p.lang = { audio: v.audio, subs: v.subs };
            }, "plang"),
            pinBox,
            h(
              "div",
              { class: "btns" },
              h("button", { class: "btn primary", f: "save", onclick: saveIt }, "Guardar"),
              h("button", { class: "btn", f: "cancel", onclick: () => back() }, "Cancelar"),
              orig ? h("button", { class: "btn", f: "layout", onclick: () => push2(HomeLayoutScreen(orig)) }, "Ordenar su inicio") : null,
              orig ? h("button", { class: "btn danger", f: "del", onclick: del }, "Eliminar perfil") : null
            )
          )
        );
      }
    };
  }

  // src/screens/profiles.js
  function ProfilesScreen(opts) {
    let editing = false;
    const s = {
      theme: "adult",
      rerender: true,
      isProfiles: true,
      canBack: !!(opts && opts.canBack),
      // Al volver aquí, si hay una versión nueva descargada, se estrena
      onShow() {
        applyIfReady();
      },
      render() {
        const g = S.devGroup();
        const own = S.devOwner() ? S.profile(S.devOwner()) : null;
        const fam2 = own ? "Aparato de " + own.name : g ? "Casa: " + (S.groups().filter((x) => x.id === g)[0] || {}).name : null;
        const list = editing ? S.profiles() : S.visibleProfiles();
        const grid = h(
          "div",
          { class: "profiles-grid" },
          list.map(
            (p) => h(
              "div",
              { class: "profile" + (editing ? " editing" : ""), f: "p-" + p.id, onclick: () => pick(p) },
              avatar(p, true),
              h("div", { class: "profile-name" }, p.name, !p.kids && S.profilePin(p) && !editing ? icon("lock", "small") : null),
              editing && p.admin ? h("div", { class: "muted small" }, "Superadministrador") : null,
              editing && p.groups && p.groups.length ? h("div", { class: "muted small" }, p.groups.map((id) => (S.groups().filter((x) => x.id === id)[0] || {}).name).filter(Boolean).join(", ")) : null,
              editing && S.isGroup(p) ? h("div", { class: "muted small" }, S.members(p).map((x) => x.name).join(" + ")) : null
            )
          ),
          editing ? h(
            "div",
            { class: "profile add", f: "p-add", onclick: () => push2(ProfileEditScreen(null)) },
            h("div", { class: "avatar big add" }, h("span", null, "+")),
            h("div", { class: "profile-name" }, "A\xF1adir perfil")
          ) : null
        );
        return h(
          "div",
          { class: "screen center profiles-screen" },
          editing ? null : brand(true),
          h("h1", { class: "title" }, editing ? "Administrar perfiles" : "\xBFQui\xE9n va a ver?"),
          fam2 && !editing ? h("p", { class: "muted fam-name" }, fam2) : null,
          grid,
          h(
            "div",
            { class: "btns center" },
            h("button", { class: "btn ghost", f: "manage", onclick: toggle2 }, editing ? "Listo" : "Administrar perfiles"),
            !editing ? h("button", { class: "btn ghost", f: "p-settings", onclick: adminSettings }, icon("gear"), "Ajustes") : null,
            !editing && linked() ? h("button", { class: "btn ghost", f: "p-link", onclick: linkNew }, icon("link"), "Vincular aparato") : null,
            !editing && hasUpdate() ? h("button", { class: "btn primary", f: "p-upd", onclick: updatesModal }, "\u2728 Actualizar Mi Cine") : null
          )
        );
      }
    };
    function rerender(fid) {
      const r = document.getElementById("app");
      r.innerHTML = "";
      s.el = s.render();
      r.appendChild(s.el);
      const t = r.querySelector('[data-fid="' + fid + '"]') || r.querySelector("[data-f]");
      if (t) t.focus();
    }
    function toggle2() {
      if (editing) {
        editing = false;
        rerender("manage");
      } else {
        guard(() => {
          editing = true;
          rerender("manage");
        });
      }
    }
    function linkNew() {
      const adults = S.profiles().filter((p) => !p.kids && !S.isGroup(p));
      const who = (v) => {
        if (S.pin() && v === S.pin()) return { me: S.admin() || adults[0], admin: true };
        const p = adults.filter((x) => x.pin && x.pin === v)[0];
        return p ? { me: p, admin: S.isAdmin(p) } : null;
      };
      if (!S.pin() && !adults.some((x) => x.pin)) return linkDevice(S.admin() || adults[0], true);
      askPin("PIN de un adulto", (v) => {
        const w = who(v);
        linkDevice(w.me, w.admin);
      }, { check: (v) => !!who(v), hint: "Para vincular un aparato nuevo" });
    }
    function adminSettings() {
      guard(() => push2(SettingsScreen(null, S.admin() || null)));
    }
    function pick(p) {
      if (editing) return push2(ProfileEditScreen(p));
      if (!p.kids) guardProfile(p, () => openProfile(p));
      else openProfile(p);
    }
    s.onBack = () => {
      if (editing) {
        editing = false;
        rerender("manage");
        return true;
      }
      return false;
    };
    return s;
  }

  // src/xmas.js
  var norm2 = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  var TITLE = new RegExp([
    "navidad",
    "navide",
    "christmas",
    "xmas",
    "santa claus",
    "papa noel",
    "grinch",
    "reyes magos",
    "nochebuena",
    "expreso polar",
    "polar express",
    "solo en casa",
    "home alone",
    "^elf\\b",
    "rudolph",
    "jingle",
    "milagro en la calle 34",
    "miracle on 34th",
    "love actually",
    "^klaus$",
    "cascanueces",
    "nutcracker",
    "scrooge",
    "un padre en apuros",
    "fred claus",
    "^noelle$",
    "jack frost",
    "violent night",
    "gremlins",
    "^the holiday",
    "feliz navidad",
    "noche de paz"
  ].join("|"));
  var GENRE = /navid|christmas|xmas/i;
  function isSeason(d) {
    d = d || /* @__PURE__ */ new Date();
    const m = d.getMonth();
    const day2 = d.getDate();
    return m === 10 && day2 >= 15 || m === 11 || m === 0 && day2 <= 7;
  }
  function tmdbIds() {
    return __async(this, null, function* () {
      if (!hasTmdb()) return {};
      const c = load("mc.xmas.tmdb", null);
      if (c && Date.now() - c.ts < 7 * 864e5) return c.ids;
      const ids = {};
      try {
        const kw = yield tmdb("/search/keyword", "query=christmas");
        const want = /^(christmas|christmas eve|christmas party|christmas tree|christmas spirit|christmas present|christmas holiday|christmas movie|santa claus|holiday season)$/i;
        const kws = (kw && kw.results || []).filter((k) => want.test(k.name)).map((k) => k.id);
        if (kws.length) {
          for (let page = 1; page <= 10; page++) {
            const r = yield tmdb("/discover/movie", "with_keywords=" + kws.join("|") + "&sort_by=popularity.desc&include_adult=false&page=" + page);
            (r && r.results || []).forEach((m) => ids[m.id] = 1);
            if (!r || page >= (r.total_pages || 1)) break;
          }
        }
        save("mc.xmas.tmdb", { ts: Date.now(), ids });
      } catch (e) {
        console.warn("TMDB Navidad", e && e.message);
      }
      return ids;
    });
  }
  function christmasMovies(src) {
    return __async(this, null, function* () {
      const movies = yield src.items("movie", "__all");
      let server = [];
      try {
        server = yield christmasKeys();
      } catch (e) {
      }
      if (server.length > 60 && server.length > movies.length * 0.3) server = [];
      const byServer = {};
      server.forEach((k) => byServer[k] = 1);
      const tm = yield tmdbIds();
      const out = movies.filter(
        (i) => byServer[i.key] || i.tmdb && tm[i.tmdb] || TITLE.test(norm2(i.title)) || (i.genres || []).some((g) => GENRE.test(g))
      );
      return out.sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.year || 0) - (a.year || 0));
    });
  }

  // src/filters.js
  var AGES = [0, 7, 12, 16, 18];
  var ageLabel = (a) => a === 0 ? "TP" : a + "+";
  function bucket(a) {
    if (a == null) return null;
    if (a < 7) return 0;
    if (a < 12) return 7;
    if (a < 16) return 12;
    if (a < 18) return 16;
    return 18;
  }
  var norm3 = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  var EDU_GENRE = /educa|documental|documentary|ciencia|science|naturaleza|nature|historia|history|preescolar|preschool|learning|aprend/i;
  var EDU_TITLE = new RegExp("^(" + [
    "numberblocks",
    "alphablocks",
    "pocoyo",
    "barrio sesamo",
    "sesame street",
    "plaza sesamo",
    "daniel tigre",
    "daniel tiger",
    "hey duggee",
    "super why",
    "dora la exploradora",
    "dora the explorer",
    "las pistas de blue",
    "blue'?s clues",
    "octonautas",
    "octonauts",
    "sid,? el nino cientifico",
    "sid the science kid",
    "ask the storybots",
    "storybots",
    "doki",
    "puffin rock",
    "ada twist",
    "waffles",
    "el autobus magico",
    "the magic school bus",
    "wild kratts",
    "los hermanos kratt",
    "cleo y cuquin",
    "los lunnis",
    "lunnis",
    "pequenos einsteins",
    "little einsteins",
    "la casa de mickey mouse",
    "mickey mouse clubhouse",
    "bob el constructor",
    "bob the builder",
    "peg \\+ cat",
    "peg y gato",
    "cyberchase",
    "odd squad",
    "patrulla impar",
    "luna, chip y ella",
    "charlie y los numeros",
    "planeta tierra",
    "planet earth",
    "nuestro planeta",
    "our planet",
    "erase una vez",
    "once upon a time\\.\\.\\. life",
    "el mundo de luna",
    "earth to luna",
    "trotro",
    "meteoheroes",
    "jelly jamm",
    "pinkfong",
    "baby shark",
    "cocomelon"
  ].join("|") + ")");
  var CALM_TITLE = new RegExp("^(" + [
    "bluey",
    "peppa pig",
    "peppa",
    "puffin rock",
    "daniel tigre",
    "daniel tiger",
    "hey duggee",
    "trotro",
    "pocoyo",
    "kipper",
    "osito",
    "little bear",
    "caillou",
    "charlie y lola",
    "charlie and lola",
    "miffy",
    "sarah y el pato",
    "sarah & duck",
    "sarah and duck",
    "timmy",
    "llama llama",
    "adivina cuanto te quiero",
    "guess how much i love you",
    "pingu",
    "franklin",
    "maisy",
    "stella y sam",
    "winnie the pooh",
    "las nuevas aventuras de winnie the pooh",
    "mi vecino totoro",
    "my neighbor totoro",
    "ponyo",
    "nicky y la bruja",
    "kikis delivery service",
    "nicky, ricky",
    "ernest y celestine",
    "ernest et celestine",
    "tinga tinga",
    "babar",
    "el pequeno reino de ben y holly",
    "ben and holly",
    "twirlywoos",
    "in the night garden",
    "el jardin de los suenos",
    "shaun the sheep",
    "la oveja shaun",
    "pip y posy",
    "pip and posy",
    "los cuentos de beatrix potter",
    "peter rabbit",
    "zou",
    "clifford",
    "jelly jamm",
    "the snowman",
    "el muneco de nieve",
    "moominvalley",
    "los mumin",
    "pikwik",
    "ana y los mostrillos",
    "tilly y sus amigos"
  ].join("|") + ")( |:|$)");
  var isEdu = (i) => (i.genres || []).some((g) => EDU_GENRE.test(g)) || EDU_TITLE.test(norm3(i.title));
  var isCalm = (i) => CALM_TITLE.test(norm3(i.title));
  function applyFilter(list, f, profile) {
    if (!f) return list;
    const cap = profile && profile.kids ? bucket(profile.age) : null;
    return list.filter((i) => {
      if (f.op && f.op !== "any") {
        const b = bucket(ageOf(i));
        if (b == null) return false;
        if (f.op === "eq" && b !== f.age) return false;
        if (f.op === "le" && b > f.age) return false;
        if (f.op === "ge" && b < f.age) return false;
      }
      if (cap != null) {
        const b = bucket(ageOf(i));
        if (b != null && b > cap) return false;
      }
      if (f.edu && !isEdu(i)) return false;
      if (f.classic && !isClassic(i)) return false;
      if (f.top && !((i.rating || 0) >= TOP_RATING)) return false;
      if (f.calm && !isCalm(i)) return false;
      if (f.minR && !((i.rating || 0) >= f.minR)) return false;
      if (f.kind && f.kind !== "all" && i.kind !== f.kind) return false;
      if (f.anim === "no" && isAnim(i)) return false;
      if (f.anim === "only" && !isAnim(i)) return false;
      if (f.dec && !inDecade(i, f.dec)) return false;
      if (f.genres && f.genres.length && !f.genres.every((g) => hasGenre(i, g))) return false;
      if (f.seen === "no" && seenNow(i)) return false;
      if (f.seen === "yes" && !seenNow(i)) return false;
      return true;
    });
  }
  var isActive = (f) => !!f && (f.op && f.op !== "any" || f.edu || f.calm || f.classic || f.top || !!f.minR || f.kind && f.kind !== "all" || f.anim && f.anim !== "all" || !!f.dec || !!(f.genres && f.genres.length) || f.seen && f.seen !== "all");
  var ANIM = /animaci|animation|animad|dibujos|cartoon|anime/;
  var isAnim = (i) => (i.genres || []).some((g) => ANIM.test(norm3(g)));
  var gKey = (g) => norm3(g).replace(/[^a-z0-9ñ]+/g, " ").trim();
  var G_ALIAS = {
    comedy: "comedia",
    action: "accion",
    adventure: "aventura",
    animation: "animacion",
    family: "familia",
    romance: "romance",
    horror: "terror",
    "science fiction": "ciencia ficcion",
    "sci fi": "ciencia ficcion",
    "sci fi fantasy": "ciencia ficcion",
    fantasy: "fantasia",
    thriller: "suspense",
    mystery: "misterio",
    crime: "crimen",
    documentary: "documental",
    war: "belica",
    "war politics": "belica",
    guerra: "belica",
    history: "historia",
    music: "musica",
    musical: "musica",
    western: "western",
    "action adventure": "accion",
    "kids": "infantil",
    "tv movie": "pelicula de tv",
    "pelicula de television": "pelicula de tv",
    sport: "deporte",
    sports: "deporte"
  };
  var gCanon = (g) => {
    const k = gKey(g);
    return G_ALIAS[k] || k;
  };
  var hasGenre = (i, g) => (i.genres || []).some((x) => gCanon(x) === g);
  function genresIn(list) {
    const by = {};
    (list || []).forEach((i) => {
      const done2 = {};
      (i.genres || []).forEach((x) => {
        const id = gCanon(x);
        if (!id || done2[id]) return;
        done2[id] = 1;
        const e = by[id] || (by[id] = { id, name: x, n: 0, es: 0 });
        e.n++;
        if (gKey(x) === id && !e.es) {
          e.name = x;
          e.es = 1;
        }
      });
    });
    return Object.keys(by).map((k) => by[k]).sort((a, b) => b.n - a.n);
  }
  var DECS = [["2020", "A\xF1os 2020"], ["2010", "A\xF1os 2010"], ["2000", "A\xF1os 2000"], ["1990", "A\xF1os 90"], ["1980", "A\xF1os 80"], ["old", "Antes de 1980"]];
  function inDecade(i, d) {
    if (!i.year) return false;
    if (d === "old") return i.year < 1980;
    return i.year >= +d && i.year <= +d + 9;
  }
  var CLASSIC_YEARS = 25;
  var TOP_RATING = 7.5;
  var isClassic = (i) => !!i.year && i.year <= (/* @__PURE__ */ new Date()).getFullYear() - CLASSIC_YEARS && (i.rating || 0) >= 7;
  var SORTS = {
    added: "Reci\xE9n a\xF1adidas",
    release: "Estreno: m\xE1s nuevas",
    old: "Estreno: m\xE1s antiguas",
    name: "Por nombre (A-Z)",
    rating: "Mejor valoradas"
  };
  var coll = (a, b) => String(a.title || "").localeCompare(String(b.title || ""), "es", { sensitivity: "base" });
  var rel = (i) => i.premiere || (i.year ? Date.UTC(i.year, 0, 1) : 0);
  function sortList(list, mode2) {
    const l = list.slice();
    if (mode2 === "added") return l.sort((a, b) => (b.added || 0) - (a.added || 0));
    if (mode2 === "release") return l.sort((a, b) => rel(b) - rel(a) || coll(a, b));
    if (mode2 === "old") return l.sort((a, b) => (rel(a) || 9e15) - (rel(b) || 9e15) || coll(a, b));
    if (mode2 === "name") return l.sort(coll);
    if (mode2 === "rating") return l.sort((a, b) => (b.rating || 0) - (a.rating || 0) || rel(b) - rel(a));
    return l;
  }
  function sortOptions(naturalKey, naturalLabel) {
    const out = [["natural", naturalLabel || SORTS[naturalKey] || "Orden de la fila"]];
    Object.keys(SORTS).forEach((k) => {
      if (k !== naturalKey) out.push([k, SORTS[k]]);
    });
    return out;
  }
  var sortLabel = (mode2, naturalKey, naturalLabel) => mode2 && mode2 !== "natural" ? SORTS[mode2] : naturalLabel || SORTS[naturalKey] || "Orden de la fila";
  function describe(f) {
    if (!f || !f.op || f.op === "any") return "Todas las edades";
    return (f.op === "eq" ? "Solo " : f.op === "le" ? "Hasta " : "Desde ") + ageLabel(f.age);
  }

  // src/similar.js
  var gs = (i) => (i.genres || []).map(gCanon).filter((g) => g && g !== "pelicula de tv");
  function similarTo(bases, pool, opts) {
    return __async(this, null, function* () {
      opts = opts || {};
      bases = dedupe(bases.filter(Boolean));
      if (!bases.length) return [];
      const skip = {};
      bases.forEach((b) => {
        skip[b.key] = 1;
        skip[sameId(b)] = 1;
      });
      const byKey = {};
      pool.forEach((i) => byKey[i.key] = i);
      const score2 = {};
      const add2 = (i, v) => {
        if (!i || skip[i.key] || skip[sameId(i)]) return;
        score2[i.key] = (score2[i.key] || 0) + v;
      };
      const lists = yield Promise.all(bases.slice(0, 4).map((b) => similar(b, opts.server || 40).catch(() => [])));
      lists.forEach((keys) => keys.forEach((k, n) => add2(byKey[k], 6 + 4 * (1 - n / Math.max(1, keys.length)))));
      const bg = {};
      bases.forEach((b) => gs(b).forEach((g) => bg[g] = (bg[g] || 0) + 1));
      const bgk = Object.keys(bg);
      const kinds = {};
      bases.forEach((b) => kinds[b.kind] = 1);
      const anim = bases.some(isAnim);
      const years = bases.map((b) => b.year).filter(Boolean);
      const year = years.length ? years.reduce((a, b) => a + b, 0) / years.length : 0;
      if (bgk.length) pool.forEach((i) => {
        const ig = gs(i);
        if (!ig.length) return;
        const common = ig.filter((g) => bg[g]).length;
        if (!common) return;
        const jac = common / (bgk.length + ig.length - common);
        let v = jac * 6;
        if (kinds[i.kind]) v += 1;
        if (isAnim(i) !== anim) v -= 2.5;
        if (year && i.year) v -= Math.min(1.5, Math.abs(i.year - year) / 20);
        v += Math.max(0, (i.rating || 0) - 5) / 4;
        if (v > 1.2) add2(i, v);
      });
      return dedupe(Object.keys(score2).sort((a, b) => score2[b] - score2[a]).map((k) => byKey[k])).slice(0, opts.limit || 60);
    });
  }

  // src/filterBar.js
  var QUICK = [
    ["classic", "Cl\xE1sicos", "De hace 25 a\xF1os o m\xE1s y bien valorados"],
    ["edu", "Educativo", "Para aprender"],
    ["calm", "Ritmo tranquilo", "Dibujos con ritmo pausado y pocos est\xEDmulos"]
  ];
  var RATES = [[0, "Cualquiera"], [6, "6 o m\xE1s"], [7, "7 o m\xE1s"], [7.5, "7,5 o m\xE1s"], [8, "8 o m\xE1s"]];
  var ANIMS = [["all", "Mostrar"], ["no", "Sin dibujos"], ["only", "Solo dibujos"]];
  var SEENS = [["all", "Todas"], ["no", "Sin ver"], ["yes", "Ya vistas"]];
  var KINDS = [["all", "Todo"], ["movie", "Pel\xEDculas"], ["series", "Series"]];
  var lbl = (arr2, v) => (arr2.filter((x) => x[0] === v)[0] || [])[1];
  var rateLbl = (r) => "Nota " + String(r).replace(".", ",") + "+";
  function upgrade(state2) {
    if (state2.top) {
      state2.minR = Math.max(state2.minR || 0, TOP_RATING);
      state2.top = false;
    }
  }
  function parts(state2) {
    upgrade(state2);
    const out = [];
    if (state2.kind && state2.kind !== "all") out.push(lbl(KINDS, state2.kind));
    (state2.genres || []).forEach((g) => out.push(state2.gn && state2.gn[g] || g));
    if (state2.anim && state2.anim !== "all") out.push(state2.anim === "no" ? "Sin dibujos" : "Solo dibujos");
    if (state2.dec) out.push(lbl(DECS, state2.dec));
    if (state2.minR) out.push(rateLbl(state2.minR));
    if (state2.seen && state2.seen !== "all") out.push(lbl(SEENS, state2.seen));
    QUICK.forEach((q) => {
      if (state2[q[0]]) out.push(q[1]);
    });
    if (state2.op && state2.op !== "any") out.push(describe(state2));
    return out;
  }
  function filterBar(profile, state2, onChange2, opts) {
    opts = opts || {};
    const bar2 = h("div", { class: "filter-bar" });
    const draw = (focusFid) => {
      bar2.innerHTML = "";
      if (opts.pick) bar2.appendChild(pickToggle(opts.pick, "flt-pick"));
      if (opts.sort) {
        const so = opts.sort;
        bar2.appendChild(h(
          "button",
          { class: "chip small sort-chip", f: "flt-sort", title: "Cambiar el orden", onclick: () => sortModal(so.get(), so.natural, so.naturalLabel, (m) => {
            so.set(m);
            draw("flt-sort");
            onChange2();
          }) },
          icon("sliders"),
          h("span", { class: "fb-k" }, "Orden"),
          h("span", { class: "fb-v" }, sortLabel(so.get(), so.natural, so.naturalLabel))
        ));
      }
      const p = parts(state2);
      bar2.appendChild(h(
        "button",
        { class: "chip small filt-chip" + (p.length ? " on" : ""), f: "flt-filters", title: "G\xE9nero, d\xE9cada, nota, dibujos, edad\u2026", onclick: () => filtersModal(profile, state2, opts, () => changed2("flt-filters")) },
        icon("filter"),
        h("span", { class: "fb-k" }, "Filtros"),
        p.length ? h("span", { class: "fb-v" }, p.join(" \xB7 ")) : null
      ));
      if (p.length) bar2.appendChild(h("button", { class: "chip small fb-clear", f: "flt-clear", title: "Quitar filtros", onclick: () => {
        clearAll(state2);
        changed2("flt-filters");
      } }, icon("close"), "Quitar"));
      if (focusFid) {
        const t = bar2.querySelector('[data-fid="' + focusFid + '"]') || bar2.querySelector("[data-f]");
        if (t) focusEl(t);
      }
    };
    const changed2 = (fid) => {
      draw(fid);
      onChange2();
    };
    bar2.redraw = () => draw();
    draw();
    return bar2;
  }
  function clearAll(state2) {
    state2.op = "any";
    QUICK.forEach((q) => state2[q[0]] = false);
    state2.top = false;
    state2.minR = 0;
    state2.kind = "all";
    state2.anim = "all";
    state2.dec = null;
    state2.genres = [];
    state2.seen = "all";
  }
  function filtersModal(profile, state2, opts, done2) {
    upgrade(state2);
    const cap = profile.kids ? bucket(profile.age) : 18;
    const ages = AGES.filter((a) => a <= cap);
    const tmp = {
      op: state2.op || "any",
      age: ages.indexOf(state2.age) >= 0 ? state2.age : ages[Math.min(1, ages.length - 1)],
      minR: state2.minR || 0,
      kind: state2.kind || "all",
      anim: state2.anim || "all",
      dec: state2.dec || null,
      genres: (state2.genres || []).slice(),
      gn: Object.assign({}, state2.gn || {}),
      seen: state2.seen || "all"
    };
    QUICK.forEach((q) => tmp[q[0]] = !!state2[q[0]]);
    let gl = genresIn(opts.pool ? opts.pool() || [] : []).filter((g) => !/^pelicula de tv$/.test(g.id));
    tmp.genres.forEach((id) => {
      if (!gl.some((g) => g.id === id)) gl.push({ id, name: tmp.gn[id] || id, n: 0 });
    });
    const MANY = 18;
    let showAll = false;
    const boxes = {};
    const box = (k) => boxes[k] = h("div", { class: "chips" });
    const one = (k, arr2, fidp) => arr2.forEach(([v, label2]) => boxes[k].appendChild(h("button", { class: "chip" + (tmp[k] === v ? " on" : ""), f: fidp + v, onclick: () => {
      tmp[k] = v;
      draw(fidp + v);
    } }, label2)));
    const draw = (fid) => {
      Object.keys(boxes).forEach((k) => boxes[k].innerHTML = "");
      if (boxes.kind) one("kind", KINDS, "k-");
      const list = showAll ? gl : gl.slice(0, MANY).concat(gl.slice(MANY).filter((g) => tmp.genres.indexOf(g.id) >= 0));
      list.forEach((g) => {
        const on = tmp.genres.indexOf(g.id) >= 0;
        boxes.genre.appendChild(h("button", { class: "chip" + (on ? " on" : ""), f: "g-" + g.id, onclick: () => {
          if (on) tmp.genres = tmp.genres.filter((x) => x !== g.id);
          else {
            tmp.genres.push(g.id);
            tmp.gn[g.id] = g.name;
          }
          draw("g-" + g.id);
        } }, on ? icon("check") : null, g.name, g.n ? h("span", { class: "chip-n" }, String(g.n)) : null));
      });
      if (!showAll && gl.length > MANY) boxes.genre.appendChild(h("button", { class: "chip ghost", f: "g-more", onclick: () => {
        showAll = true;
        draw("g-more");
      } }, "Ver m\xE1s g\xE9neros\u2026"));
      if (!gl.length) boxes.genre.appendChild(h("span", { class: "muted small" }, "No hay g\xE9neros en esta vista."));
      if (boxes.anim) one("anim", ANIMS, "an-");
      boxes.dec.appendChild(h("button", { class: "chip" + (!tmp.dec ? " on" : ""), f: "d-any", onclick: () => {
        tmp.dec = null;
        draw("d-any");
      } }, "Cualquiera"));
      one("dec", DECS, "d-");
      one("minR", RATES, "r-");
      one("seen", SEENS, "sv-");
      QUICK.forEach(([k, label2, tip]) => boxes.quick.appendChild(h("button", { class: "chip" + (tmp[k] ? " on" : ""), f: "q-" + k, title: tip, onclick: () => {
        tmp[k] = !tmp[k];
        draw("q-" + k);
      } }, tmp[k] ? icon("check") : null, label2)));
      [["any", "Todas"], ["eq", "Igual a"], ["le", "Hasta"], ["ge", "Desde"]].forEach(([id, label2]) => boxes.op.appendChild(h("button", { class: "chip" + (tmp.op === id ? " on" : ""), f: "op-" + id, onclick: () => {
        tmp.op = id;
        draw("op-" + id);
      } }, label2)));
      ages.forEach((a) => boxes.age.appendChild(h("button", { class: "chip" + (tmp.age === a && tmp.op !== "any" ? " on" : "") + (tmp.op === "any" ? " off" : ""), f: "age-" + a, onclick: () => {
        tmp.age = a;
        if (tmp.op === "any") tmp.op = "le";
        draw("age-" + a);
      } }, ageLabel(a))));
      if (fid) {
        const t = document.querySelector('.modal [data-fid="' + fid + '"]');
        if (t) focusEl(t);
      }
    };
    const sec = (t) => h("div", { class: "fm-sec" }, t);
    const body = [h("h2", { class: "modal-title" }, "Filtros")];
    if (opts.kinds) body.push(sec("Qu\xE9"), box("kind"));
    body.push(sec("G\xE9nero"), h("p", { class: "muted small fm-hint" }, "Elige varios para combinarlos: Comedia + Romance = comedias rom\xE1nticas."), box("genre"));
    if (!profile.kids) body.push(sec("Dibujos animados"), box("anim"));
    body.push(
      sec("D\xE9cada"),
      box("dec"),
      sec("Nota"),
      box("minR"),
      sec("Visto"),
      box("seen"),
      sec("Destacar"),
      box("quick"),
      sec("Edad recomendada"),
      box("op"),
      box("age"),
      h("p", { class: "muted small" }, profile.kids ? "Nunca salen t\xEDtulos para m\xE1s de " + ageLabel(cap) + "." : "TP = todos los p\xFAblicos. Los t\xEDtulos sin edad conocida no salen al filtrar por edad."),
      h(
        "div",
        { class: "btns fm-btns" },
        h("button", { class: "btn primary", f: "flt-ok", onclick: () => {
          Object.assign(state2, tmp);
          closeModal();
          done2();
        } }, "Aplicar"),
        h("button", { class: "btn", f: "flt-none", onclick: () => {
          clearAll(state2);
          closeModal();
          done2();
        } }, "Quitar todos"),
        h("button", { class: "btn", f: "flt-cancel", onclick: () => closeModal() }, "Cancelar")
      )
    );
    draw();
    openModal(body, { cls: "filters-modal", focus: ".modal .chips .chip.on, .modal .chips [data-f]" });
  }
  function pickToggle(profile, fid) {
    return h(
      "button",
      { class: "chip small pick-toggle", f: fid, title: "Elegir varias para marcarlas como vistas", onclick: () => active() ? stop() : start(profile) },
      icon("check"),
      h("span", { class: "pt-off" }, "Elegir varias"),
      h("span", { class: "pt-on" }, "Terminar de elegir")
    );
  }
  function sortModal(current2, natural, naturalLabel, onPick) {
    const box = h(
      "div",
      { class: "list-pick" },
      sortOptions(natural, naturalLabel).map(([k, label2]) => h(
        "button",
        { class: "chip list-chip" + ((current2 || "natural") === k ? " on" : ""), f: "sort-" + k, onclick: () => {
          closeModal();
          onPick(k);
        } },
        (current2 || "natural") === k ? icon("check") : null,
        label2
      ))
    );
    openModal(
      [
        h("h2", { class: "modal-title" }, "Ordenar"),
        box,
        h("div", { class: "btns" }, h("button", { class: "btn", f: "sort-cancel", onclick: () => closeModal() }, "Cancelar"))
      ],
      { focus: ".list-chip.on" }
    );
  }

  // src/discover.js
  var day = () => Math.floor(Date.now() / 864e5);
  function dailyShuffle(list, salt) {
    const d = day() + (salt || 0);
    return list.map((i, n) => ({ i, k: ((n + 1) * 7919 + d * 104729) % 1009 })).sort((a, b) => a.k - b.k).map((x) => x.i);
  }
  function watchedSet(profile) {
    const w = {};
    S.history(profile.id).forEach((x) => w[x.key] = 1);
    Object.keys(S.seen(profile.id)).forEach((k) => w[k.split(":")[0]] = 1);
    Object.keys(S.progress(profile.id)).forEach((k) => w[k] = 1);
    return w;
  }
  var score = (i) => (i.rating || 0) + (i.poster ? 0.05 : 0);
  function topRated(all, watched) {
    return all.filter((i) => (i.rating || 0) >= TOP_RATING && !watched[i.key]).sort((a, b) => score(b) - score(a)).slice(0, 80);
  }
  function classics(all, watched) {
    const l = all.filter((i) => i.kind === "movie" && isClassic(i) && !watched[i.key]).sort((a, b) => score(b) - score(a)).slice(0, 80);
    return l.slice(0, 10).concat(dailyShuffle(l.slice(10), 3));
  }
  function gems(all, watched) {
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const sorted = all.slice().sort((a, b) => (b.added || 0) - (a.added || 0));
    const recent = {};
    sorted.slice(0, 60).forEach((i) => recent[i.key] = 1);
    const l = all.filter((i) => (i.rating || 0) >= 7 && !watched[i.key] && !recent[i.key] && !isClassic(i) && (!i.year || i.year < year - 1));
    return dailyShuffle(l, 7).slice(0, 60);
  }
  var GENERIC = /^(drama|película|pelicula|tv movie|película de tv|series?)$/i;
  function favoriteGenres(profile, all) {
    const byKey = {};
    all.forEach((i) => byKey[i.key] = i);
    const w = {};
    S.history(profile.id).forEach((x, n) => w[x.key] = (w[x.key] || 0) + Math.max(1, 6 - n / 3));
    Object.keys(S.seen(profile.id)).forEach((k) => {
      const key = k.split(":")[0];
      w[key] = (w[key] || 0) + 1;
    });
    S.lists(profile.id).forEach((l) => Object.keys(l.items).forEach((k) => w[k] = (w[k] || 0) + (l.id === "fav" ? 3 : 2)));
    const count = {};
    Object.keys(w).forEach((k) => {
      const it = byKey[k];
      if (!it) return;
      (it.genres || []).forEach((g) => {
        if (!GENERIC.test(g)) count[g] = (count[g] || 0) + w[k];
      });
    });
    return Object.keys(count).sort((a, b) => count[b] - count[a]);
  }
  function bestOfGenre(all, genre, watched) {
    return all.filter((i) => (i.genres || []).indexOf(genre) >= 0 && !watched[i.key]).sort((a, b) => score(b) - score(a)).slice(0, 60);
  }
  function becauseYouWatched(profile, all, allowed, watched) {
    return __async(this, null, function* () {
      const byKey = {};
      all.forEach((i) => byKey[i.key] = i);
      const seeds = [];
      S.history(profile.id).forEach((x) => {
        if (byKey[x.key]) seeds.push(byKey[x.key]);
      });
      const fav = S.getList(profile.id, "fav");
      if (fav) Object.keys(fav.items).forEach((k) => {
        if (byKey[k] && seeds.indexOf(byKey[k]) < 0) seeds.push(byKey[k]);
      });
      for (const seed of seeds.slice(0, 4)) {
        let keys = [];
        try {
          keys = yield similar(seed);
        } catch (e) {
          keys = [];
        }
        let list = keys.map((k) => byKey[k]).filter((i) => i && allowed(i) && !watched[i.key] && i.key !== seed.key);
        if (list.length < 4) {
          const g = (seed.genres || []).filter((x) => !GENERIC.test(x));
          list = list.concat(all.filter((i) => i.key !== seed.key && allowed(i) && !watched[i.key] && (i.genres || []).some((x) => g.indexOf(x) >= 0)).sort((a, b) => score(b) - score(a)).slice(0, 30));
          const seen = {};
          list = list.filter((i) => !seen[i.key] && (seen[i.key] = 1));
        }
        if (list.length >= 4) return { seed, list };
      }
      return null;
    });
  }

  // src/nostalgia.js
  var norm4 = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  var LIST = [
    // Años 70
    [1975, "s", "Heidi"],
    [1975, "s", "Los Picapiedra", "The Flintstones"],
    [1976, "s", "Scooby-Doo", "Scooby Doo, d\xF3nde est\xE1s"],
    [1977, "s", "Marco", "Marco, de los Apeninos a los Andes"],
    [1977, "s", "Vickie el vikingo"],
    [1977, "s", "Los Tele\xF1ecos", "The Muppet Show", "El show de los Muppets"],
    [1978, "s", "La abeja Maya"],
    [1978, "s", "Mazinger Z"],
    [1979, "s", "Barrio S\xE9samo", "Sesame Street"],
    [1979, "s", "\xC9rase una vez el hombre"],
    [1977, "m", "La guerra de las galaxias", "Star Wars"],
    [1978, "m", "Superman"],
    [1978, "m", "Grease"],
    // Años 80
    [1981, "s", "Verano azul"],
    [1982, "s", "Los Pitufos", "The Smurfs"],
    [1982, "s", "D'Artac\xE1n y los tres mosqueperros", "Dartacan y los tres mosqueperros"],
    [1984, "s", "La vuelta al mundo de Willy Fog"],
    [1984, "s", "Los Fraguel", "Fraggle Rock"],
    [1984, "s", "El equipo A", "The A-Team"],
    [1985, "s", "David el gnomo"],
    [1985, "s", "El coche fant\xE1stico", "Knight Rider"],
    [1985, "s", "He-Man y los Masters del Universo", "He-Man"],
    [1985, "s", "Inspector Gadget"],
    [1987, "s", "Thundercats", "ThunderCats"],
    [1987, "s", "\xC9rase una vez la vida"],
    [1987, "s", "MacGyver"],
    [1988, "s", "Los Diminutos"],
    [1989, "s", "Las aventuras de los osos Gummi", "Los osos Gummi"],
    [1981, "m", "En busca del arca perdida", "Indiana Jones"],
    [1982, "m", "E.T. el extraterrestre", "E.T."],
    [1984, "m", "Los cazafantasmas", "Cazafantasmas", "Ghostbusters"],
    [1984, "m", "Gremlins"],
    [1984, "m", "La historia interminable"],
    [1985, "m", "Los Goonies"],
    [1985, "m", "Regreso al futuro"],
    [1986, "m", "Cortocircuito"],
    [1987, "m", "La princesa prometida"],
    [1988, "m", "Willow"],
    [1988, "m", "Mi vecino Totoro"],
    [1989, "m", "La sirenita"],
    [1989, "m", "Cari\xF1o, he encogido a los ni\xF1os"],
    // Años 90
    [1990, "s", "Oliver y Benji", "Campeones", "Captain Tsubasa", "Campeones: Oliver y Benji"],
    [1990, "s", "Bola de Drag\xF3n", "Dragon Ball"],
    [1990, "s", "Los Caballeros del Zodiaco", "Saint Seiya"],
    [1990, "s", "Chicho Terremoto"],
    [1990, "s", "Las Tortugas Ninja", "Tortugas Ninja", "Teenage Mutant Ninja Turtles"],
    [1990, "s", "Los Fruittis"],
    [1991, "s", "Los Simpson", "The Simpsons"],
    [1991, "s", "Salvados por la campana", "Saved by the Bell"],
    [1991, "s", "Padres forzosos", "Full House"],
    [1991, "s", "Los vigilantes de la playa", "Baywatch"],
    [1991, "s", "Farmacia de guardia"],
    [1993, "s", "Bola de Drag\xF3n Z", "Dragon Ball Z"],
    [1993, "s", "Sailor Moon", "Guerrero Luna"],
    [1993, "s", "El pr\xEDncipe de Bel-Air", "The Fresh Prince of Bel-Air"],
    [1993, "s", "Cosas de casa", "Family Matters"],
    [1993, "s", "Las aventuras de Tint\xEDn", "Tint\xEDn"],
    [1993, "s", "X-Men"],
    [1993, "s", "Batman: la serie animada", "Batman: The Animated Series"],
    [1993, "s", "Doug"],
    [1994, "s", "Doraemon", "Doraemon, el gato c\xF3smico"],
    [1994, "s", "Expediente X", "The X-Files"],
    [1995, "s", "Power Rangers", "Mighty Morphin Power Rangers"],
    [1995, "s", "Aventuras en pa\xF1ales", "Rugrats"],
    [1995, "s", "Animaniacs"],
    [1995, "s", "Spider-Man", "Spider-Man: la serie animada"],
    [1995, "s", "M\xE9dico de familia"],
    [1996, "s", "Friends"],
    [1996, "s", "Pinky y Cerebro", "Pinky and the Brain"],
    [1997, "s", "Sabrina, cosas de brujas", "Sabrina, the Teenage Witch"],
    [1997, "s", "Al salir de clase"],
    [1997, "s", "Las tres mellizas"],
    [1998, "s", "El laboratorio de Dexter", "Dexter's Laboratory"],
    [1998, "s", "\xA1Oye, Arnold!", "Oye Arnold", "Hey Arnold!"],
    [1998, "s", "Compa\xF1eros"],
    [1998, "s", "Teletubbies"],
    [1998, "s", "Art Attack"],
    [1999, "s", "Pok\xE9mon", "Pokemon"],
    [1999, "s", "Las Supernenas", "The Powerpuff Girls"],
    [1999, "s", "Buffy, cazavampiros", "Buffy the Vampire Slayer"],
    [1999, "s", "Johnny Bravo"],
    [1999, "s", "Vaca y Pollo", "Cow and Chicken"],
    [1990, "m", "Solo en casa"],
    [1991, "m", "La bella y la bestia"],
    [1991, "m", "Hook", "Hook (El capit\xE1n Garfio)"],
    [1992, "m", "Aladd\xEDn", "Aladdin"],
    [1993, "m", "Parque Jur\xE1sico", "Jurassic Park"],
    [1993, "m", "Se\xF1ora Doubtfire", "Se\xF1ora Doubtfire, pap\xE1 de por vida"],
    [1994, "m", "El rey le\xF3n"],
    [1994, "m", "Forrest Gump"],
    [1995, "m", "Toy Story"],
    [1995, "m", "Jumanji"],
    [1995, "m", "Casper"],
    [1996, "m", "Space Jam"],
    [1996, "m", "Matilda"],
    [1996, "m", "Independence Day"],
    [1997, "m", "Titanic"],
    [1997, "m", "H\xE9rcules"],
    [1998, "m", "Mul\xE1n", "Mulan"],
    [1999, "m", "Toy Story 2"],
    [1999, "m", "Matrix", "The Matrix"],
    [1999, "m", "Tarz\xE1n", "Tarzan"],
    [1999, "m", "Stuart Little"],
    // Años 2000
    [2e3, "s", "Digimon", "Digimon Adventure", "Digimon: Digital Monsters"],
    [2e3, "s", "Embrujadas", "Charmed"],
    [2001, "s", "Shin Chan", "Shin-chan"],
    [2001, "s", "Cu\xE9ntame c\xF3mo pas\xF3", "Cu\xE9ntame"],
    [2002, "s", "Detective Conan"],
    [2002, "s", "Yu-Gi-Oh!", "Yu-Gi-Oh"],
    [2002, "s", "Beyblade"],
    [2002, "s", "Hamtaro"],
    [2002, "s", "Bob Esponja", "SpongeBob SquarePants"],
    [2002, "s", "Totally Spies", "Totally Spies!"],
    [2002, "s", "Un paso adelante"],
    [2002, "s", "Smallville"],
    [2003, "s", "One Piece"],
    [2003, "s", "Los Serrano"],
    [2003, "s", "Aqu\xED no hay quien viva"],
    [2003, "s", "Los Lunnis"],
    [2004, "s", "C\xF3digo Lyoko", "Code Lyoko"],
    [2004, "s", "Winx Club", "Las Winx"],
    [2004, "s", "Los padrinos m\xE1gicos", "The Fairly OddParents"],
    [2005, "s", "Pocoy\xF3", "Pocoyo"],
    [2005, "s", "Lost", "Perdidos"],
    [2006, "s", "Avatar: la leyenda de Aang", "Avatar: The Last Airbender"],
    [2006, "s", "Ben 10"],
    [2006, "s", "Hannah Montana"],
    [2007, "s", "Naruto"],
    [2007, "s", "F\xEDsica o qu\xEDmica"],
    [2008, "s", "Phineas y Ferb", "Phineas and Ferb"],
    [2008, "s", "iCarly"],
    [2008, "s", "Los magos de Waverly Place", "Wizards of Waverly Place"],
    [2008, "s", "Hora de aventuras", "Adventure Time"],
    [2001, "m", "Harry Potter y la piedra filosofal"],
    [2001, "m", "Shrek"],
    [2001, "m", "Monstruos, S.A.", "Monstruos S.A."],
    [2001, "m", "El se\xF1or de los anillos: la comunidad del anillo"],
    [2001, "m", "El viaje de Chihiro"],
    [2002, "m", "Ice Age: la edad de hielo", "Ice Age"],
    [2002, "m", "Lilo y Stitch", "Lilo & Stitch"],
    [2002, "m", "Spider-Man"],
    [2003, "m", "Buscando a Nemo"],
    [2003, "m", "Piratas del Caribe: la maldici\xF3n de la Perla Negra"],
    [2004, "m", "Los Incre\xEDbles"],
    [2005, "m", "Madagascar"],
    [2006, "m", "Cars"],
    [2006, "m", "High School Musical"],
    [2007, "m", "Ratatouille"],
    [2008, "m", "WALL\xB7E", "Wall-E"],
    [2008, "m", "Kung Fu Panda"],
    [2008, "m", "Crep\xFAsculo", "Twilight"],
    [2009, "m", "Up"],
    // Años 2010
    [2010, "s", "Violetta"],
    [2011, "s", "Gumball", "El asombroso mundo de Gumball"],
    [2012, "s", "Peppa Pig"],
    [2013, "s", "Patrulla Canina", "PAW Patrol"],
    [2014, "s", "Steven Universe"],
    [2015, "s", "Prodigiosa: las aventuras de Ladybug", "Miraculous"],
    [2016, "s", "Stranger Things"],
    [2019, "s", "Bluey"],
    [2010, "m", "Toy Story 3"],
    [2010, "m", "Gru, mi villano favorito", "Mi villano favorito"],
    [2013, "m", "Frozen", "Frozen: el reino del hielo"],
    [2015, "m", "Del rev\xE9s", "Inside Out"],
    [2016, "m", "Vaiana", "Moana"],
    [2017, "m", "Coco"]
  ];
  var PRESCHOOL = /^(barrio sesamo|teletubbies|los lunnis|pocoyo|peppa pig|patrulla canina|bluey|los fraguel|david el gnomo)$/;
  var FROM = 4;
  var TO = 15;
  function birthYears(profile) {
    const f = S.profile(profile.id) || profile;
    if (f.born) return [+f.born];
    return (f.members && f.members.length ? f.members : f.traktUse || []).map((id) => S.profile(id)).filter((p) => p && p.born).map((p) => +p.born);
  }
  function windowText(years) {
    if (!years.length) return "";
    const a = Math.min.apply(null, years) + FROM;
    const b = Math.max.apply(null, years) + TO;
    return a + "\u2013" + b;
  }
  var KIDISH = /anima|famil|infantil|kids|child|niñ|aventura|adventure|fantas|comedia|comedy|ciencia ficci|sci-fi|science fiction/i;
  function nostalgia(profile, all) {
    const years = birthYears(profile);
    if (!years.length) return [];
    const inWin = (y, extra2) => years.some((b) => y + (extra2 || 0) >= b + FROM && y <= b + TO);
    const idx = {};
    all.forEach((i) => {
      const n = norm4(i.title);
      (idx[n] = idx[n] || []).push(i);
    });
    const find = (kind, names) => {
      for (const nm of names) {
        const n = norm4(nm);
        const hit = (idx[n] || []).filter((i) => i.kind === kind)[0];
        if (hit) return hit;
      }
      for (const nm of names) {
        const n = norm4(nm);
        if (n.length < 7) continue;
        const hit = all.filter((i) => i.kind === kind && norm4(i.title).indexOf(n + " ") === 0)[0];
        if (hit) return hit;
      }
      return null;
    };
    const out = [];
    const seen = {};
    const add2 = (i) => {
      if (i && !seen[i.key]) {
        seen[i.key] = 1;
        out.push(i);
      }
    };
    LIST.filter((e) => PRESCHOOL.test(norm4(e[2])) ? years.some((b) => e[0] + 4 >= b + 1 && e[0] <= b + 7) : inWin(e[0], e[1] === "s" ? 6 : 0)).sort((a, b) => a[0] - b[0]).forEach((e) => add2(find(e[1] === "s" ? "series" : "movie", e.slice(2))));
    const curated = out.length;
    const extra = all.filter((i) => !seen[i.key] && i.year && (i.rating || 0) >= 6.5 && (i.kind === "movie" ? inWin(i.year) : inWin(i.year, 4)) && (i.genres || []).some((g) => KIDISH.test(g))).sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, Math.max(20, 60 - curated));
    extra.forEach(add2);
    return out;
  }

  // src/es.js
  var KEY5 = "mc.es";
  var cache = load(KEY5, {});
  function put2(k, v) {
    cache[k] = v;
    const keys = Object.keys(cache);
    if (keys.length > 400) keys.slice(0, keys.length - 400).forEach((x) => delete cache[x]);
    save(KEY5, cache);
  }
  var EN = /\b(the|and|with|his|her|their|when|who|after|from|into|must)\b/gi;
  var looksEnglish = (t) => (String(t || "").match(EN) || []).length >= 3;
  function fromTmdb(item, tmdbId) {
    return __async(this, null, function* () {
      if (!hasTmdb() || !tmdbId) return null;
      const d = yield tmdb("/" + (item.kind === "movie" ? "movie" : "tv") + "/" + tmdbId, "language=es-ES");
      return d && d.overview ? { overview: d.overview, spain: true } : null;
    });
  }
  function overview(item, serverText, tmdbId) {
    return __async(this, null, function* () {
      const k = item.key;
      if (cache[k] !== void 0) return cache[k] || null;
      let r = null;
      let failed = false;
      try {
        r = yield fromTmdb(item, tmdbId || item.tmdb);
      } catch (e) {
        failed = true;
      }
      if (!r) {
        try {
          r = yield translation(Object.assign({}, item, { tmdb: tmdbId || item.tmdb }));
        } catch (e) {
          failed = true;
        }
      }
      if (!r && failed) return null;
      const use = r && r.overview && (r.spain || !serverText || looksEnglish(serverText)) ? r.overview : "";
      put2(k, use);
      return use || null;
    });
  }
  function episodes(item, season, tmdbId) {
    return __async(this, null, function* () {
      const k = item.key + ":s" + season;
      if (cache[k] !== void 0) return cache[k] || {};
      const out = {};
      try {
        if (hasTmdb() && (tmdbId || item.tmdb)) {
          const d = yield tmdb("/tv/" + (tmdbId || item.tmdb) + "/season/" + season, "language=es-ES");
          (d && d.episodes || []).forEach((e) => {
            if (e.overview) out[e.episode_number] = { title: e.name, overview: e.overview };
          });
        }
        if (!Object.keys(out).length) {
          const t = yield seasonTranslations(Object.assign({}, item, { tmdb: tmdbId || item.tmdb }), season);
          Object.keys(t).forEach((n) => {
            if (t[n].spain) out[n] = t[n];
          });
        }
      } catch (e) {
        return out;
      }
      put2(k, out);
      return out;
    });
  }
  function bio(tmdbId) {
    return __async(this, null, function* () {
      if (!hasTmdb() || !tmdbId) return null;
      const k = "p" + tmdbId;
      if (cache[k] !== void 0) return cache[k] || null;
      let t = "";
      try {
        const d = yield tmdb("/person/" + tmdbId, "language=es-ES");
        t = d && d.biography || "";
      } catch (e) {
      }
      put2(k, t);
      return t || null;
    });
  }

  // src/screens/person.js
  function personCard(p, onClick) {
    const ph = h("div", { class: "person-ph" }, h("span", null, initials(p.name)));
    const pic = h("div", { class: "person-pic" }, ph);
    if (p.img) {
      const img2 = h("img", { alt: "", decoding: "async" });
      img2.onload = () => pic.classList.add("loaded");
      img2.onerror = () => img2.remove();
      img2.src = p.img;
      pic.appendChild(img2);
    }
    return h(
      "div",
      { class: "person-card", f: "per:" + p.id, onclick: onClick },
      pic,
      h("div", { class: "person-name" }, p.name),
      p.role ? h("div", { class: "person-role" }, p.role) : null
    );
  }
  var MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function fmtDate(d) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || "");
    return m ? +m[3] + " de " + MONTHS[+m[2] - 1] + " de " + m[1] : "";
  }
  function age(born, died) {
    const b = Date.parse(born);
    if (!b) return null;
    const e = died ? Date.parse(died) : Date.now();
    return Math.floor((e - b) / (365.25 * 864e5));
  }
  function PersonScreen(profile, person2) {
    let body;
    const s = {
      theme: profile.kids ? "kids" : "adult",
      focusFirst: ".grid [data-f]",
      render() {
        body = h("div", { class: "person-body" }, spinner("Buscando\u2026"));
        load2();
        return h("div", { class: "screen vscroll person-screen" }, body);
      }
    };
    function load2() {
      return __async(this, null, function* () {
        let data;
        let all;
        try {
          [data, all] = yield Promise.all([person(person2), Promise.all([items("movie", null), items("series", null)])]);
        } catch (e) {
          body.innerHTML = "";
          body.appendChild(errorBox("No se pudo cargar: " + e.message, () => {
            body.innerHTML = "";
            body.appendChild(spinner());
            load2();
          }));
          return;
        }
        const byKey = {};
        all[0].concat(all[1]).forEach((i) => byKey[i.key] = i);
        const list = data.keys.map((k) => byKey[k]).filter((i) => i && isAllowed(profile, i));
        const inf = data.info;
        const a = age(inf.born, inf.died);
        const facts = [];
        if (person2.role) facts.push(person2.role === "Direcci\xF3n" ? "Direcci\xF3n" : "Personaje: " + person2.role);
        if (inf.born) facts.push("Naci\xF3 el " + fmtDate(inf.born) + (a != null && !inf.died ? " (" + a + " a\xF1os)" : "") + (inf.place ? " en " + inf.place : ""));
        if (inf.died) facts.push("Muri\xF3 el " + fmtDate(inf.died) + (a != null ? " (" + a + " a\xF1os)" : ""));
        const bioEl = h("p", { class: "person-bio" }, profile.kids ? "" : inf.bio || "");
        const pic = h("div", { class: "person-pic big" }, h("div", { class: "person-ph" }, h("span", null, initials(inf.name))));
        if (inf.img) {
          const img2 = h("img", { alt: "" });
          img2.onload = () => pic.classList.add("loaded");
          img2.onerror = () => img2.remove();
          img2.src = inf.img;
          pic.appendChild(img2);
        }
        const grid = h("div", { class: "grid person-grid" });
        body.innerHTML = "";
        body.appendChild(h(
          "div",
          { class: "person-head" },
          pic,
          h(
            "div",
            { class: "person-info" },
            h("h1", null, inf.name),
            facts.map((f2) => h("div", { class: "muted person-fact" }, f2)),
            bioEl
          )
        ));
        body.appendChild(h("h2", { class: "person-sub" }, icon("person"), list.length ? list.length === 1 ? "1 t\xEDtulo en el servidor" : list.length + " t\xEDtulos en el servidor" : "No hay m\xE1s t\xEDtulos suyos en el servidor"));
        body.appendChild(grid);
        if (list.length) fillGrid(grid, list, (i) => push2(DetailScreen(profile, i)));
        const f = grid.querySelector("[data-f]");
        const act = document.activeElement;
        if (f && (!act || act === document.body || act.getAttribute("data-fid") === "nav-back")) focusEl(f);
        if (!profile.kids) bio(inf.tmdb).then((t) => {
          if (t && document.body.contains(bioEl)) bioEl.textContent = t;
        });
      });
    }
    return s;
  }

  // src/dialog.js
  function supported() {
    return !!(window.AudioContext || window.webkitAudioContext);
  }
  var LEVELS = {
    1: { side: 0.55, low: -5, pres: 5, thr: -28, ratio: 3, gain: 1.5 },
    2: { side: 0.45, low: -6, pres: 6, thr: -32, ratio: 4, gain: 2.6 }
  };
  function attach(video, level, db) {
    const L = LEVELS[level];
    if (!L || !supported()) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const src = ctx.createMediaElementSource(video);
    const split = ctx.createChannelSplitter(2);
    const merge2 = ctx.createChannelMerger(2);
    src.channelCountMode = "explicit";
    const g = (v) => {
      const n = ctx.createGain();
      n.gain.value = v;
      return n;
    };
    const a = (1 + L.side) / 2;
    const b = (1 - L.side) / 2;
    const ll = g(a);
    const rl = g(b);
    const lr = g(b);
    const rr = g(a);
    src.connect(split);
    split.connect(ll, 0);
    split.connect(rl, 1);
    split.connect(lr, 0);
    split.connect(rr, 1);
    ll.connect(merge2, 0, 0);
    rl.connect(merge2, 0, 0);
    lr.connect(merge2, 0, 1);
    rr.connect(merge2, 0, 1);
    const low2 = ctx.createBiquadFilter();
    low2.type = "lowshelf";
    low2.frequency.value = 180;
    low2.gain.value = L.low;
    const pres = ctx.createBiquadFilter();
    pres.type = "peaking";
    pres.frequency.value = 2600;
    pres.Q.value = 0.9;
    pres.gain.value = L.pres;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = L.thr;
    comp.ratio.value = L.ratio;
    comp.knee.value = 12;
    comp.attack.value = 0.01;
    comp.release.value = 0.25;
    const gainFor = (d) => level === 2 && d ? Math.pow(10, d / 20) : L.gain;
    const vol = g(gainFor(db));
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -2;
    lim.ratio.value = 20;
    lim.knee.value = 0;
    lim.attack.value = 2e-3;
    lim.release.value = 0.1;
    merge2.connect(low2);
    low2.connect(pres);
    pres.connect(comp);
    comp.connect(vol);
    vol.connect(lim);
    lim.connect(ctx.destination);
    const wake = () => {
      if (ctx.state === "suspended" && ctx.resume) ctx.resume();
    };
    video.addEventListener("play", wake);
    wake();
    return {
      ctx,
      // Cambiar la ampliación sin cortar el sonido
      setBoost(d) {
        try {
          vol.gain.setTargetAtTime(gainFor(d), ctx.currentTime, 0.05);
        } catch (e) {
          vol.gain.value = gainFor(d);
        }
      },
      close() {
        video.removeEventListener("play", wake);
        try {
          ctx.close();
        } catch (e) {
        }
      }
    };
  }

  // src/saga.js
  var mem3 = {};
  var fold = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  var ROMAN = "(?:i{1,3}|iv|v|vi{1,3}|ix|x)";
  function baseTitle(t) {
    let s = fold(t).replace(/\(\d{4}\)/g, " ").replace(/\s+/g, " ").trim();
    s = s.split(/\s*[:–—]\s*|\s+-\s+/)[0];
    for (let k = 0; k < 2; k++) {
      s = s.replace(new RegExp("\\s+(?:parte|part|chapter|capitulo|cap\\.?|vol\\.?|volumen|episodio)?\\s*(?:\\d{1,2}|" + ROMAN + ")$", "i"), "").trim();
    }
    return s.replace(/[^a-z0-9& ]/g, "").trim();
  }
  var STOP = /^(saga|coleccion|collection|trilogia|trilogy|serie|peliculas|movies|the|la|el|los|las|de|del|y|and|of|a)$/;
  var words = (s) => fold(s).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length >= 3 && !STOP.test(w));
  function fromBoxSets(item) {
    return __async(this, null, function* () {
      const sets = yield boxSets();
      if (!sets.length) return [];
      const tw = words(item.title);
      const cand = sets.filter((b) => words(b.name).some((w) => tw.indexOf(w) >= 0)).slice(0, 6);
      const lists = yield Promise.all(cand.map((b) => boxSetItems(b.id)));
      const out = [];
      lists.forEach((l) => {
        if (l.indexOf(item.key) >= 0) l.forEach((k) => out.push(k));
      });
      return out;
    });
  }
  function fromTmdb2(item, all) {
    return __async(this, null, function* () {
      if (!hasTmdb() || !item.tmdb) return [];
      try {
        const m = yield tmdb("/movie/" + item.tmdb, "language=es-ES");
        const c = m && m.belongs_to_collection;
        if (!c || !c.id) return [];
        const col = yield tmdb("/collection/" + c.id, "language=es-ES");
        const ids = {};
        (col && col.parts || []).forEach((p) => ids[String(p.id)] = 1);
        return all.filter((i) => i.tmdb && ids[String(i.tmdb)]).map((i) => i.key);
      } catch (e) {
        return [];
      }
    });
  }
  function fromTitle(item, all) {
    const b = baseTitle(item.title);
    if (b.length < 3) return [];
    return all.filter((i) => baseTitle(i.title) === b).map((i) => i.key);
  }
  function sagaOf(item) {
    if (!item || item.kind !== "movie") return Promise.resolve([]);
    if (mem3[item.key]) return mem3[item.key];
    mem3[item.key] = (() => __async(null, null, function* () {
      const all = yield items("movie", null);
      const byKey = {};
      all.forEach((i) => byKey[i.key] = i);
      const [a, b] = yield Promise.all([fromBoxSets(item).catch(() => []), fromTmdb2(item, all)]);
      const keys = {};
      a.concat(b, fromTitle(item, all)).forEach((k) => keys[k] = 1);
      keys[item.key] = 1;
      const list = dedupe(Object.keys(keys).map((k) => byKey[k]).filter(Boolean), item.key);
      if (list.length < 2) return [];
      const when2 = (i) => i.premiere || (i.year ? Date.UTC(i.year, 6, 1) : 0);
      return list.sort((x, y) => when2(x) - when2(y) || fold(x.title).localeCompare(fold(y.title)));
    }))().catch(() => []);
    return mem3[item.key];
  }
  function nextInSaga(item, allowed) {
    return __async(this, null, function* () {
      const list = (yield sagaOf(item)).filter((i2) => i2.key === item.key || !allowed || allowed(i2));
      const i = list.findIndex((x) => x.key === item.key);
      return i >= 0 && list[i + 1] ? list[i + 1] : null;
    });
  }
  var root2 = (t) => {
    const w = words(String(t || "").replace(/\(\d{4}\)/g, " "));
    return w.length >= 2 ? w.slice(0, 2).join(" ") : w.length && w[0].length >= 4 ? w[0] : "";
  };
  var sameRoot = (r, t) => {
    if (!r) return false;
    const w = words(String(t || "").replace(/\(\d{4}\)/g, " "));
    return w.slice(0, r.split(" ").length).join(" ") === r;
  };
  var fmem = {};
  function franchiseOf(item) {
    if (!item || item.kind !== "series") return Promise.resolve([]);
    if (fmem[item.key]) return fmem[item.key];
    fmem[item.key] = (() => __async(null, null, function* () {
      const [movies, series] = yield Promise.all([items("movie", null), items("series", null)]);
      const all = series.concat(movies);
      const byKey = {};
      all.forEach((i) => byKey[i.key] = i);
      const keys = {};
      (yield fromBoxSets(item).catch(() => [])).forEach((k) => keys[k] = 1);
      const r = root2(item.title);
      all.forEach((i) => {
        if (sameRoot(r, i.title)) keys[i.key] = 1;
      });
      delete keys[item.key];
      Object.keys(keys).forEach((k) => {
        if (byKey[k] && sameId(byKey[k]) === sameId(item)) delete keys[k];
      });
      const when2 = (i) => i.premiere || (i.year ? Date.UTC(i.year, 6, 1) : 0);
      const list = dedupe(Object.keys(keys).map((k) => byKey[k]).filter(Boolean));
      return list.sort((x, y) => (x.kind === y.kind ? 0 : x.kind === "series" ? -1 : 1) || when2(x) - when2(y) || fold(x.title).localeCompare(fold(y.title)));
    }))().catch(() => []);
    return fmem[item.key];
  }

  // src/upnext.js
  function nextEpisodeOf(item, ep) {
    return seriesInfo(item.id).then((d) => {
      const keys = Object.keys(d.seasons).filter((k) => +k > 0 || String(ep.season) === "0").sort((a, b) => +a - +b);
      const flat = [];
      keys.forEach((k) => d.seasons[k].forEach((e) => flat.push({ e, k })));
      const i = flat.findIndex((x) => String(x.e.id) === String(ep.id));
      const n = i >= 0 ? flat[i + 1] : null;
      return n ? { id: n.e.id, ext: n.e.container_extension, season: +(n.e.season || n.k), num: +n.e.episode_num || 0, title: n.e.title || "" } : null;
    }).catch(() => null);
  }
  function upNext(profile, item, ep) {
    return __async(this, null, function* () {
      if (ep) {
        const n = yield nextEpisodeOf(item, ep);
        if (!n) return null;
        const newSeason = n.season !== ep.season;
        return {
          kind: "ep",
          ep: n,
          title: (newSeason ? "T" + n.season + " \xB7 " : "") + "Episodio " + n.num + (n.title ? ": " + n.title : ""),
          sub: item.title,
          note: newSeason ? "Empieza la temporada " + n.season : ""
        };
      }
      if (item.kind !== "movie") return null;
      const m = yield nextInSaga(item, (i) => isAllowed(profile, i));
      if (!m) return null;
      return { kind: "movie", item: m, title: m.title, sub: m.year ? String(m.year) : "", note: "" };
    });
  }
  function creditsAt(mk, dur, isEp) {
    if (mk && mk.credits && (!dur || mk.credits < dur - 5)) return mk.credits;
    if (!dur) return 0;
    if (isEp) return dur - (dur < 2400 ? 45 : 75);
    return dur - Math.max(150, dur * 0.035);
  }
  var within = (p, ms2, d) => Promise.race([p.catch(() => d), new Promise((r) => setTimeout(() => r(d), ms2))]);

  // src/remote.js
  var ws = null;
  var retry = 0;
  var retryT = null;
  var keepT = null;
  var player = null;
  var progT = null;
  var lastSent = "";
  function setPlayer(p) {
    player = p;
    clearInterval(progT);
    lastSent = "";
    if (p) progT = setInterval(() => report2(false), 5e3);
  }
  function report2(force) {
    if (!player) return;
    let st3 = null;
    try {
      st3 = player.state();
    } catch (e) {
      st3 = null;
    }
    if (!st3) return;
    const k = Math.round(st3.pos / 5) + ":" + st3.paused;
    if (!force && k === lastSent) return;
    lastSent = k;
    reportProgress(st3.pos, st3.paused);
  }
  function doCmd(name, sec) {
    if (!player) return;
    try {
      player.cmd(name, sec);
    } catch (e) {
    }
    setTimeout(() => report2(true), 600);
  }
  function playHere(m) {
    return __async(this, null, function* () {
      const p = S.profile(m.pid) || S.admin() || S.profiles()[0];
      if (!p) return;
      let item = null;
      try {
        item = yield itemByKey(m.key);
      } catch (e) {
        item = null;
      }
      if (!item) return toast("No se encontr\xF3 lo que se envi\xF3");
      toast(item.title + " \xB7 perfil de " + p.name);
      const scr = PlayerScreen(p, item, m.ep || null, +m.t || 0);
      const cur = current();
      if (cur && cur.theme === "player") replace(scr);
      else push2(scr);
    });
  }
  function onMessage(ev) {
    let msg;
    try {
      msg = JSON.parse(ev.data);
    } catch (e) {
      return;
    }
    const t = msg && msg.MessageType;
    const d = msg && msg.Data || {};
    if (t === "ForceKeepAlive") {
      const sec = Math.max(10, (+d || 60) * 0.5);
      clearInterval(keepT);
      keepT = setInterval(() => {
        try {
          ws.send(JSON.stringify({ MessageType: "KeepAlive" }));
        } catch (e) {
        }
      }, sec * 1e3);
      return;
    }
    if (t === "GeneralCommand" && d.Name === "DisplayMessage") {
      const a = d.Arguments || {};
      if (a.Header !== "MiCine") return;
      let m;
      try {
        m = JSON.parse(a.Text);
      } catch (e) {
        return;
      }
      if (m.cmd === "play") playHere(m);
      return;
    }
    if (t === "Playstate") {
      const c = d.Command;
      if (c === "Pause") doCmd("pause");
      else if (c === "Unpause") doCmd("play");
      else if (c === "PlayPause") doCmd("toggle");
      else if (c === "Stop") doCmd("stop");
      else if (c === "Seek") doCmd("seek", (d.SeekPositionTicks || 0) / 1e7);
    }
  }
  function connect() {
    clearTimeout(retryT);
    if (ws && (ws.readyState === 0 || ws.readyState === 1)) return;
    const url = remoteSocketUrl();
    if (!url || typeof WebSocket === "undefined") return;
    try {
      ws = new WebSocket(url);
    } catch (e) {
      ws = null;
      return;
    }
    ws.onopen = () => {
      retry = 0;
      remoteCapabilities().catch(() => {
      });
    };
    ws.onmessage = onMessage;
    ws.onclose = () => {
      clearInterval(keepT);
      ws = null;
      retry = Math.min(retry + 1, 8);
      retryT = setTimeout(connect, Math.min(12e4, 2e3 * Math.pow(2, retry - 1)));
    };
    ws.onerror = () => {
      try {
        ws.close();
      } catch (e) {
      }
    };
  }
  var started = false;
  function start2() {
    if (started) return connect();
    started = true;
    if (linked()) {
      devices().then((l) => {
        const me = l.filter((d) => d.me)[0];
        if (me && me.name) save("mc.devlabel", me.name);
      }).catch(() => {
      });
    }
    connect();
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) connect();
    });
  }

  // src/screens/player.js
  function describe2(item, ep, info2) {
    const o = { titulo: item.title + (ep ? " T" + ep.season + "E" + ep.num : ""), id: ep && ep.id || item.id };
    if (info2) {
      o.convertido = !!info2.transcoding;
      if (info2.audio) o.audio = [info2.audio.Codec, info2.audio.Language, info2.audio.Title || info2.audio.DisplayTitle, info2.audio.Channels ? info2.audio.Channels + "ch" : ""].filter(Boolean).join(" ");
      if (info2.video) o.video = [info2.video.Codec, info2.video.Width ? info2.video.Width + "x" + info2.video.Height : "", info2.video.BitDepth ? info2.video.BitDepth + "bit" : "", info2.video.VideoRange || ""].filter(Boolean).join(" ");
      if (info2.choice && info2.choice.audios) o.pistas = info2.choice.audios.map((a) => a.Index + ":" + [a.Codec, a.Language, a.Title || a.DisplayTitle].filter(Boolean).join(" ")).join(" | ");
      if (info2.bitrate) o.mbps = Math.round(info2.bitrate / 1e5) / 10;
      if (info2.url) o.url = String(info2.url).replace(/^https?:\/\/[^/]+/i, "").slice(0, 200);
    }
    return o;
  }
  function PlayerScreen(profile, item, ep, startAt, pick, more) {
    if (window.AndroidApp && window.AndroidApp.nativePlayer && window.AndroidApp.nativePlayer()) {
      return named(NativePlayer(profile, item, ep, startAt, pick, more));
    }
    return named(HtmlPlayer(profile, item, ep, startAt, pick));
    function named(s) {
      if (s) s.logName = "Viendo " + item.title + " \xB7 perfil " + profile.name;
      return s;
    }
  }
  function playOpts(profile, item, pick) {
    return { pref: Object.assign(prefs(profile), titlePick(profile, item) || {}), pick: pick || null, maxBitrate: maxBitrate() };
  }
  function langOptions(ch) {
    if (!ch) return [];
    const out = [];
    if (ch.audios.length > 1) ch.audios.forEach((a) => out.push({ kind: "a", idx: a.Index, label: "Audio: " + label(a), on: ch.audio && ch.audio.Index === a.Index }));
    if (ch.subs.length) {
      out.push({ kind: "s", idx: -1, label: "Subt\xEDtulos: Sin subt\xEDtulos", on: !ch.sub });
      ch.subs.forEach((x) => out.push({ kind: "s", idx: x.Index, label: "Subt\xEDtulos: " + label(x), on: ch.sub && ch.sub.Index === x.Index }));
    }
    return out;
  }
  function rememberPick(profile, item, ch, o) {
    const prev = titlePick(profile, item) || {};
    if (o.kind === "a") {
      const a = ch.audios.filter((x) => x.Index === o.idx)[0];
      setTitlePick(profile, item, { audio: a ? langOf(a) : prev.audio, subs: prev.subs });
      return { a: o.idx };
    }
    const sb = o.idx < 0 ? null : ch.subs.filter((x) => x.Index === o.idx)[0];
    const subsPref = !sb ? "off" : sb.IsForced || /forz|forced/i.test((sb.Title || "") + (sb.DisplayTitle || "")) ? "auto" : langOf(sb);
    setTitlePick(profile, item, { audio: prev.audio || (ch.audio ? langOf(ch.audio) : void 0), subs: subsPref });
    return { a: ch.audio ? ch.audio.Index : null, s: o.idx };
  }
  function rememberTracks(profile, item, r, p) {
    const ch = r.choice;
    if (!ch) return;
    const a = p.aPos >= 0 ? r.tracks.audio[p.aPos] : null;
    const sb = p.sPos >= 0 ? r.tracks.subtitles[p.sPos] : null;
    const aS = a ? ch.audios.filter((x) => x.Index === a.idx)[0] : ch.audio;
    const sS = sb ? ch.subs.filter((x) => x.Index === sb.idx)[0] : null;
    const subsPref = !sS ? "off" : sS.IsForced || /forz|forced/i.test((sS.Title || "") + (sS.DisplayTitle || "")) ? "auto" : langOf(sS);
    setTitlePick(profile, item, { audio: aS ? langOf(aS) : void 0, subs: subsPref });
  }
  function NativePlayer(profile, item, ep, startAt, pick, more) {
    const what = (i) => describe2(item, ep, i);
    const playNext = (nx, say) => {
      if (!gone) playNextFor(profile, item)(nx, say);
    };
    const forceTx = !!(more && more.forceTranscode);
    let ch = null;
    let info2 = null;
    let opts = [];
    const trakt = scrobbler(profile, item, ep);
    let nextEp = null;
    let next = null;
    let launched = false;
    let gone = false;
    let msg;
    function save2(t, d, ended) {
      const prev = S.progress(profile.id)[item.key] || {};
      const seen = prev.seen || {};
      if (ended || d && t / d > 0.93) {
        finished(profile, item, ep);
        if (ep) seen[ep.id] = 1;
        if (ep && nextEp) S.setProgress(profile.id, item.key, { item, ep: nextEp, t: 0, d: 0, ts: Date.now(), seen });
        else S.setProgress(profile.id, item.key, null);
        return true;
      }
      if (d && t >= 15) S.setProgress(profile.id, item.key, { item, ep: ep || null, t, d, ts: Date.now(), seen });
      return false;
    }
    const s = {
      theme: "player",
      render() {
        msg = h("div", { class: "p-msg show" }, "Abriendo el reproductor\u2026");
        return h("div", { class: "player" }, msg);
      },
      onShow() {
        if (launched) return;
        launched = true;
        const prev = S.progress(profile.id)[item.key];
        if (trakt) trakt.start(prev && prev.d && startAt ? startAt / prev.d * 100 : 0);
        const sub = ep ? "Temporada " + ep.season + " \xB7 Episodio " + ep.num + (ep.title ? " \xB7 " + ep.title : "") : "";
        const extras = Promise.all([within(markers(item, ep), 5e3, {}), within(upNext(profile, item, ep), 2500, null)]);
        Promise.all([playUrl(item, ep, startAt || 0, true, Object.assign(playOpts(profile, item, pick), { forceTranscode: forceTx })), extras]).then(
          ([r, [mk, nx]]) => {
            next = nx;
            if (nx && nx.kind === "ep") nextEp = nx.ep;
            if (gone) return;
            ch = r.choice;
            opts = langOptions(ch);
            const A2 = window.AndroidApp;
            info2 = r;
            info2.cap = maxBitrate();
            info("Abriendo en Android: " + item.title, what(r));
            const canQ = "video" in r;
            const qi = QUALITY.map((q) => q[0]).indexOf(quality());
            if (A2.playEx) A2.playEx(JSON.stringify({
              url: r.url,
              start: startAt || 0,
              title: item.title,
              sub,
              subs: r.subUrl || "",
              opts: opts.map((o) => (o.on ? "\u2713 " : "    ") + o.label),
              voice: voice(),
              boost: boost(),
              boostMax: BOOST_MAX,
              auto: canQ && isAuto(),
              info: canQ ? streamInfo(r) : "",
              matchRate: matchRate(),
              capsText: capsText(),
              // Reproductor antiguo: si no puede con el archivo, vuelve y se pide adaptado (una sola vez)
              retry: !forceTx && !r.transcoding,
              // Reproductor nuevo: pistas del archivo para cambiarlas al momento
              direct: !!r.tracks,
              audio: r.tracks ? r.tracks.audio : null,
              subtitles: r.tracks ? r.tracks.subtitles : null,
              aPos: r.tracks ? r.tracks.aPos : -1,
              sPos: r.tracks ? r.tracks.sPos : -2,
              qopts: canQ ? QUALITY.map((q) => q[1] + (q[0] === "auto" && info2.cap ? " (ahora " + qualityLabel(info2.cap) + ")" : "")) : null,
              qcur: qi,
              intro: mk && mk.intro ? mk.intro : null,
              credits: mk && mk.credits ? mk.credits : -1,
              next: nx ? { kind: nx.kind, title: nx.title, sub: nx.sub, note: nx.note, auto: nx.kind === "ep" && !!(mk && mk.real) } : null
            }));
            else A2.play(r.url, startAt || 0, item.title, sub);
            if (A2.playerCmd && A2.playerState) setPlayer({
              state: () => {
                try {
                  return JSON.parse(A2.playerState() || "null");
                } catch (e) {
                  return null;
                }
              },
              cmd: (c, sec) => A2.playerCmd(JSON.stringify({ c, sec: sec || 0 }))
            });
          },
          (e) => {
            error("No se pudo abrir el v\xEDdeo (Android): " + e.message, what());
            msg.textContent = "No se pudo abrir el v\xEDdeo: " + e.message;
            setTimeout(() => {
              if (!gone) back();
            }, 2500);
          }
        );
      },
      onNativeDone(pos, dur, ended, choice, x) {
        setPlayer(null);
        if (gone) return;
        stopped(pos);
        x = x || {};
        if (x.error) error("El reproductor de Android fall\xF3: " + x.error + (x.fallback && !forceTx ? " (se pide adaptado)" : ""), what(info2));
        if (x.voice != null) setVoice(+x.voice || 0);
        if (x.boost != null) setBoost(x.boost);
        const again = (m) => {
          save2(pos, dur, false);
          msg.textContent = m;
          setTimeout(() => {
            if (!gone) replace(PlayerScreen(profile, item, ep, pos, pick));
          }, 300);
        };
        if (x.quality != null && QUALITY[x.quality]) {
          setQuality(QUALITY[x.quality][0]);
          return again("Cambiando la calidad\u2026");
        }
        if (x.lower && info2 && stepDown(info2.bitrate)) return again("Bajando la calidad a " + qualityLabel(maxBitrate()) + "\u2026");
        if ((x.fallback || x.error && /^MediaPlayer/.test(x.error) && !(info2 && info2.transcoding)) && !forceTx) {
          save2(pos, dur, false);
          msg.textContent = "Pidiendo una versi\xF3n adaptada a este aparato\u2026";
          setTimeout(() => {
            if (!gone) replace(PlayerScreen(profile, item, ep, pos || startAt, pick, { forceTranscode: true }));
          }, 300);
          return;
        }
        if (x.pick && info2 && info2.tracks) rememberTracks(profile, item, info2, x.pick);
        if (choice != null && choice >= 0 && opts[choice] && ch) {
          save2(pos, dur, false);
          const np = rememberPick(profile, item, ch, opts[choice]);
          msg.textContent = "Cambiando el idioma\u2026";
          setTimeout(() => {
            if (!gone) replace(PlayerScreen(profile, item, ep, pos, np));
          }, 300);
          return;
        }
        if (x.next && next) {
          save2(pos, dur, true);
          if (trakt) trakt.stop(100);
          return playNext(next, (m) => msg.textContent = m);
        }
        const finished2 = save2(pos, dur, ended);
        if (trakt) trakt.stop(finished2 ? 100 : dur ? pos / dur * 100 : 0);
        if (ended && next && next.kind === "ep") playNext(next, (m) => msg.textContent = m);
        else back();
      },
      onKey(e) {
        if (e.keyCode === KEY3.BACK || e.keyCode === KEY3.ESC) back();
        return true;
      },
      destroy() {
        gone = true;
        setPlayer(null);
      }
    };
    return s;
  }
  function playNextFor(profile, item) {
    return (nx, say) => {
      say(nx.kind === "ep" ? nx.note ? nx.note + "\u2026" : "Siguiente episodio\u2026" : "Siguiente pel\xEDcula de la saga\u2026");
      setTimeout(() => {
        if (nx.kind === "ep") return replace(PlayerScreen(profile, item, nx.ep, 0));
        const pr = S.progress(profile.id)[nx.item.key];
        replace(PlayerScreen(profile, nx.item, null, pr && pr.t && !pr.ep ? pr.t : 0));
      }, 900);
    };
  }
  function HtmlPlayer(profile, item, ep, startAt, pick) {
    const what = (i) => describe2(item, ep, i);
    let ch = null;
    let cues = null;
    let subEl, langBtn, voiceBtn, qualBtn, playBtn;
    let info2 = null;
    let audio = null;
    let voiceOff = false;
    let played = false;
    let lastSeekAt = 0;
    let stalls = [];
    let stallT = null;
    let lowering = false;
    let endEl;
    let video, overlay, bar2, track, thumb, seekLbl, timeEl, durEl, stateEl, msgEl, hideT, saveT, seekT;
    let dragging = false;
    let onWinMove = null;
    let onWinUp = null;
    let lastKey2 = 0;
    let lastKeyAt = 0;
    let streak = 0;
    let pendingSeek = null;
    let ended = false;
    let gone = false;
    let nextEp = null;
    let mk = {};
    let next = null;
    let skipEl, nextEl, nextGo, nextStay;
    let skipShown = false, introClosed = false, cardShown = false, cardClosed = false, sel = 0, countdownEnd = 0;
    const trakt = scrobbler(profile, item, ep);
    const pct = () => video && video.duration && isFinite(video.duration) ? video.currentTime / video.duration * 100 : 0;
    const s = {
      theme: "player",
      render() {
        video = h("video", { autoplay: true, preload: "auto" });
        setPlayer({
          state: () => video ? { pos: video.currentTime || 0, dur: video.duration || 0, paused: !!video.paused } : null,
          cmd: (c, sec) => {
            if (gone || !video) return;
            if (c === "pause") video.pause();
            else if (c === "play") video.play();
            else if (c === "toggle") togglePlay();
            else if (c === "seek") {
              video.currentTime = Math.max(0, sec || 0);
              flash();
            } else if (c === "stop") exit();
          }
        });
        const voiceLvl = voice();
        const wantVoice = voiceLvl > 0 && supported();
        playUrl(item, ep, startAt || 0, false, playOpts(profile, item, pick)).then(
          (r) => {
            if (gone) return;
            info2 = r;
            info2.cap = maxBitrate();
            info("Abriendo: " + item.title, what(r));
            if (wantVoice) video.crossOrigin = "anonymous";
            video.src = r.url;
            ch = r.choice;
            if (r.subUrl) {
              fetchText(r.subUrl).then((t) => {
                cues = parseVtt(t);
                drawSub();
              }, (e) => console.warn("Subt\xEDtulos", e && e.message));
            }
            paintButtons();
          },
          (e) => {
            error("No se pudo abrir el v\xEDdeo: " + e.message, what());
            msgEl.textContent = "No se pudo abrir el v\xEDdeo: " + e.message;
            msgEl.classList.add("show");
          }
        );
        bar2 = h("i");
        thumb = h("b", { class: "p-thumb" });
        seekLbl = h("div", { class: "p-seek" });
        track = h("div", { class: "p-bar" }, h("div", { class: "p-bar-in" }, bar2), thumb);
        bindScrub(track);
        timeEl = h("span", { class: "p-now" }, "0:00");
        durEl = h("span", { class: "p-dur" }, "");
        endEl = h("span", { class: "p-end" }, "");
        stateEl = h("div", { class: "p-state" });
        msgEl = h("div", { class: "p-msg" });
        subEl = h("div", { class: "p-subs" });
        const pbtn = (cls, label2, ic, fn, txt2) => h("button", { class: "p-btn " + cls, title: label2, "aria-label": label2, onclick: (e) => {
          e.stopPropagation();
          fn();
          flash();
        } }, icon(ic), txt2 ? h("em", null, txt2) : null);
        playBtn = pbtn("p-play", "Pausa", "pause", () => togglePlay());
        langBtn = h("button", { class: "p-pill", title: "Idioma y subt\xEDtulos", onclick: (e) => {
          e.stopPropagation();
          optionsMenu("lang");
        } }, icon("chat"), h("span", null, "Idioma"));
        voiceBtn = h("button", { class: "p-pill", title: "Voz clara", onclick: (e) => {
          e.stopPropagation();
          optionsMenu("voice");
        } }, icon("voice"), h("span", null, "Voz"));
        qualBtn = h("button", { class: "p-pill", title: "Calidad", onclick: (e) => {
          e.stopPropagation();
          optionsMenu("quality");
        } }, icon("hd"), h("span", null, "Calidad"));
        overlay = h(
          "div",
          { class: "p-overlay show" },
          h(
            "div",
            { class: "p-top" },
            h("button", { class: "p-btn p-back", title: "Salir", "aria-label": "Salir", onclick: (e) => {
              e.stopPropagation();
              exit();
            } }, icon("back")),
            h(
              "div",
              { class: "p-titles" },
              h("div", { class: "p-title" }, item.title),
              ep ? h("div", { class: "p-sub" }, "Temporada " + ep.season + " \xB7 Episodio " + ep.num + (ep.title ? " \xB7 " + ep.title : "")) : null
            )
          ),
          h(
            "div",
            { class: "p-bottom" },
            h("div", { class: "p-times" }, timeEl, h("span", { class: "p-right-times" }, endEl, durEl)),
            track,
            h(
              "div",
              { class: "p-row" },
              h(
                "div",
                { class: "p-left" },
                pbtn("p-rw", "Atr\xE1s 10 segundos", "replay", () => seekBy(-10), "10"),
                playBtn,
                pbtn("p-ff", "Adelante 30 segundos", "replay", () => seekBy(30), "30")
              ),
              h("div", { class: "p-right" }, langBtn, voiceBtn, qualBtn)
            ),
            h("div", { class: "p-help" }, "OK pausa  \xB7  \u25C0 \u25B6 saltar (mant\xE9n pulsado: m\xE1s r\xE1pido)  \xB7  \u25BC idioma, voz y calidad  \xB7  Atr\xE1s salir")
          )
        );
        const spin = h("div", { class: "p-spin" }, h("div", { class: "spin" }));
        video.addEventListener("loadedmetadata", () => {
          if (startAt && startAt > 5 && startAt < video.duration - 10) video.currentTime = startAt;
        });
        video.addEventListener("timeupdate", () => {
          draw();
          drawSub();
          drawNext();
        });
        video.addEventListener("seeking", () => {
          lastSeekAt = Date.now();
        });
        video.addEventListener("waiting", () => {
          spin.classList.add("show");
          stalled();
        });
        video.addEventListener("playing", () => {
          spin.classList.remove("show");
          stateEl.innerHTML = "";
          flash();
          paintPlay();
          clearTimeout(stallT);
          if (!played) {
            played = true;
            if (wantVoice && video.crossOrigin && !audio) {
              try {
                audio = attach(video, voiceLvl, boostDb(boost()));
              } catch (e) {
                console.warn("Voz clara", e && e.message);
              }
            }
          }
          if (trakt) trakt.start(pct());
        });
        video.addEventListener("canplay", () => spin.classList.remove("show"));
        video.addEventListener("pause", () => {
          if (trakt && !gone) trakt.pause(pct());
          paintPlay();
          stateEl.innerHTML = "";
          stateEl.appendChild(icon("play", "big"));
          showOverlay(true);
        });
        video.addEventListener("ended", onEnded);
        video.addEventListener("error", () => {
          spin.classList.remove("show");
          if (video.crossOrigin && !played && info2) {
            video.removeAttribute("crossorigin");
            video.src = info2.url;
            voiceOff = true;
            toast("\xABVoz clara\xBB no funciona con este servidor en esta tele: se oye normal");
            return;
          }
          const me = video.error;
          error("La tele no pudo reproducir el v\xEDdeo" + (me ? " (c\xF3digo " + me.code + (me.message ? ": " + me.message : "") + ")" : ""), what(info2));
          msgEl.textContent = "No se pudo reproducir este t\xEDtulo. Puede que el servidor no responda o que el formato no sea compatible con esta tele.";
          msgEl.classList.add("show");
        });
        video.addEventListener("click", () => {
          if (!overlay.classList.contains("show")) flash();
          else togglePlay();
        });
        spin.classList.add("show");
        saveT = setInterval(saveProgress, 1e4);
        skipEl = h("button", { class: "p-skip", f: "p-skip", onclick: (e) => {
          e.stopPropagation();
          skipIntro();
        } }, "Saltar intro  \u203A");
        nextEl = h("div", { class: "p-next" });
        markers(item, ep).then((m) => {
          mk = m || {};
        });
        upNext(profile, item, ep).then((n) => {
          if (gone || !n) return;
          next = n;
          if (n.kind === "ep") nextEp = n.ep;
          buildNext();
        });
        const root3 = h("div", { class: "player" }, video, spin, stateEl, seekLbl, overlay, subEl, skipEl, nextEl, msgEl);
        let lastMove = 0;
        root3.addEventListener("mousemove", () => {
          const now = Date.now();
          if (now - lastMove > 250) {
            lastMove = now;
            if (!dragging) flash();
          }
        });
        return root3;
      },
      onKey(e) {
        const k = e.keyCode;
        const isBack = k === KEY3.BACK || k === KEY3.ESC || k === KEY3.BACKSPACE;
        if (cardShown) {
          if (k === KEY3.ENTER) {
            if (sel === 0) goNext();
            else closeCard();
            return true;
          }
          if (k === KEY3.LEFT || k === KEY3.RIGHT) {
            sel = k === KEY3.LEFT ? 0 : 1;
            countdownEnd = 0;
            paintNext();
            return true;
          }
          if (isBack) {
            if (ended) exit();
            else closeCard();
            return true;
          }
        } else if (skipShown) {
          if (k === KEY3.ENTER) {
            skipIntro();
            return true;
          }
          if (isBack) {
            introClosed = true;
            showSkip(false);
            return true;
          }
        }
        if (isBack || k === KEY3.STOP) {
          exit();
          return true;
        }
        if (k === KEY3.ENTER || k === KEY3.PLAYPAUSE) {
          togglePlay();
          return true;
        }
        if (k === KEY3.PLAY) {
          video.play();
          return true;
        }
        if (k === KEY3.PAUSE) {
          video.pause();
          return true;
        }
        if (k === KEY3.LEFT || k === KEY3.RW) {
          seekBy(accel(k, -10));
          return true;
        }
        if (k === KEY3.RIGHT || k === KEY3.FF) {
          seekBy(accel(k, 30));
          return true;
        }
        if (k === KEY3.DOWN && overlay.classList.contains("show")) {
          optionsMenu();
          return true;
        }
        if (k === KEY3.UP || k === KEY3.DOWN) {
          flash();
          return true;
        }
        return true;
      },
      destroy() {
        setPlayer(null);
        saveProgress();
        if (trakt && !ended) trakt.stop(pct());
        stopped(video ? video.currentTime : 0);
        gone = true;
        if (onWinMove) window.removeEventListener("mousemove", onWinMove);
        if (onWinUp) window.removeEventListener("mouseup", onWinUp);
        clearInterval(saveT);
        clearTimeout(hideT);
        clearTimeout(seekT);
        clearTimeout(stallT);
        if (audio) audio.close();
        try {
          video.pause();
          video.removeAttribute("src");
          video.load();
        } catch (e) {
        }
      }
    };
    function exit() {
      back();
    }
    let lastSub = "";
    function drawSub() {
      if (!cues || !video) return;
      const t = cueAt(cues, video.currentTime * 1e3);
      if (t === lastSub) return;
      lastSub = t;
      subEl.innerHTML = "";
      t.split("\n").forEach((l) => subEl.appendChild(h("span", null, l)));
    }
    function paintPlay() {
      if (!playBtn) return;
      playBtn.innerHTML = "";
      playBtn.appendChild(icon(video.paused ? "play" : "pause"));
      playBtn.title = video.paused ? "Continuar" : "Pausa";
      playBtn.setAttribute("aria-label", playBtn.title);
    }
    function paintButtons() {
      langBtn.style.display = langOptions(ch).length ? "" : "none";
      voiceBtn.classList.toggle("on", voice() > 0 && !voiceOff);
      voiceBtn.style.display = supported() ? "" : "none";
      qualBtn.style.display = info2 && "video" in info2 ? "" : "none";
      qualBtn.classList.toggle("on", !!(info2 && info2.cap));
    }
    function reopen(np) {
      saveProgress();
      replace(PlayerScreen(profile, item, ep, video.currentTime, np === void 0 ? pick : np));
    }
    function stalled() {
      if (!played || Date.now() - lastSeekAt < 4e3) return;
      const now = Date.now();
      stalls = stalls.filter((t) => now - t < 12e4).concat([now]);
      if (stalls.length >= 3) return lower();
      clearTimeout(stallT);
      stallT = setTimeout(lower, 8e3);
    }
    function lower() {
      if (lowering || gone || !isAuto() || !info2 || !("video" in info2)) return;
      if (!stepDown(info2.bitrate)) return;
      lowering = true;
      msgEl.textContent = "La conexi\xF3n va lenta: bajo la calidad a " + qualityLabel(maxBitrate()) + " para que no se pare\u2026";
      msgEl.classList.add("show");
      setTimeout(() => {
        if (!gone) reopen();
      }, 1500);
    }
    function optionsMenu(focusSec) {
      showOverlay(true);
      const opts = langOptions(ch);
      const langBtnFor = (o) => h("button", { class: "chip" + (o.on ? " on" : ""), f: "lg-" + o.kind + o.idx, onclick: () => {
        closeModal();
        if (o.on) return flash();
        reopen(rememberPick(profile, item, ch, o));
      } }, (o.on ? "\u2713 " : "") + o.label.replace(/^[^:]+: /, ""));
      const au = opts.filter((o) => o.kind === "a");
      const sb = opts.filter((o) => o.kind === "s");
      const vNow = voiceOff ? 0 : voice();
      const qNow = quality();
      const out = [h("h2", { class: "modal-title" }, "Opciones")];
      if (au.length) out.push(h("label", null, "Audio"), h("div", { class: "chips wrap" }, au.map(langBtnFor)));
      if (sb.length) out.push(h("label", null, "Subt\xEDtulos"), h("div", { class: "chips wrap" }, sb.map(langBtnFor)));
      if (au.length || sb.length) out.push(h("p", { class: "muted small" }, "El idioma se recuerda para esta " + (ep ? "serie" : "pel\xEDcula") + "."));
      if (supported()) {
        out.push(h("label", null, "Sonido"), h("div", { class: "chips wrap" }, VOICE.map(([v, l]) => h("button", { class: "chip" + (vNow === v ? " on" : ""), f: "vo-" + v, onclick: () => {
          closeModal();
          if (vNow === v) return flash();
          setVoice(v);
          reopen();
        } }, (vNow === v ? "\u2713 " : "") + l))));
        if (vNow === 2) out.push(boostRow());
        out.push(h("p", { class: "muted small" }, (VOICE.filter((x) => x[0] === (vNow || 1))[0] || [])[2] + ". Se guarda en este aparato."));
      }
      if (info2 && "video" in info2) {
        out.push(h("label", null, "Calidad"), h("div", { class: "chips wrap" }, QUALITY.map(([q, l]) => h("button", { class: "chip" + (qNow === q ? " on" : ""), f: "q-" + q, onclick: () => {
          closeModal();
          if (qNow === q && q !== "auto") return flash();
          setQuality(q);
          reopen();
        } }, (qNow === q ? "\u2713 " : "") + l))));
        out.push(h("p", { class: "muted small" }, (qNow === "auto" ? "Autom\xE1tica: empieza con la mejor y, si se para por la conexi\xF3n, baja sola. " : "") + "Ahora: " + streamInfo(info2) + ". Esta tele admite: " + capsText() + "."));
      }
      out.push(h("div", { class: "btns" }, h("button", { class: "btn", f: "op-close", onclick: () => {
        closeModal();
        flash();
      } }, "Cerrar")));
      const first2 = focusSec === "voice" ? '[data-fid^="vo-"].on' : focusSec === "quality" ? '[data-fid^="q-"].on' : ".chip.on";
      openModal(out, { focus: first2, cls: "lang-modal" });
    }
    function boostRow() {
      const lvl = h("span", { class: "boost-lvl" });
      const meter = h("span", { class: "boost-meter" });
      const paint = () => {
        const b = boost();
        lvl.textContent = "Nivel " + b + " de " + BOOST_MAX + " (+" + boostDb(b) + " dB)";
        meter.innerHTML = "";
        for (let i = 1; i <= BOOST_MAX; i++) meter.appendChild(h("i", { class: i <= b ? "on" : "" }));
        minus.classList.toggle("dim", b <= 1);
        plus.classList.toggle("dim", b >= BOOST_MAX);
      };
      const step = (d) => {
        setBoost(boost() + d);
        if (audio && audio.setBoost) audio.setBoost(boostDb(boost()));
        paint();
      };
      const minus = h("button", { class: "chip boost-btn", f: "boost-down", title: "Menos volumen", onclick: () => step(-1) }, "\u2212");
      const plus = h("button", { class: "chip boost-btn", f: "boost-up", title: "M\xE1s volumen", onclick: () => step(1) }, "+");
      paint();
      return h("div", null, h("label", null, "Ampliaci\xF3n del volumen"), h("div", { class: "boost-row" }, minus, meter, lvl, plus));
    }
    function togglePlay() {
      if (video.paused) video.play();
      else video.pause();
    }
    function draw() {
      const d = video.duration || 0;
      const t = pendingSeek != null ? pendingSeek : video.currentTime;
      if (d && isFinite(d)) {
        const w = Math.min(100, t / d * 100) + "%";
        bar2.style.width = w;
        thumb.style.left = w;
        const left = Math.max(0, d - t);
        durEl.textContent = "\u2212" + fmtTime(left);
        const end = new Date(Date.now() + left / (video.playbackRate || 1) * 1e3);
        endEl.textContent = "Termina a las " + end.getHours() + ":" + (end.getMinutes() < 10 ? "0" : "") + end.getMinutes();
      }
      timeEl.textContent = fmtTime(t);
    }
    function showOverlay(stay) {
      overlay.classList.add("show");
      clearTimeout(hideT);
      if (!stay) hideT = setTimeout(() => {
        if (!video.paused) overlay.classList.remove("show");
      }, 3500);
    }
    function flash() {
      showOverlay(false);
    }
    function seekBy(sec) {
      const d = video.duration || 0;
      const base3 = pendingSeek != null ? pendingSeek : video.currentTime;
      pendingSeek = Math.max(0, d ? Math.min(d - 2, base3 + sec) : base3 + sec);
      draw();
      showSeekLabel();
      flash();
      clearTimeout(seekT);
      seekT = setTimeout(() => {
        video.currentTime = pendingSeek;
        pendingSeek = null;
        seekLbl.classList.remove("show");
      }, 700);
    }
    function accel(k, base3) {
      const now = Date.now();
      if (k === lastKey2 && now - lastKeyAt < 450) streak++;
      else streak = 0;
      lastKey2 = k;
      lastKeyAt = now;
      if (!streak) return base3;
      const step = 10 * Math.min(30, 1 + Math.floor(streak / 2));
      return Math.max(Math.abs(base3), step) * (base3 < 0 ? -1 : 1);
    }
    function showSeekLabel() {
      const d = video.duration || 0;
      const t = pendingSeek != null ? pendingSeek : video.currentTime;
      const diff = t - video.currentTime;
      seekLbl.innerHTML = "";
      seekLbl.appendChild(h("div", null, fmtTime(t) + (d && isFinite(d) ? "  /  " + fmtTime(d) : "")));
      seekLbl.appendChild(h("small", null, (diff >= 0 ? "+" : "\u2212") + fmtTime(Math.abs(diff))));
      seekLbl.classList.add("show");
    }
    function bindScrub(el) {
      const at = (x) => {
        const r = el.getBoundingClientRect();
        const d = video.duration || 0;
        if (!d || !isFinite(d) || !r.width) return null;
        return Math.max(0, Math.min(d - 2, (x - r.left) / r.width * d));
      };
      const move2 = (x) => {
        const t = at(x);
        if (t == null) return;
        pendingSeek = t;
        draw();
        showSeekLabel();
      };
      const end = () => {
        if (!dragging) return;
        dragging = false;
        el.classList.remove("drag");
        clearTimeout(seekT);
        if (pendingSeek != null) video.currentTime = pendingSeek;
        pendingSeek = null;
        seekLbl.classList.remove("show");
        flash();
      };
      const start3 = (x) => {
        dragging = true;
        el.classList.add("drag");
        clearTimeout(seekT);
        showOverlay(true);
        move2(x);
      };
      el.addEventListener("mousedown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        start3(e.clientX);
      });
      onWinMove = (e) => {
        if (dragging) move2(e.clientX);
      };
      onWinUp = end;
      window.addEventListener("mousemove", onWinMove);
      window.addEventListener("mouseup", onWinUp);
      el.addEventListener("touchstart", (e) => {
        e.stopPropagation();
        start3(e.touches[0].clientX);
      }, { passive: true });
      el.addEventListener("touchmove", (e) => {
        if (dragging) {
          e.preventDefault();
          move2(e.touches[0].clientX);
        }
      }, { passive: false });
      el.addEventListener("touchend", end);
      el.addEventListener("click", (e) => e.stopPropagation());
    }
    function saveProgress() {
      if (!video || ended) return;
      const t = video.currentTime;
      const d = video.duration;
      if (!d || !isFinite(d) || t < 15) return;
      const prev = S.progress(profile.id)[item.key] || {};
      if (t / d > 0.93) {
        markSeen(prev);
        return;
      }
      S.setProgress(profile.id, item.key, {
        item,
        ep: ep || null,
        t,
        d,
        ts: Date.now(),
        seen: prev.seen || {}
      });
    }
    function markSeen(prev) {
      finished(profile, item, ep);
      const seen = prev.seen || {};
      if (ep) seen[ep.id] = 1;
      if (ep && nextEp) {
        S.setProgress(profile.id, item.key, { item, ep: nextEp, t: 0, d: 0, ts: Date.now(), seen });
      } else if (ep) {
        S.setProgress(profile.id, item.key, null);
      } else {
        S.setProgress(profile.id, item.key, null);
      }
    }
    function showSkip(on) {
      skipShown = on;
      skipEl.classList.toggle("show", on);
    }
    function skipIntro() {
      if (mk.intro) video.currentTime = mk.intro[1];
      showSkip(false);
      flash();
    }
    function buildNext() {
      nextEl.innerHTML = "";
      nextGo = h("button", { class: "p-next-btn", f: "p-next-go", onclick: (e) => {
        e.stopPropagation();
        goNext();
      } });
      nextStay = h("button", { class: "p-next-btn", f: "p-next-stay", onclick: (e) => {
        e.stopPropagation();
        if (ended) exit();
        else closeCard();
      } });
      nextEl.appendChild(h("div", { class: "p-next-head" }, next.kind === "movie" ? "Siguiente de la saga" : "Siguiente episodio"));
      if (next.note) nextEl.appendChild(h("div", { class: "p-next-note" }, next.note));
      nextEl.appendChild(h("div", { class: "p-next-title" }, next.title));
      if (next.sub) nextEl.appendChild(h("div", { class: "p-next-sub" }, next.sub));
      nextEl.appendChild(h("div", { class: "p-next-btns" }, nextGo, nextStay));
      paintNext();
    }
    function paintNext() {
      if (!next || !nextGo) return;
      let go = next.kind === "movie" ? "\u25B6  Ver ahora" : "\u25B6  Siguiente";
      if (countdownEnd) go += " (" + Math.max(0, Math.ceil((countdownEnd - Date.now()) / 1e3)) + ")";
      nextGo.textContent = go;
      nextStay.textContent = ended ? "Salir" : "Ver cr\xE9ditos";
      nextGo.classList.toggle("sel", sel === 0);
      nextStay.classList.toggle("sel", sel === 1);
    }
    function showCard(on) {
      cardShown = on;
      nextEl.classList.toggle("show", on);
      sel = 0;
      countdownEnd = on && next && next.kind === "ep" && mk.real ? Date.now() + 1e4 : 0;
      if (on) showSkip(false);
      paintNext();
    }
    function closeCard() {
      cardClosed = true;
      showCard(false);
      flash();
    }
    function drawNext() {
      if (!video || gone) return;
      const t = video.currentTime;
      const d = video.duration && isFinite(video.duration) ? video.duration : 0;
      const inIntro = !!mk.intro && t >= mk.intro[0] && t < mk.intro[1] - 1.5 && !introClosed && !cardShown;
      if (inIntro !== skipShown) showSkip(inIntro);
      if (introClosed && mk.intro && (t < mk.intro[0] || t >= mk.intro[1])) introClosed = false;
      if (!next) return;
      const at = creditsAt(mk, d, !!ep);
      const inCredits = !!at && t >= at && !cardClosed;
      if (inCredits !== cardShown && !ended) showCard(inCredits);
      if (cardClosed && at && t < at - 5) cardClosed = false;
      if (cardShown) {
        paintNext();
        if (countdownEnd && Date.now() >= countdownEnd) {
          countdownEnd = 0;
          goNext();
        }
      }
    }
    function goNext() {
      if (!next || gone) return;
      if (!ended) {
        if (trakt) trakt.stop(100);
        markSeen(S.progress(profile.id)[item.key] || {});
        ended = true;
      }
      try {
        video.pause();
      } catch (e) {
      }
      msgEl.classList.add("show");
      playNextFor(profile, item)(next, (m) => msgEl.textContent = m);
    }
    function onEnded() {
      if (ended) return;
      if (trakt) trakt.stop(100);
      const prev = S.progress(profile.id)[item.key] || {};
      markSeen(prev);
      ended = true;
      if (next && next.kind === "ep") {
        msgEl.classList.add("show");
        playNextFor(profile, item)(next, (m) => msgEl.textContent = m);
      } else if (next && next.kind === "movie") {
        showCard(true);
        const f = nextEl.querySelector('[data-fid="p-next-go"]');
        if (f) f.focus();
      } else {
        setTimeout(() => {
          if (!gone) back();
        }, 1500);
      }
    }
    return s;
  }

  // src/screens/remoteCtl.js
  var castAvailable = () => canRemote();
  function castModal(profile, item, ep, t) {
    const box = h("div", { class: "list-pick cast-list" }, spinner("Buscando aparatos\u2026"));
    openModal([
      h("h2", { class: "modal-title" }, "Ver en otro aparato"),
      h("p", { class: "muted small" }, (ep ? item.title + " \xB7 T" + ep.season + " E" + ep.num : item.title) + (t > 30 ? " \xB7 desde " + fmtTime(t) : "")),
      box,
      h("div", { class: "btns" }, h("button", { class: "btn", f: "cast-cancel", onclick: () => closeModal() }, "Cancelar"))
    ], { focus: '.cast-list [data-f], [data-fid="cast-cancel"]' });
    remoteTargets().catch(() => []).then((list) => {
      if (!document.body.contains(box)) return;
      box.innerHTML = "";
      list.forEach((tg) => box.appendChild(h("button", { class: "chip list-chip cast-chip", f: "cast-" + tg.id, onclick: () => {
        closeModal();
        remoteSend(tg.id, { cmd: "play", pid: profile.id, key: item.key, ep: ep || null, t: Math.floor(t || 0), from: profile.name }).then(() => push2(RemoteScreen(profile, item, ep, tg)), (e) => toast("No se pudo enviar: " + e.message));
      } }, icon("tv"), h("span", null, tg.name, tg.now ? h("span", { class: "muted small cast-now" }, "Viendo: " + tg.now) : null))));
      if (!box.children.length) {
        box.appendChild(h("p", { class: "muted" }, "No hay ninguna tele con Mi Cine abierta. Enciende la tele, abre Mi Cine y vuelve a probar."));
      }
      const f = box.querySelector("[data-f]");
      if (f) f.focus();
    });
  }
  function RemoteScreen(profile, item, ep, tg) {
    let st3 = null;
    let seen = false;
    let timer = null;
    let titleEl, stateEl, bar2, posEl, durEl, playBtn;
    let lastAt = 0;
    const s = {
      theme: profile.kids ? "kids" : "adult",
      focusFirst: '[data-fid="rc-play"]',
      render() {
        titleEl = h("h2", { class: "rc-title" }, ep ? item.title + " \xB7 T" + ep.season + " E" + ep.num : item.title);
        stateEl = h("p", { class: "muted rc-state" }, "Abriendo en " + tg.name + "\u2026");
        bar2 = h("i", { style: { width: "0%" } });
        posEl = h("span", null, "0:00");
        durEl = h("span", null, "");
        playBtn = h("button", { class: "rc-btn big", f: "rc-play", title: "Pausa / continuar", onclick: () => cmd("PlayPause") }, icon("pause"));
        const el = h(
          "div",
          { class: "screen center remote-ctl" },
          h(
            "div",
            { class: "rc-box" },
            h("div", { class: "rc-where" }, icon("tv"), tg.name),
            item.poster ? h("img", { class: "rc-poster", src: item.poster, alt: "" }) : null,
            titleEl,
            stateEl,
            h("div", { class: "pbar rc-bar" }, bar2),
            h("div", { class: "rc-times muted small" }, posEl, durEl),
            h(
              "div",
              { class: "rc-row" },
              h("button", { class: "rc-btn", f: "rc-back10", title: "Atr\xE1s 10 segundos", onclick: () => seek(-10) }, icon("replay"), h("span", null, "10")),
              playBtn,
              h("button", { class: "rc-btn", f: "rc-fwd30", title: "Adelante 30 segundos", onclick: () => seek(30) }, h("span", null, "+30"))
            ),
            h(
              "div",
              { class: "btns center" },
              h("button", { class: "btn", f: "rc-here", onclick: here }, icon("play"), "Seguir aqu\xED"),
              h("button", { class: "btn", f: "rc-stop", onclick: () => {
                cmd("Stop");
                toast("Parado en " + tg.name);
                back();
              } }, "Parar en la tele")
            )
          )
        );
        poll();
        timer = setInterval(poll, 1500);
        return el;
      },
      destroy() {
        clearInterval(timer);
      }
    };
    function cmd(c, sec) {
      lastAt = Date.now();
      remoteCommand(tg.id, c, sec).catch((e) => toast("No llega a la tele: " + e.message));
      if (st3 && c === "PlayPause") {
        st3.paused = !st3.paused;
        draw();
      }
      setTimeout(poll, 700);
    }
    function seek(d) {
      if (!st3) return;
      st3.pos = Math.max(0, Math.min(st3.dur ? st3.dur - 2 : st3.pos + d, st3.pos + d));
      draw();
      cmd("Seek", st3.pos);
    }
    function here() {
      const pos = st3 ? st3.pos : 0;
      remoteCommand(tg.id, "Stop").catch(() => {
      });
      replace(PlayerScreen(profile, item, ep, Math.max(0, pos - 3)));
    }
    function poll() {
      return __async(this, null, function* () {
        let r;
        try {
          r = yield remoteState(tg.device);
        } catch (e) {
          return;
        }
        if (!document.body.contains(stateEl)) return;
        if (r && r.gone) {
          stateEl.textContent = tg.name + " ya no est\xE1 conectada";
          return;
        }
        if (!r) {
          if (seen) {
            stateEl.textContent = "En " + tg.name + " ya no se est\xE1 viendo nada";
            st3 = null;
            draw();
          }
          return;
        }
        seen = true;
        if (Date.now() - lastAt < 1200 && st3) return;
        st3 = r;
        titleEl.textContent = r.title;
        stateEl.textContent = r.paused ? "En pausa" : "Reproduciendo en " + tg.name;
        draw();
      });
    }
    function draw() {
      if (!st3) return;
      bar2.style.width = (st3.dur ? Math.min(100, st3.pos / st3.dur * 100) : 0) + "%";
      posEl.textContent = fmtTime(st3.pos);
      durEl.textContent = st3.dur ? fmtTime(st3.dur) : "";
      playBtn.innerHTML = "";
      playBtn.appendChild(icon(st3.paused ? "play" : "pause"));
    }
    return s;
  }

  // src/screens/detail.js
  function DetailScreen(profile, item, opts) {
    opts = opts || {};
    let info2 = null;
    let seasons = null;
    let season = null;
    let epBox, seasonBox, actions, plotEl, metaEl, bg, castBox, simBox, sagaBox, moreBox, credEl;
    let sagaKeys = {};
    const epEs = {};
    const s = {
      theme: profile.kids ? "kids" : "adult",
      focusFirst: '[data-fid="play"]',
      render() {
        bg = h("div", { class: "detail-bg" });
        plotEl = h("p", { class: "plot" }, spinner());
        metaEl = h("div", { class: "meta" }, releaseLabel(item, true) ? h("span", { title: "Fecha de estreno" }, (item.premiere ? "Estreno: " : "") + releaseLabel(item, true)) : null, item.rating ? h("span", { class: "star" }, "\u2605 " + item.rating.toFixed(1)) : null);
        actions = h("div", { class: "actions" });
        epBox = h("div", { class: "episodes" });
        seasonBox = h("div", { class: "seasons" });
        drawActions();
        load2();
        return h(
          "div",
          { class: "screen detail vscroll" },
          bg,
          h(
            "div",
            { class: "detail-main" },
            poster(item.poster, item.title, "detail-poster"),
            h(
              "div",
              { class: "detail-info" },
              h("h1", null, item.title),
              metaEl,
              plotEl,
              credEl = h("div", { class: "credits-line" }),
              actions
            )
          ),
          item.kind === "series" ? h("div", { class: "series-box" }, seasonBox, epBox) : null,
          sagaBox = h("div", { class: "detail-rows" }),
          castBox = h("div", { class: "detail-rows" }),
          moreBox = h("div", { class: "detail-rows" }),
          simBox = h("div", { class: "detail-rows" })
        );
      },
      onShow(restoring) {
        if (restoring) {
          const a = document.activeElement;
          const fid = a && a.getAttribute("data-fid");
          drawActions();
          if (seasons) {
            drawSeasons();
            drawEpisodes();
          }
          const t = fid && s.el.querySelector('[data-fid="' + fid + '"]') || s.el.querySelector('[data-fid="play"]');
          if (t) focusEl(t);
        }
      }
    };
    function load2() {
      return __async(this, null, function* () {
        try {
          if (item.kind === "movie") {
            const d = yield movieInfo(item.id);
            info2 = d && d.info || {};
          } else {
            const d = yield seriesInfo(item.id);
            info2 = d.info;
            seasons = d.seasons;
            const keys = Object.keys(seasons).sort((a, b) => +a - +b);
            const prog = progress();
            season = prog && prog.ep && seasons[prog.ep.season] ? String(prog.ep.season) : keys[0];
            drawSeasons();
            drawEpisodes();
          }
        } catch (e) {
          info2 = {};
          plotEl.textContent = "No se pudo cargar la informaci\xF3n (" + e.message + ").";
          return;
        }
        plotEl.textContent = info2.plot || info2.description || "";
        const extra = [];
        if (info2.genre) extra.push(info2.genre);
        if (info2.duration_secs) extra.push(fmtMin(+info2.duration_secs));
        else if (info2.duration) extra.push(info2.duration);
        extra.forEach((t) => metaEl.appendChild(h("span", null, t)));
        if (info2.cast && !profile.kids && !(info2.people && info2.people.length)) plotEl.parentNode.insertBefore(h("p", { class: "cast" }, "Reparto: " + info2.cast), plotEl.nextSibling);
        drawCast();
        drawCredits();
        drawSaga().then(drawMore, drawMore).then(drawSimilar, drawSimilar);
        overview(item, info2.plot || info2.description || "", info2.tmdb).then((t) => {
          if (t && document.body.contains(plotEl)) plotEl.textContent = t;
        });
        if (seasons && !profile.kids) loadEpEs();
        const bd = Array.isArray(info2.backdrop_path) ? info2.backdrop_path[0] : info2.backdrop_path;
        if (bd) bg.style.backgroundImage = 'url("' + bd + '")';
        drawActions();
      });
    }
    function drawCast() {
      const people = info2 && info2.people || [];
      castBox.innerHTML = "";
      if (!people.length) return;
      castBox.appendChild(h(
        "section",
        { class: "row cast-row" },
        h("h2", null, "Reparto"),
        h("div", { class: "hscroll row-items" }, people.map((pp) => personCard(pp, () => push2(PersonScreen(profile, pp)))))
      ));
    }
    function byKeyAll() {
      return __async(this, null, function* () {
        const [movies, series] = yield Promise.all([items("movie", null), items("series", null)]);
        const m = {};
        movies.concat(series).forEach((i) => m[i.key] = i);
        return m;
      });
    }
    const openDetail = (x) => push2(DetailScreen(profile, x));
    function titlesOf(kind, who) {
      return __async(this, null, function* () {
        const keys = kind === "dir" ? (yield person(who)).keys : yield studioKeys(who);
        const by = yield byKeyAll();
        return keys.map((k) => by[k]).filter((i) => i && isAllowed(profile, i));
      });
    }
    function openAll(kind, who) {
      return __async(this, null, function* () {
        let list;
        try {
          list = yield titlesOf(kind, who);
        } catch (e) {
          return toast("No se pudo cargar: " + e.message);
        }
        if (!list.length) return toast("No hay m\xE1s t\xEDtulos de " + who.name);
        push2(ListScreen(profile, (kind === "dir" ? "Dirigido por " : "De ") + who.name, list, openDetail, { natural: true, naturalLabel: "M\xE1s recientes" }));
      });
    }
    function drawCredits() {
      credEl.innerHTML = "";
      if (profile.kids) return;
      const dirs = info2 && info2.directors || [];
      const studs = info2 && info2.studios || [];
      const chip = (kind, who, i) => h("button", { class: "chip cred-chip", f: "cred-" + kind + i, title: "Ver todo lo de " + who.name, onclick: () => openAll(kind, who) }, who.name);
      if (dirs.length) credEl.appendChild(h("div", { class: "cred" }, h("span", { class: "muted" }, dirs.length > 1 ? "Direcci\xF3n" : "Director"), dirs.map((d, i) => chip("dir", d, i))));
      if (studs.length) credEl.appendChild(h("div", { class: "cred" }, h("span", { class: "muted" }, studs.length > 1 ? "Productoras" : "Productora"), studs.slice(0, 3).map((d, i) => chip("stu", d, i))));
    }
    function drawMore() {
      return __async(this, null, function* () {
        const dirs = info2 && info2.directors || [];
        const studs = info2 && info2.studios || [];
        const used = Object.assign({ [item.key]: 1, [sameId(item)]: 1 }, sagaKeys);
        const rows = [];
        const row = (kind, who, list) => {
          const all = dedupe(list);
          const fresh = all.filter((i) => !used[i.key] && !used[sameId(i)]);
          if (!fresh.length) return;
          fresh.forEach((i) => {
            used[i.key] = 1;
            used[sameId(i)] = 1;
          });
          const shown = fresh.slice(0, 20);
          const tail = all.length > shown.length ? moreCard("more-" + kind + "-end", all.length, () => openAll(kind, who)) : null;
          rows.push(h(
            "section",
            { class: "row" },
            h("h2", { class: "row-title", f: "more-" + kind, tabindex: "0", onclick: () => openAll(kind, who) }, kind === "dir" ? "Dirigido por " + who.name : "M\xE1s de " + who.name, h("span", { class: "muted small" }, "  Ver todo \u203A")),
            h("div", { class: "hscroll row-items" }, shown.map((i) => card(i, openDetail, { fid: kind + ":" + i.key, sub: (i.kind === "series" ? "Serie" : "Pel\xEDcula") + (i.year ? " \xB7 " + i.year : "") })), tail)
          ));
        };
        try {
          if (dirs[0]) row("dir", dirs[0], yield titlesOf("dir", dirs[0]));
          for (let k = 0; k < Math.min(2, studs.length) && rows.length < 2; k++) {
            const l = yield titlesOf("stu", studs[k]).catch(() => []);
            const before = rows.length;
            row("stu", studs[k], l);
            if (rows.length > before) break;
          }
        } catch (e) {
        }
        if (!rows.length || !document.body.contains(moreBox)) return;
        moreBox.innerHTML = "";
        rows.forEach((r) => moreBox.appendChild(r));
        Object.assign(sagaKeys, used);
      });
    }
    function drawSaga() {
      return __async(this, null, function* () {
        if (item.kind === "series") return drawFranchise();
        if (item.kind !== "movie") return;
        const list = (yield sagaOf(item)).filter((i) => i.key === item.key || isAllowed(profile, i));
        if (list.length < 2 || !document.body.contains(sagaBox)) return;
        sagaKeys = {};
        list.forEach((i) => {
          sagaKeys[i.key] = 1;
          sagaKeys[sameId(i)] = 1;
        });
        const n = list.findIndex((i) => i.key === item.key);
        sagaBox.innerHTML = "";
        sagaBox.appendChild(h(
          "section",
          { class: "row saga-row" },
          h("h2", null, "La saga completa (" + list.length + " pel\xEDculas)"),
          h("div", { class: "hscroll row-items" }, list.map((i, k) => card(i, (x) => x.key === item.key ? null : push2(DetailScreen(profile, x)), {
            fid: "saga:" + i.key,
            sub: k + 1 + "\xAA" + (k === n ? " \xB7 Esta" : i.year ? " \xB7 " + i.year : "")
          })))
        ));
      });
    }
    function drawFranchise() {
      return __async(this, null, function* () {
        const list = (yield franchiseOf(item)).filter((i) => isAllowed(profile, i));
        if (!list.length || !document.body.contains(sagaBox)) return;
        list.forEach((i) => sagaKeys[i.key] = 1);
        const nS = list.filter((i) => i.kind === "series").length;
        const nM = list.length - nS;
        const what = [nS ? nS + (nS === 1 ? " serie" : " series") : "", nM ? nM + (nM === 1 ? " pel\xEDcula" : " pel\xEDculas") : ""].filter(Boolean).join(" y ");
        sagaBox.innerHTML = "";
        sagaBox.appendChild(h(
          "section",
          { class: "row saga-row" },
          h("h2", null, "De la misma saga (" + what + ")"),
          h("div", { class: "hscroll row-items" }, list.map((i) => card(i, (x) => push2(DetailScreen(profile, x)), {
            fid: "saga:" + i.key,
            sub: (i.kind === "series" ? "Serie" : "Pel\xEDcula") + (i.year ? " \xB7 " + i.year : "")
          })))
        ));
      });
    }
    function simPool() {
      return __async(this, null, function* () {
        const [movies, series] = yield Promise.all([items("movie", null), items("series", null)]);
        return movies.concat(series).filter((i) => isAllowed(profile, i));
      });
    }
    function drawSimilar() {
      return __async(this, null, function* () {
        let list = [];
        try {
          list = yield similarTo([item], yield simPool(), { limit: 40, server: 24 });
        } catch (e) {
          return;
        }
        list = list.filter((i) => !sagaKeys[i.key] && !sagaKeys[sameId(i)]);
        if (!list.length || !document.body.contains(simBox)) return;
        const shown = list.slice(0, 20);
        const title = item.kind === "movie" ? "Pel\xEDculas similares" : "Series similares";
        simBox.innerHTML = "";
        simBox.appendChild(h(
          "section",
          { class: "row" },
          h("h2", { class: "row-title", f: "more-sim", tabindex: "0", onclick: openSimilar }, title, h("span", { class: "muted small" }, "  Ver todo \u203A")),
          h("div", { class: "hscroll row-items" }, shown.map((i) => card(i, openDetail, { fid: "sim:" + i.key })), moreCard("more-sim-end", 0, openSimilar))
        ));
      });
    }
    function openSimilar() {
      return __async(this, null, function* () {
        let list;
        try {
          list = yield similarTo([item], yield simPool(), { limit: 120, server: 60 });
        } catch (e) {
          return toast("No se pudo cargar: " + e.message);
        }
        if (!list.length) return toast("No hay m\xE1s parecidas");
        push2(ListScreen(profile, "Parecidas a " + item.title, list, openDetail, { natural: true, naturalLabel: "M\xE1s parecidas" }));
      });
    }
    function loadEpEs() {
      const se = season;
      if (epEs[se] !== void 0) return;
      epEs[se] = {};
      episodes(item, se, info2 && info2.tmdb).then((m) => {
        epEs[se] = m || {};
        if (Object.keys(epEs[se]).length && season === se && document.body.contains(epBox)) drawEpisodes();
      });
    }
    function firstEpisode() {
      const keys = Object.keys(seasons || {}).sort((a, b) => +a - +b);
      const e = keys.length && seasons[keys[0]][0];
      return e ? epData(e, keys[0]) : null;
    }
    function progress() {
      let best = S.progress(profile.id)[item.key] ? Object.assign({ pid: profile.id }, S.progress(profile.id)[item.key]) : null;
      S.groupsOf(profile.id).forEach((g) => {
        const e = S.progress(g.id)[item.key];
        if (e && (!best || (e.ts || 0) > (best.ts || 0))) best = Object.assign({ pid: g.id, with: g.name }, e);
      });
      if (!best && opts.resume && S.progress(opts.resume.pid || profile.id)[item.key]) best = opts.resume;
      return best;
    }
    function resumeInfo(prog) {
      if (!prog || !prog.d || !prog.t) return null;
      const left = Math.max(0, Math.round((prog.d - prog.t) / 60));
      const what = prog.ep ? "T" + prog.ep.season + " E" + prog.ep.num + (prog.ep.title ? " \xB7 " + prog.ep.title : "") + " \xB7 " : "";
      return h(
        "div",
        { class: "resume-info" },
        h("div", { class: "pbar" }, h("i", { style: { width: Math.min(100, prog.t / prog.d * 100) + "%" } })),
        h("div", { class: "muted small" }, what + "Visto " + fmtTime(prog.t) + " de " + fmtTime(prog.d) + " \xB7 " + (left ? "quedan " + fmtMin(left * 60) : "casi al final") + (prog.with ? " \xB7 con " + prog.with : ""))
      );
    }
    function forget(prog) {
      S.setProgress(prog.pid || profile.id, item.key, null);
      toast("Quitado de Seguir viendo");
      drawActions();
    }
    function drawActions() {
      const had = actions.contains(document.activeElement) && document.activeElement.getAttribute("data-fid");
      actions.innerHTML = "";
      const prog = progress();
      if (item.kind === "movie") {
        const again = !prog && isSeen(profile, item);
        actions.appendChild(h(
          "button",
          { class: "btn primary big", f: "play", onclick: () => push2(PlayerScreen(profile, item, null, prog ? prog.t : 0)) },
          icon(again ? "restart" : "play"),
          prog ? "Continuar (" + fmtTime(prog.t) + ")" : again ? "Ver otra vez" : "Ver pel\xEDcula"
        ));
        if (prog) actions.appendChild(h("button", { class: "btn", f: "restart", onclick: () => push2(PlayerScreen(profile, item, null, 0)) }, icon("restart"), "Desde el principio"));
      } else {
        const ep = prog && prog.ep;
        actions.appendChild(h("button", { class: "btn primary big", f: "play", onclick: () => {
          const target = ep || firstEpisode();
          if (!target) return toast("Cargando episodios\u2026");
          push2(PlayerScreen(profile, item, target, ep ? prog.t : 0));
        } }, icon("play"), ep ? (prog.t > 15 ? "Continuar T" : "Ver T") + ep.season + " E" + ep.num : "Ver desde el episodio 1"));
        if (ep && prog.t > 15) actions.appendChild(h("button", { class: "btn", f: "restart", onclick: () => push2(PlayerScreen(profile, item, ep, 0)) }, icon("restart"), "Episodio desde el principio"));
        if (ep) markers(item, ep);
      }
      const ri = resumeInfo(prog);
      if (ri) actions.appendChild(ri);
      if (castAvailable()) {
        const tv = !document.documentElement.classList.contains("touch");
        actions.appendChild(h("button", { class: "btn", f: "cast", title: "Ver en otro aparato", onclick: () => {
          if (item.kind === "movie") return castModal(profile, item, null, prog ? prog.t : 0);
          const ep = prog && prog.ep;
          const target = ep || firstEpisode();
          if (!target) return toast("Cargando episodios\u2026");
          castModal(profile, item, target, ep ? prog.t : 0);
        } }, icon("cast"), tv ? "En otro aparato" : "En la tele"));
      }
      if (item.kind === "movie") {
        const seen = isSeen(profile, item);
        actions.appendChild(h("button", { class: "btn" + (seen ? " on" : ""), f: "seen", onclick: () => {
          markMovie(profile, item, !seen);
          drawActions();
        } }, icon(seen ? "seen" : "check"), seen ? "Vista" : "Marcar vista"));
      } else if (seasons) {
        const all = allEpisodes();
        const seen = all.length > 0 && all.every((e) => isEpSeen(profile, item, e));
        actions.appendChild(h("button", { class: "btn" + (seen ? " on" : ""), f: "seen", onclick: () => {
          markEpisodes(profile, item, all, all, !seen, "serie completa");
          drawActions();
          drawSeasons();
          drawEpisodes();
        } }, icon(seen ? "seen" : "check"), seen ? "Serie vista" : "Marcar serie vista"));
      }
      const fav = S.inList(profile.id, "fav", item.key);
      actions.appendChild(h("button", { class: "btn" + (fav ? " on" : ""), f: "fav", onclick: () => {
        const on = S.toggleInList(profile.id, "fav", item);
        toast(on ? "A\xF1adido a Favoritos" : "Quitado de Favoritos");
        drawActions();
      } }, icon(fav ? "heart" : "heartLine"), "Favoritos"));
      const others = S.lists(profile.id).filter((l) => l.id !== "fav" && l.items[item.key]).length;
      actions.appendChild(h(
        "button",
        { class: "btn", f: "lists", onclick: () => listPicker(profile, item, () => drawActions()) },
        icon("listAdd"),
        others ? "Listas (" + others + ")" : "Listas"
      ));
      if (prog) actions.appendChild(h("button", { class: "btn", f: "forget", title: "Quitar de Seguir viendo", onclick: () => forget(prog) }, icon("close"), "Quitar de Seguir viendo"));
      if (!profile.kids) {
        const kids = S.profiles().filter((p) => p.kids);
        if (kids.length && needsCheck(item)) {
          actions.appendChild(h("div", { class: "kid-access" }, h("div", { class: "muted small" }, "Revisando la edad recomendada\u2026")));
          checkAll([item]).then(() => {
            if (document.body.contains(actions)) drawActions();
          });
        } else if (kids.length) {
          actions.appendChild(h(
            "div",
            { class: "kid-access" },
            h("div", { class: "muted small" }, "\xBFQui\xE9n puede verlo?"),
            h("div", { class: "chips" }, kids.map((k) => {
              const ok = isAllowed(k, item);
              return h("button", { class: "chip" + (ok ? " on" : " off"), f: "kid-" + k.id, onclick: () => {
                setKidAccess(k, item, !ok);
                toast(!ok ? k.name + " ya puede verlo" : "Oculto para " + k.name);
                drawActions();
              } }, icon(ok ? "eye" : "eyeOff"), k.name);
            }))
          ));
        }
      }
      if (had) {
        const t = actions.querySelector('[data-fid="' + had + '"]');
        if (t) focusEl(t);
      }
    }
    function seasonKeys() {
      return Object.keys(seasons || {}).sort((a, b) => +a - +b);
    }
    function seenUpTo(ep) {
      const all = allEpisodes().filter((e) => e.season > 0 || ep.season === 0);
      const i = all.findIndex((e) => String(e.id) === String(ep.id));
      if (i < 0) return;
      const todo = all.slice(0, i + 1).filter((e) => !isEpSeen(profile, item, e));
      markEpisodes(profile, item, todo.length ? todo : [ep], allEpisodes(), true, "hasta T" + ep.season + " E" + ep.num);
      const next = all[i + 1];
      if (next && !isEpSeen(profile, item, next)) {
        const pr = S.progress(profile.id)[item.key] || {};
        S.setProgress(profile.id, item.key, { item, ep: next, t: 0, d: 0, ts: Date.now(), seen: pr.seen || {} });
      }
      drawEpisodes();
      drawSeasons();
      drawActions();
      const f = epBox.querySelector('[data-fid="epseen' + ep.id + '"]');
      if (f) focusEl(f);
    }
    function allEpisodes() {
      const out = [];
      seasonKeys().forEach((k) => (seasons[k] || []).forEach((e) => out.push(epData(e, k))));
      return out;
    }
    function drawSeasons() {
      const keys = seasonKeys();
      const had = seasonBox.contains(document.activeElement) && document.activeElement.getAttribute("data-fid");
      seasonBox.innerHTML = "";
      if (keys.length > 1) {
        seasonBox.appendChild(h("div", { class: "hscroll season-tabs" }, keys.map((k) => h("button", { class: "chip" + (k === season ? " on" : ""), f: "season" + k, onclick: () => {
          season = k;
          drawSeasons();
          drawEpisodes();
          if (info2 && !profile.kids) loadEpEs();
        } }, +k === 0 ? "Especiales" : "Temporada " + k))));
      }
      const eps = (seasons && seasons[season] || []).map((e) => epData(e, season));
      if (eps.length) {
        const nSeen = eps.filter((e) => isEpSeen(profile, item, e)).length;
        const all = nSeen === eps.length;
        seasonBox.appendChild(h(
          "div",
          { class: "season-head" },
          h(
            "div",
            { class: "season-name" },
            keys.length > 1 ? +season === 0 ? "Especiales" : "Temporada " + season : "Episodios",
            h("span", { class: "muted" }, eps.length + " episodios" + (nSeen ? " \xB7 " + (all ? "todos vistos" : nSeen + " vistos") : ""))
          ),
          h("button", { class: "chip small season-seen" + (all ? " on" : ""), f: "season-seen", onclick: () => {
            markEpisodes(profile, item, eps, allEpisodes(), !all, keys.length > 1 ? "temporada " + season : null);
            drawSeasons();
            drawEpisodes();
            drawActions();
          } }, icon(all ? "seen" : "check"), all ? "Temporada vista" : "Marcar temporada vista")
        ));
      }
      const on = seasonBox.querySelector(".season-tabs .chip.on");
      if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
      if (had) {
        const t = seasonBox.querySelector('[data-fid="' + had + '"]');
        if (t) focusEl(t);
      }
    }
    function epData(e, seasonKey) {
      return {
        id: e.id,
        ext: e.container_extension,
        season: +(e.season || seasonKey),
        num: +e.episode_num || 0,
        title: e.title || "Episodio " + e.episode_num
      };
    }
    function drawEpisodes() {
      const had = epBox.contains(document.activeElement) && document.activeElement.getAttribute("data-fid");
      epBox.innerHTML = "";
      const list = seasons && seasons[season] || [];
      if (!list.length) {
        epBox.appendChild(h("p", { class: "muted" }, "No hay episodios."));
        return;
      }
      const prog = S.progress(profile.id);
      const seen = prog[item.key] && prog[item.key].seen || {};
      list.forEach((e) => {
        const ep = epData(e, season);
        const inf = e.info || {};
        const p = prog[item.key];
        const cur = p && p.ep && p.ep.id === ep.id;
        const isSeenEp = isEpSeen(profile, item, ep) || !!seen[ep.id];
        epBox.appendChild(h(
          "div",
          { class: "ep-row" },
          h(
            "div",
            { class: "episode" + (isSeenEp && !cur ? " was-seen" : ""), f: "ep" + ep.id, onclick: () => push2(PlayerScreen(profile, item, ep, cur ? p.t : 0)) },
            poster(inf.movie_image || item.poster, String(ep.num), "ep-thumb"),
            h(
              "div",
              { class: "ep-info" },
              h("div", { class: "ep-title" }, ep.num + ". " + cleanEpTitle(ep.title, item.title)),
              inf.duration ? h("div", { class: "muted small" }, inf.duration) : null,
              !profile.kids && (epEs[season] && epEs[season][ep.num] || inf.plot) ? h("div", { class: "ep-plot" }, epEs[season] && epEs[season][ep.num] && epEs[season][ep.num].overview || inf.plot) : null,
              cur && p.d ? h("div", { class: "pbar" }, h("i", { style: { width: Math.round(p.t / p.d * 100) + "%" } })) : null,
              isSeenEp && !cur ? h("div", { class: "seen" }, icon("check"), "Visto") : null
            )
          ),
          h(
            "div",
            { class: "ep-acts" },
            h("button", { class: "ep-btn ep-seen" + (isSeenEp ? " on" : ""), f: "epseen" + ep.id, title: isSeenEp ? "Visto (pulsa para quitarlo)" : "Marcar como visto", "aria-label": isSeenEp ? "Marcar como no visto" : "Marcar como visto", onclick: () => {
              if (isSeenEp && seen[ep.id]) {
                const pr = S.progress(profile.id)[item.key];
                if (pr && pr.seen) {
                  delete pr.seen[ep.id];
                  S.setProgress(profile.id, item.key, pr);
                }
              }
              markEpisodes(profile, item, [ep], allEpisodes(), !isSeenEp, "T" + ep.season + " E" + ep.num);
              drawEpisodes();
              drawSeasons();
              drawActions();
            } }, icon(isSeenEp ? "seen" : "check"), h("span", null, isSeenEp ? "Visto" : "Marcar")),
            // Este y todos los anteriores (para series que ya se iban viendo antes)
            isSeenEp ? null : h("button", { class: "ep-btn ep-upto", f: "epupto" + ep.id, title: "Marcar como vistos este cap\xEDtulo y todos los anteriores", onclick: () => seenUpTo(ep) }, h("span", null, "Hasta aqu\xED"))
          )
        ));
      });
      if (had) {
        const t = epBox.querySelector('[data-fid="' + had + '"]');
        if (t) focusEl(t);
      }
    }
    return s;
  }
  function cleanEpTitle(t, seriesTitle) {
    let x = String(t || "");
    x = x.replace(/^.*?S\d{1,2}\s*E\d{1,3}\s*[-:]?\s*/i, "");
    if (seriesTitle && x.toLowerCase().indexOf(seriesTitle.toLowerCase()) === 0) x = x.slice(seriesTitle.length).replace(/^\s*[-:]\s*/, "");
    return x || t;
  }

  // src/smartSearch.js
  var norm5 = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ+]+/g, " ").trim();
  var GENRES = [
    [/^(comedia|comedias|risa|risas|humor|graciosa|graciosas|divertida|divertidas)$/, /comedia|comedy|humor/, "Comedia"],
    [/^(terror|miedo|horror|sustos?)$/, /terror|horror/, "Terror"],
    [/^(accion)$/, /accion|action/, "Acci\xF3n"],
    [/^(aventura|aventuras)$/, /aventura|adventure/, "Aventura"],
    [/^(animacion|dibujos|animada|animadas|animados|cartoons?)$/, /animacion|animation/, "Animaci\xF3n"],
    [/^(infantil|infantiles|ninos|nenes|peques|familia|familiar|familiares|kids)$/, /familia|family|infantil|kids|children|ninos/, "Familia"],
    [/^(drama|dramas)$/, /drama/, "Drama"],
    [/^(romance|romantica|romanticas|romantico|romanticos|amor)$/, /romance|romantic/, "Romance"],
    [/^(scifi|sci|espacial|espaciales|futurista)$/, /ciencia ficcion|science fiction|sci fi/, "Ciencia ficci\xF3n"],
    [/^(fantasia|fantasticas?|magia)$/, /fantas/, "Fantas\xEDa"],
    [/^(suspense|thriller|thrillers|intriga|misterio|misterios)$/, /suspense|thriller|intriga|misterio|mystery/, "Suspense"],
    [/^(documental|documentales|docu|docus)$/, /documental|documentary/, "Documental"],
    [/^(crimen|crimenes|policiaca|policiacas|policiaco|policiacos|mafia)$/, /crimen|crime|polic/, "Crimen"],
    [/^(guerra|belica|belicas|belico)$/, /guerra|war|belic/, "B\xE9lica"],
    [/^(western|westerns|vaqueros)$/, /western|oeste/, "Western"],
    [/^(musical|musicales|musica)$/, /music/, "M\xFAsica"],
    [/^(historia|historica|historicas|historico)$/, /histori/, "Historia"],
    [/^(deporte|deportes|futbol|deportivas?)$/, /deporte|sport/, "Deporte"],
    [/^(anime)$/, /anime/, "Anime"],
    [/^(navidad|navidena|navidenas|navideno)$/, /navid|christmas/, "Navidad"]
  ];
  var DECADES = { veinte: 1920, treinta: 1930, cuarenta: 1940, cincuenta: 1950, sesenta: 1960, setenta: 1970, ochenta: 1980, noventa: 1990, dosmil: 2e3 };
  var STOP2 = /^(de|del|la|las|el|los|en|y|o|con|para|que|una|un|unas|unos|por|sobre|algo|alguna|algunas|quiero|ver|busca|buscar|me|mas|todas|todos|tipo|estilo|a|al|e|pon|ponme|poner|encuentra|encuentrame|muestrame|ensename|dame|buscame|hay|tienes|oye|porfa|favor|gracias|alguna|algun)$/;
  function parse(q) {
    const words2 = norm5(q).split(" ").filter(Boolean);
    const f = { kind: null, genres: [], from: null, to: null, minRating: 0, sort: null, seen: null, text: [], person: false, labels: [], like: null };
    const used = new Array(words2.length).fill(false);
    const take = (i) => used[i] = true;
    for (let i = 0; i < words2.length; i++) {
      const w = words2[i];
      const lead = /^(parecidas?|parecidos?|similar|similares|parecido|parecida)$/.test(w) || i > 0 && /^(como|estilo|rollo)$/.test(w);
      if (!lead) continue;
      let j = i + 1;
      while (j < words2.length && /^(a|al|de|del|la|el|los|las|lo|que|estilo)$/.test(words2[j])) j++;
      if (j >= words2.length) break;
      f.like = words2.slice(j).join(" ");
      for (let k = i; k < words2.length; k++) take(k);
      for (let k = 0; k < i; k++) if (/^(algo|cosas|otras|otros|alguna|algunas)$/.test(words2[k])) take(k);
      break;
    }
    for (let i = 0; i < words2.length; i++) {
      if (used[i]) continue;
      const w = words2[i];
      const nx = words2[i + 1] || "";
      if (/^(peli|pelis|pelicula|peliculas|film|films|cine|movie|movies)$/.test(w)) {
        f.kind = "movie";
        take(i);
        continue;
      }
      if (/^(serie|series|show|shows|temporadas?)$/.test(w)) {
        f.kind = "series";
        take(i);
        continue;
      }
      if (w === "ciencia" && nx === "ficcion") {
        f.genres.push(GENRES[8]);
        take(i);
        take(i + 1);
        i++;
        continue;
      }
      const g = GENRES.filter((x) => x[0].test(w))[0];
      if (g) {
        if (f.genres.indexOf(g) < 0) f.genres.push(g);
        take(i);
        continue;
      }
      let m = /^(\d{2}|\d{4})s$/.exec(w);
      let pair = false;
      if (!m && /^(anos|los|decada)$/.test(w) && /^(\d{2}|\d{4})$/.test(nx)) {
        m = [nx, nx];
        pair = true;
      }
      if (m) {
        let d = +m[1];
        if (d < 100) d += d < 30 ? 2e3 : 1900;
        if (d % 10 === 0 && d >= 1920 && d <= 2030) {
          f.from = d;
          f.to = d + 9;
          f.labels.push("A\xF1os " + (d < 2e3 ? String(d).slice(2) : d));
          take(i);
          if (pair) {
            take(i + 1);
            i++;
          }
          continue;
        }
      }
      if (DECADES[w.replace(/s$/, "")]) {
        const d = DECADES[w.replace(/s$/, "")];
        f.from = d;
        f.to = d + 9;
        f.labels.push("A\xF1os " + (d < 2e3 ? String(d).slice(2) : d));
        take(i);
        continue;
      }
      if (/^(antes|despues|desde|hasta)$/.test(w) && /^\d{4}$/.test(nx)) {
        const y = +nx;
        if (w === "antes" || w === "hasta") {
          f.to = w === "antes" ? y - 1 : y;
          f.labels.push((w === "antes" ? "Antes de " : "Hasta ") + y);
        } else {
          f.from = w === "despues" ? y + 1 : y;
          f.labels.push((w === "despues" ? "Despu\xE9s de " : "Desde ") + y);
        }
        take(i);
        take(i + 1);
        i++;
        continue;
      }
      m = /^(\d{4})(?:-(\d{4}))?$/.exec(w);
      if (m && +m[1] >= 1920 && +m[1] <= 2035) {
        f.from = +m[1];
        f.to = m[2] ? +m[2] : +m[1];
        f.labels.push(m[2] ? m[1] + "\u2013" + m[2] : m[1]);
        take(i);
        continue;
      }
      if (/^(mejor|mejores|top|buenas|buenisimas|recomendadas|valoradas|imprescindibles|obras)$/.test(w)) {
        if (!f.sort) {
          f.sort = "rating";
          f.minRating = Math.max(f.minRating, 7);
          f.labels.push("Mejor valoradas");
        }
        take(i);
        continue;
      }
      if ((w === "nota" || w === "mas" && /^\+?\d/.test(nx)) && /^\+?\d([.,]\d)?$/.test(nx)) {
        f.minRating = +nx.replace("+", "").replace(",", ".");
        f.labels.push("Nota " + f.minRating + "+");
        take(i);
        take(i + 1);
        i++;
        continue;
      }
      if (/^\+\d([.,]\d)?$/.test(w)) {
        f.minRating = +w.slice(1).replace(",", ".");
        f.labels.push("Nota " + f.minRating + "+");
        take(i);
        continue;
      }
      if (/^(nuevas|nuevos|nueva|recientes|ultimas|ultimos|estrenos|novedades|actuales)$/.test(w)) {
        f.sort = "added";
        f.labels.push("Lo \xFAltimo");
        take(i);
        continue;
      }
      if (/^(clasicas|clasicos|clasico|clasica|antiguas|viejas)$/.test(w)) {
        f.to = Math.min(f.to || 9999, (/* @__PURE__ */ new Date()).getFullYear() - 25);
        f.minRating = Math.max(f.minRating, 6.5);
        f.labels.push("Cl\xE1sicos");
        take(i);
        continue;
      }
      if (w === "sin" && nx === "ver" || w === "no" && /^vist[ao]s?$/.test(nx)) {
        f.seen = false;
        f.labels.push("Sin ver");
        take(i);
        take(i + 1);
        i++;
        continue;
      }
      if (/^(pendientes|nuevas para mi)$/.test(w)) {
        f.seen = false;
        f.labels.push("Sin ver");
        take(i);
        continue;
      }
      if (/^(vistas|vistos|visto|vista)$/.test(w)) {
        f.seen = true;
        f.labels.push("Ya vistas");
        take(i);
        continue;
      }
      if (/^(con|de|actor|actriz|director|directora|reparto)$/.test(w) && nx && !STOP2.test(nx)) f.person = true;
    }
    f.text = words2.filter((w, i) => !used[i] && !STOP2.test(w));
    if (f.kind) f.labels.unshift(f.kind === "movie" ? "Pel\xEDculas" : "Series");
    f.genres.forEach((g) => f.labels.push(g[2]));
    if (f.like) f.labels.push("Parecidas a \xAB" + f.like + "\xBB");
    return f;
  }
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let pp = null;
    let prev = [];
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      let best = i;
      for (let j = 1; j <= b.length; j++) {
        let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (pp && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, pp[j - 2] + 1);
        cur[j] = v;
        if (v < best) best = v;
      }
      if (best > max) return max + 1;
      pp = prev;
      prev = cur;
    }
    return prev[b.length];
  }
  var tol = (w) => w.length >= 8 ? 2 : w.length >= 4 ? 1 : 0;
  function scoreTitle(item, words2, phrase) {
    const t = item._n || (item._n = norm5(item.title));
    if (!words2.length) return 1;
    if (t === phrase) return 100;
    if (t.indexOf(phrase) === 0) return 85;
    const tw = item._w || (item._w = t.split(" "));
    let total = 0;
    for (const w of words2) {
      let best = 0;
      for (const x of tw) {
        if (x === w) {
          best = 3;
          break;
        }
        if (x.indexOf(w) === 0) best = Math.max(best, 2.5);
        else if (w.length >= 3 && x.indexOf(w) > 0) best = Math.max(best, 1.2);
        else if (tol(w) && lev(w, x.slice(0, w.length + 1), tol(w)) <= tol(w)) best = Math.max(best, 1.5);
      }
      if (!best && t.replace(/ /g, "").indexOf(w) >= 0) best = 1;
      if (!best) return 0;
      total += best;
    }
    return 20 + total * 10 + (t.indexOf(phrase) >= 0 ? 15 : 0);
  }
  function search(all, q, seenFn2, keep) {
    const f = parse(q);
    const phrase = f.text.join(" ");
    let list = all;
    if (f.kind) list = list.filter((i) => i.kind === f.kind);
    if (f.genres.length) list = list.filter((i) => f.genres.every((g) => (i.genres || []).some((x) => g[1].test(norm5(x))) || g[2] === "Navidad" && /navid|christmas|grinch|santa|reyes magos/.test(norm5(i.title))));
    if (f.from) list = list.filter((i) => i.year && i.year >= f.from);
    if (f.to) list = list.filter((i) => i.year && i.year <= f.to);
    if (f.minRating) list = list.filter((i) => (i.rating || 0) >= f.minRating);
    if (f.seen != null && seenFn2) list = list.filter((i) => !!seenFn2(i) === f.seen);
    let scored = list.map((i) => ({ i, s: scoreTitle(i, f.text, phrase) })).filter((x) => x.s > 0);
    let dropped = [];
    if (!scored.length && f.text.length > 1) {
      const ok = f.text.filter((w) => list.some((i) => scoreTitle(i, [w], w) > 0));
      dropped = f.text.filter((w) => ok.indexOf(w) < 0);
      if (ok.length) scored = list.map((i) => ({ i, s: scoreTitle(i, ok, ok.join(" ")) })).filter((x) => x.s > 0);
    }
    const rate = (i) => i.rating || 0;
    if (f.text.length) scored.sort((a, b) => b.s - a.s || rate(b.i) - rate(a.i));
    else if (keep && !f.sort) {
    } else if (f.sort === "added") scored.sort((a, b) => (b.i.added || 0) - (a.i.added || 0));
    else scored.sort((a, b) => rate(b.i) - rate(a.i) || (b.i.year || 0) - (a.i.year || 0));
    return { list: scored.map((x) => x.i), f, dropped, structured: !!(f.like || f.kind || f.genres.length || f.from || f.to || f.minRating || f.sort || f.seen != null) };
  }
  function didYouMean(all, q) {
    const w = norm5(q);
    if (w.length < 4) return null;
    let best = null;
    let bd = 99;
    all.forEach((i) => {
      const t = i._n || (i._n = norm5(i.title));
      const d = lev(w, t.slice(0, w.length), Math.max(2, Math.floor(w.length / 3)));
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return bd <= Math.max(2, Math.floor(w.length / 3)) ? best : null;
  }
  function ideas(all, kids) {
    const out = [];
    const count = {};
    all.forEach((i) => (i.genres || []).forEach((g) => count[g] = (count[g] || 0) + 1));
    const top = Object.keys(count).filter((g) => !/^(drama|pel[ií]cula|tv movie)$/i.test(g)).sort((a, b) => count[b] - count[a]).slice(0, 4);
    if (kids) return top.map((g) => g).concat(["Pel\xEDculas", "Series"]).slice(0, 6);
    const years = all.map((i) => i.year).filter(Boolean);
    const dec = {};
    years.forEach((y) => {
      const d = Math.floor(y / 10) * 10;
      dec[d] = (dec[d] || 0) + 1;
    });
    const decs = Object.keys(dec).map(Number).filter((d) => d < 2020).sort((a, b) => dec[b] - dec[a]).slice(0, 2);
    const dl = (d) => d < 2e3 ? String(d).slice(2) : String(d);
    if (top[0]) out.push(top[0] + " de los " + dl(decs[0] || 1990));
    out.push("Mejor valoradas");
    out.push("Series sin ver");
    top.slice(1).forEach((g) => out.push(g));
    const yc = {};
    years.forEach((y) => yc[y] = (yc[y] || 0) + 1);
    const recent = Object.keys(yc).map(Number).filter((y) => yc[y] >= 3).sort((a, b) => b - a)[0];
    if (recent) out.push("Pel\xEDculas de " + recent);
    if (decs[1]) out.push("Cl\xE1sicos de los " + dl(decs[1]));
    return out.slice(0, 8);
  }
  var HK = (pid) => "mc.shist." + pid;
  var history = (pid) => load(HK(pid), []);
  function remember2(pid, q) {
    q = String(q || "").trim();
    if (q.length < 2) return;
    const l = history(pid).filter((x) => norm5(x.q) !== norm5(q));
    l.unshift({ q, ts: Date.now() });
    save(HK(pid), l.slice(0, 15));
  }
  var clearHistory = (pid) => save(HK(pid), []);

  // src/voice.js
  var A = () => window.AndroidApp;
  var SR = () => window.SpeechRecognition || window.webkitSpeechRecognition;
  var isLG = () => !!(window.webOS || window.PalmSystem || /Web0S|webOS/i.test(navigator.userAgent));
  function available() {
    try {
      if (A() && A().hasVoice) return !!A().hasVoice();
    } catch (e) {
    }
    if (isLG()) return false;
    return !!SR();
  }
  function listen(cb) {
    let done2 = false;
    const finish = () => {
      if (!done2) {
        done2 = true;
        if (cb.onEnd) cb.onEnd();
      }
    };
    if (A() && A().voice) {
      window.MiCine = window.MiCine || {};
      window.MiCine.voiceResult = (text, err) => {
        window.MiCine.voiceResult = null;
        if (text) cb.onText(String(text), true);
        else if (err && cb.onError) cb.onError(err === "none" ? "No se entendi\xF3 nada" : err === "missing" ? "Este aparato no tiene reconocimiento de voz" : "No se pudo escuchar");
        finish();
      };
      try {
        A().voice("es-ES", "\xBFQu\xE9 quieres ver?");
      } catch (e) {
        if (cb.onError) cb.onError("No se pudo escuchar");
        finish();
      }
      return { stop() {
        finish();
      } };
    }
    const R = SR();
    if (!R) {
      if (cb.onError) cb.onError("Este aparato no tiene b\xFAsqueda por voz");
      finish();
      return { stop() {
      } };
    }
    const r = new R();
    r.lang = "es-ES";
    r.interimResults = true;
    r.maxAlternatives = 1;
    r.continuous = false;
    let last = "";
    let sent = false;
    r.onresult = (e) => {
      let txt2 = "";
      let fin = false;
      for (let i = e.resultIndex; i < e.results.length; i++) {
        txt2 += e.results[i][0].transcript;
        if (e.results[i].isFinal) fin = true;
      }
      last = txt2;
      if (fin) sent = true;
      cb.onText(txt2, fin);
    };
    r.onerror = (e) => {
      const m = e.error === "not-allowed" || e.error === "service-not-allowed" ? "Hay que dar permiso para usar el micr\xF3fono" : e.error === "no-speech" ? "No se oy\xF3 nada" : e.error === "network" ? "Sin conexi\xF3n para reconocer la voz" : "No se pudo escuchar";
      if (cb.onError && e.error !== "aborted") cb.onError(m);
    };
    r.onend = () => {
      if (last && !sent) cb.onText(last, true);
      finish();
    };
    try {
      r.start();
    } catch (e) {
      if (cb.onError) cb.onError("No se pudo escuchar");
      finish();
    }
    return { stop() {
      try {
        r.stop();
      } catch (e) {
      }
    } };
  }

  // src/screens/home.js
  var ROW_MAX = 40;
  function updBtn() {
    const b = h("button", { class: "tab icon-only upd-btn", f: "tab-upd", title: "Buscar actualizaciones", "aria-label": "Buscar actualizaciones", onclick: () => {
      updatesModal();
      if (!hasUpdate()) check(true).catch(() => {
      });
    } }, icon("update"), h("i", { class: "upd-dot" }));
    const paint = () => {
      b.classList.toggle("has", hasUpdate());
      b.title = hasUpdate() ? "Hay una versi\xF3n nueva de Mi Cine" : "Buscar actualizaciones";
      b.setAttribute("aria-label", b.title);
    };
    paint();
    const off = onChange(() => {
      const on = document.body.contains(b);
      if (b._was && !on) return off();
      if (on) b._was = true;
      paint();
    });
    return b;
  }
  function openLayoutFor(profile, src) {
    if (profile.kids) guard(() => push2(HomeLayoutScreen(profile, src)));
    else push2(HomeLayoutScreen(profile, src));
  }
  function openSettings(profile) {
    if (S.isAdmin(profile)) guard(() => push2(SettingsScreen(null, profile)));
    else push2(SettingsScreen(null, profile));
  }
  var CHUNK = 48;
  function Source(profile, kidsData) {
    const kids = !!profile.kids;
    const allowedList = (kind) => kidsData ? kidsData[kind].filter((i) => isAllowed(profile, i)) : [];
    return {
      kids,
      categories(kind) {
        return __async(this, null, function* () {
          const cats = yield categories(kind);
          if (!kids) return cats.map((c) => ({ id: String(c.category_id), name: c.category_name }));
          const list = allowedList(kind);
          const ids = {};
          list.forEach((i) => (i.cats || [i.cat]).forEach((c) => ids[c] = 1));
          const out = cats.filter((c) => ids[String(c.category_id)]).map((c) => ({ id: String(c.category_id), name: c.category_name }));
          const known = {};
          out.forEach((c) => known[c.id] = 1);
          if (list.some((i) => !(i.cats || [i.cat]).some((c) => known[c]))) out.push({ id: "__extra", name: "Elegidas por pap\xE1 y mam\xE1" });
          return out;
        });
      },
      items(kind, catId) {
        return __async(this, null, function* () {
          if (!kids) return catId === "__all" ? items(kind, null) : items(kind, catId);
          const list = allowedList(kind);
          if (catId === "__all") return list;
          if (catId === "__extra") {
            const cats = (yield this.categories(kind)).map((c) => c.id);
            return list.filter((i) => !cats.some((c) => inCat(i, c)));
          }
          return list.filter((i) => inCat(i, catId));
        });
      },
      allowed: (item) => isAllowed(profile, item)
    };
  }
  function HomeScreen(profile, kidsData) {
    const src = Source(profile, kidsData);
    const openLayout = () => openLayoutFor(profile, src);
    let tab = "home";
    let browseCat = { movie: null, series: null };
    let content;
    let io = null;
    let searchQ = "";
    let filt = load("mc.filt." + profile.id, { op: "any", age: 7, edu: false, calm: false });
    let drawnStamp = 0;
    const s = {
      theme: profile.kids ? "kids" : "adult",
      isHome: true,
      pid: profile.id,
      noNav: true,
      focusFirst: '[data-fid="tab-home"]',
      render() {
        content = h("div", { class: "content" });
        const tabs = [
          ["home", "Inicio"],
          ["movie", "Pel\xEDculas"],
          ["series", "Series"],
          ["lists", "Mis listas"]
        ];
        const bar2 = h(
          "div",
          { class: "topbar" },
          h("button", { class: "tab icon-only menu-btn", f: "tab-menu", title: "Men\xFA", onclick: openDrawer }, icon("menu")),
          brand(),
          h(
            "div",
            { class: "tabs" },
            tabs.map(([id, label2]) => h(
              "button",
              { class: "tab" + (tab === id ? " on" : ""), f: "tab-" + id, onclick: () => setTab(id) },
              id === "lists" ? icon("heart") : null,
              label2
            ))
          ),
          h("div", { class: "spacer" }),
          h("button", { class: "tab search-btn" + (tab === "search" ? " on" : ""), f: "tab-search", title: "Buscar", onclick: () => setTab("search") }, icon("search"), h("span", null, "Buscar")),
          updBtn(),
          h("button", { class: "tab icon-only pick-toggle", f: "tab-pick", title: "Elegir varias y marcarlas como vistas", "aria-label": "Elegir varias", onclick: () => active() ? stop() : start(profile) }, icon("check")),
          h("button", { class: "tab icon-only hide-touch", f: "tab-layout", title: "Ordenar inicio", onclick: openLayout }, icon("sliders")),
          !profile.kids ? h("button", { class: "tab icon-only hide-touch", f: "tab-settings", title: "Ajustes", onclick: () => openSettings(profile) }, icon("gear")) : null,
          h("button", { class: "tab me", f: "tab-profile", onclick: () => goProfiles(true) }, avatar(profile), h("span", null, profile.name))
        );
        s.bar = bar2;
        setSeenCheck(seenCheck);
        setTimeout(() => drawTab(), 0);
        if (S.isAdmin(profile)) {
          const rq = load("mc.devreq", []);
          if (rq.length) setTimeout(() => toast(rq.length === 1 ? rq[0].by + " pide quitar \xAB" + rq[0].name + "\xBB (Ajustes \u2192 Cuenta de familia)" : rq.length + " solicitudes para quitar aparatos (Ajustes \u2192 Cuenta de familia)"), 1500);
        }
        return h("div", { class: "screen home" }, bar2, content);
      },
      onShow(restoring) {
        setSeenCheck(seenCheck);
        if (restoring && tab === "lists") {
          const a = document.activeElement;
          const fid = a && a.getAttribute("data-fid");
          drawTab();
          const t = fid && content.querySelector('[data-fid="' + fid + '"]');
          if (t) focusEl(t);
          return;
        }
        if (restoring && tab === "home" && layoutStamp(profile) !== drawnStamp) {
          drawTab();
          return;
        }
        if (restoring && tab === "home") refreshPersonalRows();
        if (restoring) refreshSeenBadges(content);
      },
      onBack() {
        if (tab !== "home") {
          setTab("home");
          focusEl(s.bar.querySelector('[data-fid="tab-home"]'));
          return true;
        }
        if (!s.bar.contains(document.activeElement)) {
          content.scrollTop = 0;
          focusEl(s.bar.querySelector('[data-fid="tab-home"]'));
          return true;
        }
        return false;
      },
      destroy() {
        if (io) io.disconnect();
      },
      // Botón de voz o de búsqueda del mando: abre el buscador escuchando
      voice() {
        voiceNext = true;
        setTab("search");
      }
    };
    let voiceNext = false;
    function setTab(id, cat) {
      tab = id;
      if (cat !== void 0) browseCat[id] = cat;
      Array.prototype.forEach.call(s.bar.querySelectorAll(".tab"), (b) => b.classList.toggle("on", b.getAttribute("data-fid") === "tab-" + id));
      drawTab();
    }
    function drawTab() {
      if (io) io.disconnect();
      s.pickAll = null;
      content.innerHTML = "";
      content.scrollTop = 0;
      if (tab === "home") drawHome();
      else if (tab === "search") drawSearch();
      else if (tab === "lists") drawLists();
      else drawBrowse(tab);
    }
    const open = (item) => push2(DetailScreen(profile, item));
    function contEntries() {
      const by = {};
      const prog = S.progress(profile.id);
      Object.keys(prog).forEach((k) => by[k] = Object.assign({ pid: profile.id }, prog[k]));
      S.groupsOf(profile.id).forEach((g) => {
        const gp = S.progress(g.id);
        Object.keys(gp).forEach((k) => {
          if (!by[k] || (gp[k].ts || 0) > (by[k].ts || 0)) by[k] = Object.assign({}, gp[k], { with: g.name, pid: g.id });
        });
      });
      return Object.keys(by).map((k) => by[k]).filter((e) => e.item && src.allowed(e.item)).sort((a, b) => b.ts - a.ts);
    }
    function contRow() {
      const cont = contEntries();
      if (!cont.length) return null;
      const byKey = {};
      cont.forEach((e) => byKey[e.item.key] = e);
      return itemRow("Seguir viendo", "cont", cont.map((e) => e.item), {
        sortable: false,
        card: (i) => {
          const e = byKey[i.key];
          return card(i, () => push2(DetailScreen(profile, e.item, { resume: e })), {
            fid: "cont:" + i.key,
            progress: e.d ? e.t / e.d : 0,
            sub: [e.with ? "Con " + e.with : null, e.ep ? "T" + e.ep.season + " \xB7 E" + e.ep.num : null].filter(Boolean).join(" \xB7 ") || null
          });
        }
      });
    }
    const ago2 = (ts) => {
      const d = Math.floor(((/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0) - new Date(ts).setHours(0, 0, 0, 0)) / 864e5);
      return d <= 0 ? "Hoy" : d === 1 ? "Ayer" : d < 7 ? "Hace " + d + " d\xEDas" : d < 14 ? "Hace una semana" : d < 60 ? "Hace " + Math.round(d / 7) + " semanas" : "Hace " + Math.round(d / 30) + " meses";
    };
    function againRow() {
      return __async(this, null, function* () {
        const pids2 = [profile.id].concat(S.groupsOf(profile.id).map((g) => g.id));
        const latest = {};
        pids2.forEach((id) => S.history(id).forEach((x) => {
          if (!latest[x.key] || x.ts > latest[x.key].ts) latest[x.key] = x;
        }));
        const inCont = {};
        contEntries().forEach((e) => inCont[e.item.key] = 1);
        const recent = Object.keys(latest).map((k) => latest[k]).filter((x) => !inCont[x.key]).sort((a, b) => b.ts - a.ts);
        if (!recent.length) return null;
        const [movies, series] = yield Promise.all([items("movie", null), items("series", null)]);
        const byKey = {};
        movies.concat(series).forEach((i) => byKey[i.key] = i);
        const when2 = {};
        const list = [];
        recent.forEach((x) => {
          const i = byKey[x.key];
          if (i && src.allowed(i)) {
            when2[i.key] = x.ts;
            list.push(i);
          }
        });
        if (!list.length) return null;
        return itemRow(profile.kids ? "Para ver otra vez" : "Vistos recientemente", "again", list.slice(0, 30), {
          sortable: false,
          card: (i) => card(i, () => open(i), { fid: "again:" + i.key, sub: ago2(when2[i.key]) })
        });
      });
    }
    function fillAgain(slot) {
      againRow().then((el) => {
        const a = document.activeElement;
        const fid = a && slot.contains(a) ? a.getAttribute("data-fid") : null;
        fillSlot(slot, el);
        if (fid) {
          const t = slot.querySelector('[data-fid="' + fid + '"]') || slot.querySelector("[data-f]");
          if (t) focusEl(t);
        }
      }, () => {
      });
    }
    function seenCheck(i) {
      if (isSeen(profile, i)) return true;
      const who = seenBySome(profile, i.key);
      return who.length ? who.map((x) => x.name.charAt(0).toUpperCase()).join("") : false;
    }
    function mineRow() {
      const rows = S.lists(profile.id).map((l) => {
        const items2 = S.listItems(profile.id, l.id).filter(src.allowed);
        if (!items2.length) return null;
        const id = "list-" + l.id;
        return itemRow(l.id === "fav" ? "\u2665 Favoritos" : l.name, id, items2, { naturalLabel: "A\xF1adidas a la lista" });
      }).filter(Boolean);
      return rows.length ? h("div", null, rows) : null;
    }
    function fillSlot(slot, el) {
      slot.innerHTML = "";
      if (el) slot.appendChild(el);
    }
    function refreshPersonalRows() {
      const a = document.activeElement;
      const fid = a && a.getAttribute("data-fid");
      const c = content.querySelector('[data-slot="cont"]');
      const m = content.querySelector('[data-slot="mine"]');
      if (c) fillSlot(c, contRow());
      if (m) fillSlot(m, mineRow());
      const ag = content.querySelector('[data-slot="again"]');
      if (ag) fillAgain(ag);
      if (fid && !document.body.contains(a)) {
        const t = content.querySelector('[data-fid="' + fid + '"]') || content.querySelector("[data-f]");
        if (t) focusEl(t);
      }
    }
    function newItems() {
      return __async(this, null, function* () {
        const [vc, sc] = yield Promise.all([src.categories("movie"), src.categories("series")]);
        const est = vc.filter((c) => /estreno/i.test(c.name)).map((c) => ["movie", c.id]).concat(sc.filter((c) => /estreno/i.test(c.name)).map((c) => ["series", c.id]));
        let list = [];
        if (est.length) {
          for (const [kind, id] of est) list = list.concat(yield src.items(kind, id));
        } else {
          list = yield src.items("movie", "__all");
        }
        const seen = {};
        return list.filter((i) => !seen[i.key] && (seen[i.key] = 1)).sort((a, b) => b.added - a.added);
      });
    }
    const rowSortGet = (id) => load("mc.sort." + profile.id, {})[id] || "natural";
    function rowSortSet(id, m) {
      const all = load("mc.sort." + profile.id, {});
      if (m === "natural") delete all[id];
      else all[id] = m;
      save("mc.sort." + profile.id, all);
    }
    function itemRow(title, id, list, o) {
      o = o || {};
      list = dedupe(list);
      const box = h("div", { class: "hscroll row-items" });
      const openAll = () => push2(ListScreen(profile, title, list, o.onItem || open, {
        sort: o.sortable === false ? null : rowSortGet(id),
        natural: o.natural,
        naturalLabel: o.naturalLabel,
        onSort: (m) => {
          rowSortSet(id, m);
          fill();
        }
      }));
      const fill = (focusFid) => {
        const mode2 = rowSortGet(id);
        const sorted = o.sortable === false || mode2 === "natural" ? list : sortList(list, mode2);
        box.innerHTML = "";
        sorted.slice(0, ROW_MAX).forEach((i) => box.appendChild(o.card ? o.card(i) : card(i, o.onItem || open, { fid: id + ":" + i.key })));
        box.appendChild(moreCard(id, list.length, openAll));
        if (o.sortable !== false) {
          box.appendChild(h(
            "div",
            { class: "card more sort-card", f: "sort:" + id, onclick: () => sortModal(mode2, o.natural, o.naturalLabel, (m) => {
              rowSortSet(id, m);
              fill("sort:" + id);
            }) },
            h("div", { class: "poster" }, h("div", { class: "ph" }, icon("sliders", "big"), h("span", null, "Ordenar"))),
            h("div", { class: "card-title" }, sortLabel(mode2, o.natural, o.naturalLabel))
          ));
        }
        if (focusFid) {
          const t = box.querySelector('[data-fid="' + focusFid + '"]');
          if (t) focusEl(t);
        }
      };
      fill();
      return h(
        "section",
        { class: "row " + (o.cls || ""), "data-row": id },
        h("h2", { class: "row-title", f: "rt:" + id, title: "Ver todo", onclick: openAll }, title, h("span", { class: "row-chev" }, "\u203A")),
        box
      );
    }
    function drawHome() {
      return __async(this, null, function* () {
        drawnStamp = layoutStamp(profile);
        const layout = getLayout(profile).filter((x) => x.on);
        const slots = {};
        layout.forEach((x) => slots[x.id] = h("div", { class: "slot", "data-slot": x.id }));
        const rowsBox = slots.cats || h("div");
        const scrollerEl = h("div", { class: "vscroll home-scroll" }, layout.map((x) => slots[x.id]));
        content.appendChild(scrollerEl);
        if (!slots.hero) scrollerEl.classList.add("no-hero");
        if (slots.cont) fillSlot(slots.cont, contRow());
        if (slots.again) fillAgain(slots.again);
        if (slots.mine) fillSlot(slots.mine, mineRow());
        if (slots.hero) {
          const hero = Hero();
          slots.hero.appendChild(hero.box);
          pickFeatured().then((f) => f ? hero.set(f.item, f.tag, f.resume) : hero.remove(), () => hero.remove());
        }
        if (slots.new) {
          newItems().then((list) => {
            if (!list.length) return;
            fillSlot(slots.new, itemRow("Estrenos", "new", list, { natural: "added" }));
          }, (e) => console.warn("Estrenos", e && e.message));
        }
        if (slots.xmas && isSeason()) {
          christmasMovies(src).then((list) => {
            if (!list.length || !document.body.contains(slots.xmas)) return;
            fillSlot(slots.xmas, itemRow("Pel\xEDculas de Navidad", "xmas", list, { cls: "xmas-row", natural: "rating" }));
          }, (e) => console.warn("Navidad", e && e.message));
        }
        Promise.all([src.items("movie", "__all"), src.items("series", "__all")]).then(([a, b]) => pullFromTrakt(profile, a.concat(b))).then((changed2) => {
          if (changed2) refreshSeenBadges(content);
        }, () => {
        });
        if (slots.rec) {
          getRecs().then((list) => {
            if (!list.length || !document.body.contains(slots.rec)) return;
            const title = hasRecs() && targetCount(profile) > 1 ? "Recomendado para vosotros" : "Recomendado para ti";
            fillSlot(slots.rec, itemRow(title, "rec", list, { naturalLabel: "Recomendaci\xF3n" }));
          }, (e) => console.warn("Recomendaciones", e && e.message));
        }
        if (slots.taste || slots.top || slots.classics || slots.gems || slots.nostalgia) drawDiscover(slots);
        if (!slots.cats) return;
        const scroller = scrollerEl;
        let cats;
        try {
          const [vc, sc] = yield Promise.all([src.categories("movie"), src.categories("series")]);
          cats = vc.map((c) => ({ kind: "movie", c })).concat(sc.map((c) => ({ kind: "series", c })));
          if (slots.new) cats = cats.filter((x) => !/estreno/i.test(x.c.name));
          const hidden = (S.profile(profile.id) || profile).hideCats || {};
          cats = cats.filter((x) => !hidden[x.kind + ":" + x.c.id]);
        } catch (e) {
          rowsBox.appendChild(errorBox("No se pudo cargar el cat\xE1logo: " + e.message, () => drawTab()));
          return;
        }
        if (!cats.length && profile.kids) {
          rowsBox.appendChild(h(
            "div",
            { class: "empty" },
            h("h2", null, "Todav\xEDa no hay nada aqu\xED"),
            h("p", null, "Pide a pap\xE1 o mam\xE1 que elijan categor\xEDas o t\xEDtulos para ti.")
          ));
          return;
        }
        const pending = /* @__PURE__ */ new Map();
        io = "IntersectionObserver" in window ? new IntersectionObserver((entries2) => entries2.forEach((en) => {
          if (en.isIntersecting && pending.has(en.target)) {
            const fn = pending.get(en.target);
            pending.delete(en.target);
            io.unobserve(en.target);
            fn();
          }
        }), { root: scroller, rootMargin: "700px 0px" }) : null;
        cats.forEach(({ kind, c }) => {
          const prefix = profile.kids ? "" : kind === "movie" ? "Pel\xEDculas \xB7 " : "Series \xB7 ";
          const box = h("div", { class: "hscroll row-items" }, h("div", { class: "row-ph" }));
          const same = /^(pel[ií]culas?|movies?|series|tv ?shows?)$/i.test(c.name.trim());
          const title = same ? c.name : prefix + c.name;
          const row = h("section", { class: "row" }, h("h2", null, title), box);
          rowsBox.appendChild(row);
          const load2 = () => src.items(kind, c.id).then((list) => {
            if (!list.length) return row.remove();
            list = list.slice().sort((a2, b) => b.added - a2.added);
            const a = document.activeElement;
            const had = row.contains(a) && a.getAttribute("data-fid");
            const el = itemRow(title, kind + c.id, list, { natural: "added" });
            row.parentNode.replaceChild(el, row);
            if (had) {
              const t = el.querySelector('[data-fid="' + had + '"]');
              if (t) focusEl(t);
            }
          }, () => row.remove());
          if (io) {
            pending.set(row, load2);
            io.observe(row);
          } else load2();
        });
      });
    }
    function drawDiscover(slots) {
      return __async(this, null, function* () {
        let all;
        try {
          const [m, se] = yield Promise.all([src.items("movie", "__all"), src.items("series", "__all")]);
          all = m.concat(se);
        } catch (e) {
          return;
        }
        if (!document.body.contains(content)) return;
        const watched = watchedSet(profile);
        const put3 = (slot, title, id, list, o) => {
          if (!slot || !list || list.length < 3 || !document.body.contains(slot)) return;
          slot.appendChild(itemRow(title, id, list, o));
        };
        if (slots.nostalgia && !profile.kids) drawNostalgia(slots.nostalgia, all);
        put3(slots.top, "Las mejor valoradas", "top", topRated(all, watched), { natural: "rating" });
        put3(slots.classics, "Cl\xE1sicos imprescindibles", "classics", classics(all, watched), { naturalLabel: "Imprescindibles primero" });
        put3(slots.gems, "Joyas por descubrir", "gems", gems(all, watched), { naturalLabel: "Selecci\xF3n del d\xEDa" });
        if (slots.taste) {
          const why = yield becauseYouWatched(profile, all, src.allowed, watched);
          if (why) put3(slots.taste, "Porque viste \xAB" + why.seed.title + "\xBB", "because", why.list, { naturalLabel: "M\xE1s parecidas primero" });
          favoriteGenres(profile, all).slice(0, 2).forEach((g, n) => put3(slots.taste, "Lo mejor de " + g.toLowerCase() + " para ti", "genre" + n, bestOfGenre(all, g, watched), { natural: "rating" }));
        }
      });
    }
    function drawNostalgia(slot, all) {
      slot.innerHTML = "";
      const years = birthYears(profile);
      if (!years.length) {
        if ((S.profile(profile.id) || profile).noNostalgia) return;
        slot.appendChild(h(
          "section",
          { class: "row nostalgia-ask" },
          h("h2", null, "Nostalgia de tu infancia"),
          h(
            "div",
            { class: "nostalgia-box" },
            h("p", null, "Dime en qu\xE9 a\xF1o naciste y te ense\xF1o las series y pel\xEDculas que ve\xEDas de peque\xF1o (Oliver y Benji, Pok\xE9mon, Digimon, Power Rangers\u2026)."),
            h(
              "div",
              { class: "btns" },
              h("button", { class: "btn primary", f: "nos-year", onclick: () => askBirthYear(profile, () => drawNostalgia(slot, all)) }, "Poner a\xF1o de nacimiento"),
              h("button", { class: "btn", f: "nos-no", onclick: () => {
                const f = S.profile(profile.id) || profile;
                f.noNostalgia = true;
                S.saveProfile(f);
                slot.innerHTML = "";
                toast("Vale. Puedes ponerlo cuando quieras en tus Ajustes.");
              } }, "Ahora no")
            )
          )
        ));
        return;
      }
      const list = nostalgia(profile, all).filter(src.allowed);
      if (list.length < 3) return;
      slot.appendChild(itemRow("Nostalgia: " + (years.length > 1 ? "vuestra" : "tu") + " infancia (" + windowText(years) + ")", "nostalgia", list, { cls: "nostalgia-row", naturalLabel: "Por \xE9poca" }));
    }
    const hasRecs = () => traktReady() && linked2(profile);
    let recP = null;
    const getRecs = () => recP || (recP = allRecs());
    function allRecs() {
      return __async(this, null, function* () {
        let base3 = [];
        if (hasRecs()) {
          try {
            base3 = yield recommended();
          } catch (e) {
            console.warn("Trakt", e && e.message);
          }
        }
        const [movies, series] = yield Promise.all([src.items("movie", "__all"), src.items("series", "__all")]);
        const byKey = {};
        movies.concat(series).forEach((i) => byKey[i.key] = i);
        const watched = {};
        const who = [profile.id].concat(S.members(profile).map((x) => x.id));
        let hist = [];
        who.forEach((id) => {
          const hs = S.history(id);
          hist = hist.concat(hs);
          hs.forEach((x) => watched[x.key] = 1);
          Object.keys(S.seen(id)).forEach((k) => watched[k.split(":")[0]] = 1);
          Object.keys(S.progress(id)).forEach((k) => watched[k] = 1);
        });
        hist.sort((a, b) => (b.ts || 0) - (a.ts || 0));
        const out = [];
        const seen = {};
        const add2 = (i) => {
          if (!i || seen[i.key] || watched[i.key] || !src.allowed(i)) return;
          seen[i.key] = 1;
          out.push(i);
        };
        base3.forEach(add2);
        const lists = yield Promise.all(hist.slice(0, 6).map((x) => similar(x).catch(() => [])));
        for (let r = 0; r < 16; r++) lists.forEach((l) => {
          if (l[r]) add2(byKey[l[r]]);
        });
        if (out.length < ROW_MAX) {
          const year = (/* @__PURE__ */ new Date()).getFullYear();
          const day2 = Math.floor(Date.now() / 864e5);
          const pool = movies.concat(series).filter((i) => i.rating >= 6.5 && (!i.year || i.year >= year - 15) && i.poster).sort((a, b) => b.rating - a.rating).slice(0, 150);
          const pick = pool.map((i, n) => ({ i, k: (n * 7919 + day2 * 104729) % 1009 + n * 3 })).sort((a, b) => a.k - b.k);
          pick.forEach((x) => {
            if (out.length < 60) add2(x.i);
          });
        }
        return out;
      });
    }
    function pickFeatured() {
      return __async(this, null, function* () {
        const cont = contEntries()[0];
        if (cont) return { item: cont.item, tag: "Seguir viendo", resume: cont };
        if (hasRecs()) {
          try {
            const r = yield getRecs();
            if (r.length) return { item: r[Math.floor(Math.random() * Math.min(5, r.length))], tag: targetCount(profile) > 1 ? "Recomendado para vosotros" : "Recomendado para ti" };
          } catch (e) {
          }
        }
        const cats = yield src.categories("movie");
        for (const c of cats.slice(0, 3)) {
          const list = (yield src.items("movie", c.id)).filter((i) => i.poster).sort((a, b) => b.added - a.added);
          if (list.length) return { item: list[Math.floor(Math.random() * Math.min(6, list.length))], tag: profile.kids ? "Para ver hoy" : "Novedad" };
        }
        return null;
      });
    }
    function Hero() {
      const img2 = h("div", { class: "hero-img" });
      const tag = h("div", { class: "hero-tag" });
      const title = h("div", { class: "hero-title" });
      const meta2 = h("div", { class: "hero-meta" });
      const plot = h("div", { class: "hero-plot" });
      const btns = h("div", { class: "btns" });
      const box = h("section", { class: "hero" }, img2, h("div", { class: "hero-body" }, tag, title, meta2, plot, btns));
      return {
        box,
        remove() {
          box.remove();
          if (content.firstChild && !content.firstChild.querySelector(".hero")) content.firstChild.classList.add("no-hero");
        },
        set(item, label2, resume) {
          return __async(this, null, function* () {
            tag.textContent = label2;
            title.textContent = item.title;
            meta2.textContent = [item.year, item.kind === "series" ? "Serie" : "Pel\xEDcula", item.rating ? "\u2605 " + item.rating.toFixed(1) : null].filter(Boolean).join("  \xB7  ");
            const play = () => {
              if (resume) return push2(PlayerScreen(profile, resume.item, resume.ep, resume.t));
              if (item.kind === "movie") return push2(PlayerScreen(profile, item, null, 0));
              return open(item);
            };
            btns.appendChild(h(
              "button",
              { class: "btn primary", f: "hero-play", "data-prefer": true, onclick: play },
              icon("play"),
              resume ? resume.ep ? "Continuar T" + resume.ep.season + " E" + resume.ep.num : "Continuar" : item.kind === "movie" ? "Ver" : "Ver serie"
            ));
            btns.appendChild(h("button", { class: "btn", f: "hero-info", onclick: () => open(item) }, "M\xE1s informaci\xF3n"));
            let bd = null;
            try {
              if (item.kind === "movie") {
                const d = yield movieInfo(item.id);
                const inf = d && d.info || {};
                bd = Array.isArray(inf.backdrop_path) ? inf.backdrop_path[0] : inf.backdrop_path;
                plot.textContent = inf.plot || inf.description || "";
              } else {
                const d = yield seriesInfo(item.id);
                bd = Array.isArray(d.info.backdrop_path) ? d.info.backdrop_path[0] : d.info.backdrop_path;
                plot.textContent = d.info.plot || "";
              }
            } catch (e) {
            }
            const imgSrc = bd || item.poster;
            if (!imgSrc) return;
            if (!bd) img2.classList.add("poster-blur");
            const pre = new Image();
            pre.onload = () => {
              img2.style.backgroundImage = 'url("' + imgSrc + '")';
              img2.classList.add("on");
            };
            pre.src = imgSrc;
          });
        }
      };
    }
    function recommended() {
      return __async(this, null, function* () {
        const recs = yield recommendations(profile);
        const norm6 = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
        const found = { movie: [], series: [] };
        for (const kind of ["movie", "series"]) {
          const list = recs[kind];
          if (!list.length) continue;
          const cat = yield src.items(kind, "__all");
          const byTmdb = {};
          const byTitle = {};
          cat.forEach((i) => {
            if (i.tmdb) byTmdb[String(i.tmdb)] = i;
            const k = norm6(i.title);
            (byTitle[k] = byTitle[k] || []).push(i);
          });
          const find = (r) => {
            if (r.tmdb && byTmdb[String(r.tmdb)]) return byTmdb[String(r.tmdb)];
            const names = [r.title].concat(r.titlesEs || []);
            for (const n of names) {
              const c = byTitle[norm6(n)];
              if (!c) continue;
              const m = c.filter((i) => !i.year || !r.year || Math.abs(i.year - r.year) <= 1)[0];
              if (m) return m;
            }
            return null;
          };
          let missing = list.filter((r) => !find(r));
          if (missing.length) yield spanishTitles(missing, kind);
          const seen = {};
          list.forEach((r) => {
            const it = find(r);
            if (it && !seen[it.key] && src.allowed(it)) {
              seen[it.key] = 1;
              found[kind].push(it);
            }
          });
        }
        const out = [];
        for (let i = 0; i < Math.max(found.movie.length, found.series.length); i++) {
          if (found.movie[i]) out.push(found.movie[i]);
          if (found.series[i]) out.push(found.series[i]);
        }
        return out;
      });
    }
    function drawBrowse(kind) {
      return __async(this, null, function* () {
        const catList = h("div", { class: "cat-list vscroll" }, spinner());
        const grid = h("div", { class: "grid vscroll" });
        const bsortKey = "mc.bsort." + profile.id;
        let catPool = [];
        const bar2 = filterBar(profile, filt, () => {
          save("mc.filt." + profile.id, filt);
          const id = sel;
          sel = null;
          choose2(id, false);
        }, {
          pool: () => catPool,
          sort: {
            get: () => load(bsortKey, {})[kind] || "natural",
            set: (m) => {
              const all = load(bsortKey, {});
              all[kind] = m;
              save(bsortKey, all);
            },
            natural: "added"
          }
        });
        let shown = [];
        s.pickAll = () => shown;
        content.appendChild(h("div", { class: "browse" }, catList, h("div", { class: "browse-main" }, bar2, grid)));
        let cats;
        try {
          cats = yield src.categories(kind);
        } catch (e) {
          catList.innerHTML = "";
          catList.appendChild(errorBox(e.message, () => drawTab()));
          return;
        }
        if (!src.kids) cats = [{ id: "__all", name: "Todas" }].concat(cats);
        catList.innerHTML = "";
        if (!cats.length) {
          catList.appendChild(h("p", { class: "muted" }, "No hay nada aqu\xED todav\xEDa."));
          return;
        }
        let sel = browseCat[kind] && cats.some((c) => c.id === browseCat[kind]) ? browseCat[kind] : cats[0].id;
        const btns = {};
        cats.forEach((c) => {
          btns[c.id] = h("button", { class: "cat" + (c.id === sel ? " on" : ""), f: "cat-" + kind + c.id, onclick: () => choose2(c.id, true) }, c.name);
          btns[c.id].addEventListener("focus", () => delayed(c.id));
          catList.appendChild(btns[c.id]);
        });
        const delayed = debounce((id) => {
          if (document.activeElement === btns[id]) choose2(id, false);
        }, 450);
        let token2 = 0;
        function choose2(id, moveFocus) {
          if (id === sel && grid.childNodes.length) {
            if (moveFocus) {
              const f = grid.querySelector("[data-f]");
              if (f) focusEl(f);
            }
            return;
          }
          sel = id;
          browseCat[kind] = id;
          Object.keys(btns).forEach((k) => btns[k].classList.toggle("on", k === id));
          const my = ++token2;
          grid.innerHTML = "";
          grid.appendChild(spinner());
          src.items(kind, id).then((list) => {
            if (my !== token2) return;
            catPool = list;
            const bmode = load(bsortKey, {})[kind] || "natural";
            list = list.slice().sort((a, b) => b.added - a.added);
            list = applyFilter(bmode === "natural" ? list : sortList(list, bmode), filt, profile);
            if (!list.length) {
              grid.innerHTML = "";
              grid.appendChild(h("p", { class: "muted filter-empty" }, isActive(filt) ? "No hay nada con estos filtros." : "No hay nada aqu\xED todav\xEDa."));
            } else fillGrid(grid, list, open);
            shown = list;
            if (moveFocus) {
              const f = grid.querySelector("[data-f]");
              if (f) focusEl(f);
            }
          }, (e) => {
            if (my !== token2) return;
            grid.innerHTML = "";
            grid.appendChild(errorBox(e.message, () => choose2(id, true)));
          });
        }
        sel = null;
        choose2(browseCat[kind] && btns[browseCat[kind]] ? browseCat[kind] : cats[0].id, false);
      });
    }
    let listSel = "fav";
    function drawLists() {
      const side = h("div", { class: "cat-list vscroll" });
      const grid = h("div", { class: "grid vscroll" });
      content.appendChild(h("div", { class: "browse lists-tab" }, side, grid));
      const lists = S.lists(profile.id);
      if (!lists.some((l) => l.id === listSel)) listSel = "fav";
      const showGrid = () => {
        const items2 = S.listItems(profile.id, listSel).filter(src.allowed);
        if (!items2.length) {
          grid.innerHTML = "";
          grid.appendChild(h(
            "div",
            { class: "empty small-empty" },
            h("h2", null, "Esta lista est\xE1 vac\xEDa"),
            h("p", null, "Abre una pel\xEDcula o serie y pulsa \xABFavoritos\xBB o \xABListas\xBB para guardarla aqu\xED.")
          ));
        } else fillGrid(grid, items2, open);
        s.pickAll = () => items2;
      };
      lists.forEach((l) => {
        const n = S.listItems(profile.id, l.id).filter(src.allowed).length;
        const b = h("button", { class: "cat" + (l.id === listSel ? " on" : ""), f: "list-" + l.id, onclick: () => {
          if (listSel === l.id) {
            const f = grid.querySelector("[data-f]");
            if (f) focusEl(f);
            return;
          }
          listSel = l.id;
          drawTab();
          focusEl(content.querySelector('[data-fid="list-' + l.id + '"]'));
        } }, l.id === "fav" ? icon("heart") : null, l.name, h("span", { class: "cat-count" }, String(n)));
        side.appendChild(b);
      });
      side.appendChild(h(
        "div",
        { class: "list-tools" },
        h("button", { class: "chip small", f: "list-new", onclick: () => askText("Nueva lista", "", "Crear", (name) => {
          const l = S.createList(profile.id, name);
          listSel = l.id;
          toast("Lista \xAB" + name + "\xBB creada. A\xF1ade t\xEDtulos desde su ficha con el bot\xF3n \xABListas\xBB.");
          drawTab();
          focusEl(content.querySelector('[data-fid="list-' + l.id + '"]'));
        }) }, icon("plus"), "Nueva lista"),
        listSel !== "fav" ? h("button", { class: "chip small", f: "list-rename", onclick: () => {
          const l = S.getList(profile.id, listSel);
          askText("Cambiar nombre", l.name, "Guardar", (name) => {
            S.renameList(profile.id, l.id, name);
            drawTab();
            focusEl(content.querySelector('[data-fid="list-' + l.id + '"]'));
          });
        } }, icon("edit"), "Renombrar") : null,
        listSel !== "fav" ? h("button", { class: "chip small", f: "list-delete", onclick: () => {
          const l = S.getList(profile.id, listSel);
          confirmBox("\xBFBorrar la lista \xAB" + l.name + "\xBB? Los t\xEDtulos no se borran del servidor.", "Borrar", () => {
            S.deleteList(profile.id, l.id);
            listSel = "fav";
            toast("Lista borrada");
            drawTab();
            focusEl(content.querySelector('[data-fid="list-fav"]'));
          });
        } }, icon("trash"), "Borrar") : null
      ));
      showGrid();
    }
    function openDrawer() {
      let changed2 = false;
      const me = () => S.profile(profile.id) || profile;
      const go = (t, cat) => {
        closeModal();
        changed2 = false;
        setTab(t, cat);
        focusEl(s.bar.querySelector('[data-fid="tab-' + t + '"]'));
      };
      const item = (id, ic, label2, fn) => h("button", { class: "drawer-item" + (tab === id ? " on" : ""), f: "dr-" + id, onclick: fn }, icon(ic), h("span", null, label2));
      const catsBox = h("div", { class: "drawer-cats" }, spinner());
      const body = h(
        "div",
        { class: "drawer" },
        brand("drawer"),
        h("div", { class: "drawer-head" }, avatar(profile), h("div", null, h("div", { class: "drawer-name" }, profile.name), h("div", { class: "muted small" }, profile.kids ? "Perfil infantil" : "Perfil"))),
        item("home", "home", "Inicio", () => go("home")),
        item("search", "search", "Buscar", () => go("search")),
        item("movie", "movie", "Pel\xEDculas", () => go("movie", null)),
        item("series", "tv", "Series", () => go("series", null)),
        item("lists", "heart", "Mis listas", () => go("lists")),
        h("div", { class: "drawer-sec" }, "Categor\xEDas"),
        !profile.kids ? h("p", { class: "muted small drawer-hint" }, "Pulsa el ojo para mostrar u ocultar una categor\xEDa en el inicio (o en \xABOrdenar el inicio\xBB).") : null,
        catsBox,
        h("div", { class: "drawer-sec" }, "M\xE1s"),
        item("pick", "check", "Elegir varias (marcar vistas)", () => {
          closeModal();
          start(profile);
        }),
        item("layout", "sliders", "Ordenar el inicio", () => {
          closeModal();
          openLayout();
        }),
        !profile.kids ? item("settings", "gear", "Ajustes", () => {
          closeModal();
          openSettings(profile);
        }) : null,
        item("update", "update", hasUpdate() ? "Actualizar Mi Cine \u2728" : "Actualizaciones", () => {
          closeModal();
          updatesModal();
        }),
        item("profiles", "person", "Cambiar de perfil", () => {
          closeModal();
          goProfiles(true);
        }),
        pinOpen() ? item("lock", "lock", "Volver a pedir el PIN", () => {
          lockPins();
          closeModal();
          toast("Listo: se volver\xE1 a pedir el PIN");
        }) : null
      );
      openModal(body, { cls: "drawer-bg", focus: '[data-fid="dr-' + (["home", "search", "movie", "series", "lists"].indexOf(tab) >= 0 ? tab : "home") + '"]', onClose: () => {
        if (changed2 && tab === "home") drawTab();
      } });
      Promise.all([src.categories("movie"), src.categories("series")]).then(([vc, sc]) => {
        catsBox.innerHTML = "";
        const hidden = Object.assign({}, me().hideCats || {});
        const group = (kind, list, label2) => {
          if (!list.length) return;
          catsBox.appendChild(h("div", { class: "drawer-group" }, icon(kind === "movie" ? "movie" : "tv"), label2));
          list.forEach((c) => {
            const k = kind + ":" + c.id;
            const eye = !profile.kids ? h("button", { class: "drawer-eye" + (hidden[k] ? " off" : ""), f: "dh-" + k, title: "Mostrar en el inicio", onclick: (e) => {
              e.stopPropagation();
              const p = me();
              p.hideCats = p.hideCats || {};
              if (p.hideCats[k]) delete p.hideCats[k];
              else p.hideCats[k] = 1;
              hidden[k] = p.hideCats[k];
              S.saveProfile(p);
              profile.hideCats = p.hideCats;
              changed2 = true;
              eye.classList.toggle("off", !!hidden[k]);
              eye.innerHTML = "";
              eye.appendChild(icon(hidden[k] ? "eyeOff" : "eye"));
              toast(hidden[k] ? "\xAB" + c.name + "\xBB ya no sale en el inicio" : "\xAB" + c.name + "\xBB vuelve a salir en el inicio");
            } }, icon(hidden[k] ? "eyeOff" : "eye")) : null;
            catsBox.appendChild(h(
              "div",
              { class: "drawer-cat" },
              h("button", { class: "drawer-item sub", f: "dc-" + k, onclick: () => go(kind, c.id) }, h("span", null, c.name)),
              eye
            ));
          });
        };
        group("movie", vc, "Pel\xEDculas");
        group("series", sc, "Series");
        if (!vc.length && !sc.length) catsBox.appendChild(h("p", { class: "muted small" }, "No hay categor\xEDas."));
      }, (e) => {
        catsBox.innerHTML = "";
        catsBox.appendChild(h("p", { class: "err" }, "No se pudieron cargar: " + e.message));
      });
    }
    function drawSearch() {
      const input = h("input", { class: "search-input", f: "search-input", type: "search", placeholder: profile.kids ? "\xBFQu\xE9 quieres ver?" : "T\xEDtulo, actor, g\xE9nero o a\xF1o\u2026", value: searchQ, autocomplete: "off" });
      const clear2 = h("button", { class: "tab icon-only search-clear", f: "search-clear", title: "Borrar", onclick: () => {
        input.value = "";
        run();
        focusEl(input);
      } }, icon("close"));
      const mic = available() ? h("button", { class: "tab icon-only search-mic", f: "search-mic", title: "Buscar por voz", onclick: () => listen2() }, icon("mic")) : null;
      const sugg = h("div", { class: "chips search-sugg" });
      const out = h("div", { class: "search-out vscroll" });
      const sfilt = load("mc.sfilt." + profile.id, { op: "any", age: 7, anim: profile.kids ? "all" : "no" });
      let lastList = [];
      const sbar = filterBar(profile, sfilt, () => {
        save("mc.sfilt." + profile.id, sfilt);
        run();
      }, { pool: () => lastList, kinds: true });
      content.appendChild(h(
        "div",
        { class: "search smart" },
        h(
          "div",
          { class: "search-top" },
          h("div", { class: "search-line" + (mic ? " with-mic" : "") }, icon("search", "search-ico"), input, clear2, mic),
          sbar
        ),
        sugg,
        out
      ));
      let pool = null;
      const loadPool = () => pool || (pool = Promise.all([src.items("movie", "__all"), src.items("series", "__all")]).then(([a, b]) => a.concat(b)));
      const watched = watchedSet(profile);
      const seenFn2 = (i) => isSeen(profile, i) || !!watched[i.key];
      let peopleT = null;
      const setQ = (q) => {
        input.value = q;
        remember2(profile.id, q);
        run();
      };
      const chip = (label2, fn, cls, ic) => h("button", { class: "chip " + (cls || ""), f: "sq-" + (cls || "c") + "-" + label2, onclick: fn }, ic ? icon(ic) : null, label2);
      const section = (title, el) => h("section", { class: "search-sec" }, h("h2", null, title), el);
      const openFromSearch = (i) => {
        remember2(profile.id, input.value);
        open(i);
      };
      function drawEmpty() {
        out.innerHTML = "";
        sugg.innerHTML = "";
        const hist = history(profile.id);
        if (hist.length) {
          out.appendChild(section("B\xFAsquedas recientes", h(
            "div",
            { class: "chips" },
            hist.map((x) => chip(x.q, () => setQ(x.q), "hist", "clock")),
            chip("Borrar historial", () => {
              clearHistory(profile.id);
              drawEmpty();
              focusEl(input);
            }, "ghost", "trash")
          )));
        }
        loadPool().then((all) => {
          if (input.value.trim()) return;
          out.appendChild(section("Ideas para buscar", h("div", { class: "chips" }, ideas(all, profile.kids).map((q) => chip(q, () => setQ(q), "idea", "sparkle")))));
          if (!profile.kids) out.appendChild(h(
            "p",
            { class: "muted small search-help" },
            "Puedes escribir el t\xEDtulo (aunque tenga faltas), un actor o actriz, o mezclar: g\xE9nero (comedia, terror, animaci\xF3n\u2026), ",
            "d\xE9cada o a\xF1o (a\xF1os 80, 2019), \xABpel\xEDculas\xBB o \xABseries\xBB, \xABmejor valoradas\xBB, \xABsin ver\xBB, \xABnuevas\xBB, \xABcl\xE1sicos\xBB. Y tambi\xE9n \xABparecidas a Batman\xBB o \xABcomedias como Shrek\xBB.",
            available() ? " Tambi\xE9n puedes buscar por voz con el micr\xF3fono \u{1F3A4}." : isLG() ? " Para buscar por voz en la tele LG: entra en la caja de b\xFAsqueda y pulsa el micr\xF3fono del teclado de la tele o del Magic Remote." : ""
          ));
        }, () => {
        });
      }
      const run = debounce(() => __async(null, null, function* () {
        searchQ = input.value;
        clear2.style.visibility = input.value ? "visible" : "hidden";
        const q = input.value.trim();
        if (q.length < 2) return drawEmpty();
        let all;
        try {
          all = yield loadPool();
        } catch (e) {
          out.innerHTML = "";
          out.appendChild(errorBox(e.message, run));
          return;
        }
        if (searchQ !== input.value) return;
        const r = search(all, q, seenFn2);
        if (r.f.like) return runLike(all, q, r);
        const animAsked = r.f.genres.some((g) => /Animación|Anime/.test(g[2]));
        const fx = animAsked && sfilt.anim === "no" ? Object.assign({}, sfilt, { anim: "all" }) : sfilt;
        lastList = r.list;
        const res = applyFilter(r.list, fx, profile);
        const hiddenAnim = fx.anim === "no" ? applyFilter(r.list, Object.assign({}, fx, { anim: "all" }), profile).length - res.length : 0;
        out.innerHTML = "";
        sugg.innerHTML = "";
        const hq = norm5(q);
        const hist = history(profile.id).filter((x) => norm5(x.q) !== hq && norm5(x.q).indexOf(hq) === 0).slice(0, 3);
        if (r.f.labels.length) sugg.appendChild(h("span", { class: "muted small understood" }, "Buscando: ", h("b", null, r.f.labels.concat(r.f.text.length ? ["\xAB" + r.f.text.join(" ") + "\xBB"] : []).join(" \xB7 "))));
        hist.forEach((x) => sugg.appendChild(chip(x.q, () => setQ(x.q), "hist", "clock")));
        const peopleBox = h("div");
        out.appendChild(peopleBox);
        clearTimeout(peopleT);
        if (r.f.text.length && r.f.text.join(" ").length >= 3) {
          peopleT = setTimeout(() => {
            searchPeople(r.f.text.join(" ")).then((ps) => __async(null, null, function* () {
              if (searchQ !== input.value || !ps.length) return;
              peopleBox.appendChild(section("Personas", h("div", { class: "hscroll row-items people-row" }, ps.map((p) => personCard(p, () => {
                remember2(profile.id, input.value);
                push2(PersonScreen(profile, p));
              })))));
              const who = ps.filter((p) => r.f.text.every((w) => norm5(p.name).indexOf(w) >= 0))[0];
              if (!who) return;
              let keys = [];
              try {
                keys = (yield person(who)).keys;
              } catch (e) {
                return;
              }
              if (searchQ !== input.value) return;
              const byKey = {};
              all.forEach((i) => byKey[i.key] = i);
              let theirs = keys.map((k) => byKey[k]).filter((i) => i && src.allowed(i));
              theirs = applyFilter(search(theirs, r.f.labels.length ? q.replace(new RegExp(r.f.text.map((w) => w.replace(/[^a-z0-9ñ]/g, "")).filter(Boolean).join("|") || "^$", "gi"), "") : "", seenFn2).list, fx, profile);
              if (!theirs.length) return;
              const none = out.querySelector(".search-none");
              if (none) none.remove();
              const g = h("div", { class: "grid search-grid" });
              peopleBox.appendChild(section("Con " + who.name + " (" + theirs.length + ")", g));
              fillGrid(g, theirs, openFromSearch, out);
            }), () => {
            });
          }, 300);
        }
        if (hiddenAnim) out.appendChild(animNote(hiddenAnim));
        if (!res.length) {
          const dym = didYouMean(all.filter(src.allowed), q);
          out.appendChild(h(
            "div",
            { class: "search-none" },
            h("p", { class: "muted" }, isActive(fx) ? "No hay nada con esta b\xFAsqueda y estos filtros." : "No se encontr\xF3 ning\xFAn t\xEDtulo."),
            dym ? h("p", null, "\xBFQuisiste decir ", h("button", { class: "chip on", f: "dym", onclick: () => setQ(dym.title) }, dym.title), "?") : null
          ));
          return;
        }
        s.pickAll = () => res.slice(0, 300);
        showResults(res.slice(0, 300), r.structured && !r.f.text.length ? r.f.labels.join(" \xB7 ") : "");
        if (r.dropped && r.dropped.length) out.insertBefore(h("p", { class: "muted small" }, "No se encontr\xF3 \xAB" + r.dropped.join(" ") + "\xBB; se muestran resultados parecidos."), out.firstChild);
      }), 250);
      let kindSel = "all";
      let kindQ = "";
      function showResults(res, label2) {
        if (kindQ !== input.value) {
          kindQ = input.value;
          kindSel = "all";
        }
        const box = h("div", { class: "search-results" });
        out.appendChild(box);
        const by = { movie: res.filter((i) => i.kind === "movie"), series: res.filter((i) => i.kind === "series") };
        const name = { movie: "Pel\xEDculas", series: "Series" };
        const head = (t) => (label2 ? label2 + " \xB7 " : "") + t;
        const draw = (fid) => {
          box.innerHTML = "";
          if (!by.movie.length || !by.series.length) {
            const k = by.movie.length ? "movie" : "series";
            const g = h("div", { class: "grid search-grid" });
            box.appendChild(section(head(name[k]) + " (" + res.length + ")", g));
            fillGrid(g, res, openFromSearch, out);
            return;
          }
          const tab2 = (k, t, n) => h(
            "button",
            { class: "chip kind-tab" + (kindSel === k ? " on" : ""), f: "kt-" + k, onclick: () => {
              kindSel = k;
              draw("kt-" + k);
            } },
            t,
            h("span", { class: "chip-n" }, String(n))
          );
          box.appendChild(h("div", { class: "chips kind-tabs" }, tab2("all", "Todo", res.length), tab2("movie", "Pel\xEDculas", by.movie.length), tab2("series", "Series", by.series.length)));
          if (kindSel !== "all") {
            const g = h("div", { class: "grid search-grid" });
            box.appendChild(section(head(name[kindSel]) + " (" + by[kindSel].length + ")", g));
            fillGrid(g, by[kindSel], openFromSearch, out);
          } else {
            const order = res[0].kind === "series" ? ["series", "movie"] : ["movie", "series"];
            const peek2 = document.documentElement.classList.contains("touch") ? 8 : 15;
            order.forEach((k) => {
              const g = h("div", { class: "grid search-grid" });
              box.appendChild(section(head(name[k]) + " (" + by[k].length + ")", g));
              fillGrid(g, by[k].slice(0, peek2), openFromSearch, out);
              if (by[k].length > peek2) {
                const inner = g.querySelector(".grid-inner") || g;
                inner.appendChild(moreCard("kind-" + k, by[k].length, () => {
                  kindSel = k;
                  draw("kt-" + k);
                  out.scrollTop = 0;
                }));
              }
            });
          }
          if (fid) {
            const t = box.querySelector('[data-fid="' + fid + '"]');
            if (t) focusEl(t);
          }
        };
        draw();
      }
      function animNote(n) {
        return h(
          "p",
          { class: "muted small anim-note" },
          (n === 1 ? "Hay 1 de dibujos animados oculta" : "Hay " + n + " de dibujos animados ocultas") + " (filtro \xABSin dibujos\xBB). ",
          h("button", { class: "chip small", f: "anim-show", onclick: () => {
            sfilt.anim = "all";
            save("mc.sfilt." + profile.id, sfilt);
            sbar.redraw();
            run();
          } }, "Mostrarlas tambi\xE9n")
        );
      }
      let likeSel = null;
      let likeQ = "";
      function runLike(all, q, r) {
        return __async(this, null, function* () {
          const allowed = all.filter(src.allowed);
          const cands = search(allowed, r.f.like, seenFn2).list.slice(0, 8);
          out.innerHTML = "";
          sugg.innerHTML = "";
          sugg.appendChild(h("span", { class: "muted small understood" }, "Buscando: ", h("b", null, r.f.labels.join(" \xB7 "))));
          if (!cands.length) {
            out.appendChild(h("div", { class: "search-none" }, h("p", { class: "muted" }, "No encuentro \xAB" + r.f.like + "\xBB en el servidor para buscar parecidas.")));
            return;
          }
          const words2 = norm5(r.f.like).split(" ");
          if (likeQ !== q) {
            likeQ = q;
            likeSel = null;
          }
          let strong = cands.filter((i) => words2.every((w) => norm5(i.title).indexOf(w) >= 0));
          if (!strong.length) strong = cands.slice(0, 1);
          const real = strong.filter((i) => !isAnim(i));
          if (sfilt.anim === "no" && real.length) strong = real;
          const bases = likeSel ? cands.filter((i) => likeSel.indexOf(i.key) >= 0) : strong.slice(0, 4);
          const box = h(
            "div",
            { class: "chips like-bases" },
            h("span", { class: "muted small" }, "Seg\xFAn: "),
            cands.slice(0, 6).map((i) => {
              const on = bases.indexOf(i) >= 0;
              return h("button", { class: "chip small" + (on ? " on" : ""), f: "lb-" + i.key, title: on ? "Quitar de la referencia" : "Usar como referencia", onclick: () => {
                let sel = bases.map((b) => b.key);
                sel = on ? sel.filter((k) => k !== i.key) : sel.concat(i.key);
                if (!sel.length) return;
                likeSel = sel;
                run();
                setTimeout(() => {
                  const t = out.querySelector('[data-fid="lb-' + i.key + '"]');
                  if (t) focusEl(t);
                }, 400);
              } }, on ? icon("check") : null, i.title + (i.year ? " (" + i.year + ")" : ""));
            })
          );
          out.appendChild(box);
          const wait = spinner("Buscando parecidas\u2026");
          out.appendChild(wait);
          let sim;
          try {
            sim = yield similarTo(bases, allowed, { limit: 150, server: 40 });
          } catch (e) {
            sim = [];
          }
          if (searchQ !== input.value) return;
          wait.remove();
          const rest = search(sim, q.replace(/\b(parecid[oa]s?|similar(es)?|como|estilo|rollo)\b.*$/i, ""), seenFn2, true).list;
          const animAsked = r.f.genres.some((g) => /Animación|Anime/.test(g[2])) || bases.length && bases.every(isAnim);
          const fx = animAsked && sfilt.anim === "no" ? Object.assign({}, sfilt, { anim: "all" }) : sfilt;
          lastList = rest;
          const res = applyFilter(rest, fx, profile);
          const hiddenAnim = fx.anim === "no" ? applyFilter(rest, Object.assign({}, fx, { anim: "all" }), profile).length - res.length : 0;
          if (hiddenAnim) out.appendChild(animNote(hiddenAnim));
          if (!res.length) {
            out.appendChild(h("div", { class: "search-none" }, h("p", { class: "muted" }, "No encuentro parecidas" + (isActive(fx) ? " con estos filtros." : "."))));
            return;
          }
          s.pickAll = () => res;
          showResults(res, "Parecidas a " + bases.map((b) => b.title).join(", "));
        });
      }
      function listen2() {
        const said = h("div", { class: "voice-text" }, "");
        const st3 = h("div", { class: "muted voice-st" }, "Te escucho\u2026 di por ejemplo \xABcomedias de los 90\xBB o \xABPok\xE9mon\xBB");
        let ctl = null;
        openModal(
          h(
            "div",
            { class: "voice-box" },
            h("div", { class: "voice-mic" }, icon("mic")),
            said,
            st3,
            h("div", { class: "btns center" }, h("button", { class: "btn", f: "voice-cancel", onclick: () => {
              if (ctl) ctl.stop();
              closeModal();
            } }, "Cancelar"))
          ),
          { focus: '[data-fid="voice-cancel"]', onClose: () => {
            if (ctl) ctl.stop();
          } }
        );
        const box = said.closest(".modal-bg");
        ctl = listen({
          onText(t, fin) {
            said.textContent = t;
            if (!fin) return;
            const q = t.trim().replace(/[.¿?¡!]+$/g, "");
            if (box && document.body.contains(box)) closeModal();
            input.value = q;
            remember2(profile.id, q);
            run();
            setTimeout(() => {
              const f = out.querySelector(".grid [data-f]");
              if (f) focusEl(f);
            }, 700);
          },
          onError(m) {
            if (!box || !document.body.contains(box)) return toast(m);
            st3.textContent = m;
            st3.className = "err voice-st";
            box.querySelector(".voice-mic").classList.add("off");
          },
          onEnd() {
            const m = box && box.querySelector(".voice-mic");
            if (m) m.classList.add("off");
          }
        });
      }
      input.addEventListener("input", run);
      input.addEventListener("keydown", (e) => {
        if (e.keyCode === 13) {
          e.preventDefault();
          e.stopPropagation();
          remember2(profile.id, input.value);
          const f = out.querySelector(".grid [data-f]") || out.querySelector("[data-f]");
          if (f) focusEl(f);
        }
      });
      run();
      setTimeout(() => focusEl(input), 0);
      if (voiceNext) {
        voiceNext = false;
        if (available()) setTimeout(listen2, 150);
      }
    }
    return s;
  }
  function moreCard(id, count, onClick) {
    return h(
      "div",
      { class: "card more", f: "more:" + id, onclick: onClick },
      h("div", { class: "poster" }, h("div", { class: "ph" }, icon("plus", "big"), h("span", null, count > 1 ? "Ver las " + count : "Ver m\xE1s"))),
      h("div", { class: "card-title" }, count > 1 ? "Ver todas" : "Ver m\xE1s")
    );
  }
  function ListScreen(profile, title, list, onClick, o) {
    o = o || {};
    list = dedupe(list);
    let mode2 = o.sort || "natural";
    const state2 = { op: "any", age: 7 };
    let grid, count;
    let shown = list;
    const refresh = () => {
      const sorted = mode2 === "natural" ? list : sortList(list, mode2);
      const l = applyFilter(sorted, state2, profile);
      shown = l;
      count.textContent = l.length === list.length ? list.length + (list.length === 1 ? " t\xEDtulo" : " t\xEDtulos") : l.length + " de " + list.length + " t\xEDtulos";
      if (!l.length) {
        grid.innerHTML = "";
        grid.appendChild(h("p", { class: "muted filter-empty" }, "No hay nada con estos filtros."));
      } else fillGrid(grid, l, onClick);
    };
    return {
      theme: profile.kids ? "kids" : "adult",
      noNav: true,
      focusFirst: ".grid [data-f]",
      pickAll: () => shown,
      render() {
        grid = h("div", { class: "grid vscroll" });
        count = h("span", { class: "muted small" });
        const mixed = list.some((i) => i.kind === "movie") && list.some((i) => i.kind === "series");
        const bar2 = filterBar(profile, state2, refresh, o.sort === null ? { pool: () => list, kinds: mixed } : {
          pool: () => list,
          kinds: mixed,
          sort: { get: () => mode2, set: (m) => {
            mode2 = m;
            if (o.onSort) o.onSort(m);
          }, natural: o.natural, naturalLabel: o.naturalLabel }
        });
        refresh();
        return h(
          "div",
          { class: "screen home list-screen" },
          h(
            "div",
            { class: "topbar" },
            h("button", { class: "tab icon-only", f: "list-back", title: "Volver", onclick: () => back() }, icon("back")),
            h("h1", { class: "list-title" }, title),
            count,
            h("span", { class: "spacer" }),
            h("button", { class: "tab icon-only pick-toggle", f: "list-pick", title: "Elegir varias y marcarlas como vistas", "aria-label": "Elegir varias", onclick: () => active() ? stop() : start(profile) }, icon("check"))
          ),
          h("div", { class: "content" }, h("div", { class: "search" }, bar2, grid))
        );
      }
    };
  }
  function fillGrid(grid, list, onClick, scroller) {
    list = dedupe(list);
    grid.innerHTML = "";
    const inner = h("div", { class: "grid-inner" });
    grid.appendChild(inner);
    let n = 0;
    const more = () => {
      list.slice(n, n + CHUNK).forEach((i, k) => {
        const c = card(i, onClick, { fid: "g:" + i.key });
        c.setAttribute("data-i", n + k);
        inner.appendChild(c);
      });
      n = Math.min(list.length, n + CHUNK);
    };
    more();
    inner.addEventListener("focusin", (e) => {
      const i = +(e.target.getAttribute("data-i") || 0);
      if (i > n - 14 && n < list.length) more();
    });
    const sc = scroller || grid;
    sc.addEventListener("scroll", () => {
      if (document.body.contains(inner) && sc.scrollTop + sc.clientHeight > sc.scrollHeight - 600 && n < list.length) more();
    });
  }

  // src/main.js
  hook2();
  setUploader((list) => linked() ? putLog(list, deviceInfo()) : Promise.resolve());
  setWhere(() => {
    const c = current();
    return c && c.logName ? c.logName : "";
  });
  function goProfiles(fromHome) {
    if (applyIfReady()) return;
    S.ensureAdmin();
    reset2();
    const cur = current();
    if (fromHome && cur && cur.isHome) push2(ProfilesScreen({ canBack: true }));
    else reset(ProfilesScreen());
    if (linked()) push().catch(() => {
    }).then(() => pull()).catch(() => {
    });
  }
  function migrateTheme() {
    if (localStorage.getItem("mc.themeMig") || Date.now() > Date.UTC(2026, 11, 28)) return;
    localStorage.setItem("mc.themeMig", "1");
    if (S.defaultTheme() === "pastel") S.setTheme("micine");
  }
  function migrateMembers() {
    const list = S.profiles();
    const j = list.filter((p) => p.id === "juntos" && !p.members && p.traktUse && p.traktUse.length)[0];
    if (!j) return;
    j.members = j.traktUse.slice();
    S.setProfiles(list);
  }
  function migrateProfiles() {
    const list = S.profiles();
    const old = list.filter((p) => p.id === "adultos")[0];
    if (!old || list.some((p) => p.id === "pablo" || p.id === "esther")) return;
    if (old.name === "Adultos") old.name = "Juntos";
    old.traktUse = ["pablo", "esther"];
    list.unshift(
      { id: "pablo", name: "Pablo", color: COLORS[1], kids: false, age: 18, admin: true },
      { id: "esther", name: "Esther", color: COLORS[2], kids: false, age: 18 }
    );
    S.setProfiles(list);
  }
  function migrateColors() {
    const list = S.profiles();
    let changed2 = false;
    list.forEach((p) => {
      const i = OLD_COLORS.indexOf(p.color);
      if (i >= 0) {
        p.color = COLORS[i];
        changed2 = true;
      }
    });
    if (changed2) S.setProfiles(list);
  }
  function restart() {
    return __async(this, null, function* () {
      if (linked()) {
        reset({ theme: "adult", noNav: true, render: () => h("div", { class: "screen center" }, spinner("Cargando\u2026")) });
        yield pullQuick(5e3);
      }
      migrateProfiles();
      migrateMembers();
      S.refreshGroups();
      migrateColors();
      migrateTheme();
      let cfg = S.cfg();
      if (!cfg && enabled() && !linked()) return reset(LinkScreen(restart, () => reset(LoginScreen(afterLogin))));
      if (cfg && cfg.user && cfg.pass && !cfg.token && !cfg.oldServer) {
        try {
          Object.assign(cfg, yield login(cfg));
          S.setCfg(cfg);
        } catch (e) {
        }
      }
      if (cfg && OLD_SERVERS.test(cfg.server || "")) {
        S.setCfg(Object.assign({}, cfg, { server: DEFAULT_SERVER, user: "", pass: "", token: null, userId: null, type: null, oldServer: cfg.server }));
        return reset(LoginScreen(afterLogin));
      }
      if (!cfg) return reset(LoginScreen(afterLogin));
      setConfig(cfg);
      start2();
      if (!S.profiles().length) return firstRun();
      goProfiles();
    });
  }
  function afterLogin() {
    start2();
    if (!S.profiles().length) firstRun();
    else goProfiles();
  }
  function firstRun() {
    return __async(this, null, function* () {
      reset({ theme: "adult", render: () => h("div", { class: "screen center" }, spinner("Preparando perfiles\u2026")) });
      let vc = [];
      let sc = [];
      try {
        [vc, sc] = yield Promise.all([vodCategories(), seriesCategories()]);
      } catch (e) {
      }
      const cats = { vod: suggestKidCats(vc), series: suggestKidCats(sc) };
      S.setProfiles([
        { id: "pablo", name: "Pablo", color: COLORS[1], kids: false, age: 18, admin: true },
        { id: "esther", name: "Esther", color: COLORS[2], kids: false, age: 18 },
        { id: "juntos", name: "Juntos", color: COLORS[0], kids: false, age: 18, traktUse: ["pablo", "esther"] },
        { id: "marc", name: "Marc", color: COLORS[4], kids: true, age: 5, cats: JSON.parse(JSON.stringify(cats)) },
        { id: "leo", name: "Leo", color: COLORS[3], kids: true, age: 3, cats: JSON.parse(JSON.stringify(cats)) }
      ]);
      reset({
        theme: "adult",
        render: () => h(
          "div",
          { class: "screen center" },
          h(
            "div",
            { class: "login-box" },
            h("h1", { class: "title" }, "\xA1Listo!"),
            h("p", null, 'Creamos los perfiles de Pablo, Esther, Juntos, Marc (5 a\xF1os) y Leo (3 a\xF1os). Puedes cambiarlos cuando quieras en "Administrar perfiles".'),
            h("p", null, "Crea un PIN de 4 n\xFAmeros para que los ni\xF1os no puedan entrar a los perfiles de adultos."),
            h(
              "div",
              { class: "btns" },
              h("button", { class: "btn primary", f: "mkpin", onclick: () => askPin("Elige un PIN de 4 n\xFAmeros", (a) => {
                askPin("Repite el PIN", (b) => {
                  if (a === b) {
                    S.setPin(a);
                    goProfiles();
                  } else askPin("No coincid\xEDan. Elige un PIN de 4 n\xFAmeros", () => {
                  }, { check: false });
                }, { check: false });
              }, { check: false }) }, "Crear PIN"),
              h("button", { class: "btn", f: "skip", onclick: goProfiles }, "Ahora no")
            )
          )
        )
      });
    });
  }
  function openProfile(p) {
    const cur = current();
    if (cur && cur.isProfiles && cur.canBack) reset(ProfilesScreen());
    if (!p.kids) return push2(HomeScreen(p, null));
    push2(KidsPrepScreen(p));
  }
  function KidsPrepScreen(p) {
    let cancelled = false;
    let skip = false;
    const s = {
      theme: "kids",
      pid: p.id,
      render() {
        const msg = h("div", { class: "prep-msg" }, "Buscando pel\xEDculas y series para " + p.name + "\u2026");
        const bar2 = h("i", { style: { width: "0%" } });
        const box = h(
          "div",
          { class: "screen center" },
          h(
            "div",
            { class: "login-box kids-prep" },
            h("h1", { class: "title" }, "\xA1Hola, " + p.name + "!"),
            msg,
            h("div", { class: "pbar big" }, bar2),
            h("button", { class: "btn", f: "skipprep", onclick: () => {
              skip = true;
            } }, "Entrar ya")
          )
        );
        run(msg, bar2, box);
        return box;
      },
      destroy() {
        cancelled = true;
      }
    };
    function run(msg, bar2, box) {
      return __async(this, null, function* () {
        let data;
        try {
          data = yield kidsCatalog(p);
        } catch (e) {
          box.innerHTML = "";
          box.appendChild(errorBox("No se pudo cargar: " + e.message, () => replace(KidsPrepScreen(p))));
          return;
        }
        if (cancelled) return;
        if (hasTmdb()) {
          const all = data.movie.concat(data.series);
          msg.textContent = "Comprobando qu\xE9 t\xEDtulos son para la edad de " + p.name + "\u2026 (solo tarda la primera vez)";
          yield checkAll(all, (d, t) => {
            bar2.style.width = Math.round(d / t * 100) + "%";
            msg.textContent = "Revisando t\xEDtulos: " + d + " de " + t;
          }, () => cancelled || skip);
          if (skip && !cancelled) checkAll(all);
        }
        if (!cancelled) replace(HomeScreen(p, data));
      });
    }
    return s;
  }
  var pendingUpd = false;
  function updatePopup(st3) {
    if (!st3 || !st3.ready && !st3.apk) {
      pendingUpd = false;
      return;
    }
    const scr = current();
    if (scr && scr.theme === "player" || document.querySelector(".modal-bg")) {
      pendingUpd = true;
      return;
    }
    pendingUpd = false;
    const v = st3.ready ? "w" + st3.ready.v : "a" + st3.apk.android;
    const later = laterInfo();
    if (later.v === v && Date.now() - later.ts < 12 * 3600 * 1e3) return;
    if (st3.ready && scr && scr.isProfiles) return applyNow();
    const notes = st3.ready ? st3.ready.notes : st3.apk.notes;
    openModal([
      h(
        "div",
        { class: "upd-pop" },
        h("div", { class: "upd-badge" }, "\u2728"),
        h("h2", { class: "modal-title" }, st3.ready ? "\xA1Hay una versi\xF3n nueva de Mi Cine!" : "Hay una versi\xF3n nueva de la app de Android"),
        notes ? h("p", { class: "upd-notes" }, notes) : null,
        h("p", { class: "muted small" }, st3.ready ? "Se pone en un segundo y no se pierde nada: perfiles, listas y lo visto siguen igual." : "Hay que instalarla una vez (Android te pedir\xE1 confirmaci\xF3n). No se pierde nada."),
        h(
          "div",
          { class: "btns center" },
          h("button", { class: "btn primary", f: "upd-now", onclick: () => {
            closeModal();
            if (st3.ready) applyNow();
            else if (!installApk()) toast("Descarga el APK nuevo desde la p\xE1gina de Mi Cine");
          } }, st3.ready ? "Actualizar ahora" : "Instalar"),
          h("button", { class: "btn", f: "upd-later", onclick: () => {
            setLater(v);
            closeModal();
            toast("Se pondr\xE1 sola la pr\xF3xima vez que vuelvas a la pantalla de perfiles");
          } }, "M\xE1s tarde")
        )
      )
    ], { focus: '[data-fid="upd-now"]', onClose: () => setLater(v) });
  }
  function detectGap() {
    const d = document.createElement("div");
    d.style.cssText = "display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden";
    d.appendChild(document.createElement("div"));
    d.appendChild(document.createElement("div"));
    document.body.appendChild(d);
    const ok = d.scrollHeight === 1;
    d.remove();
    if (!ok) document.documentElement.classList.add("nogap");
  }
  function isTV() {
    try {
      if (window.AndroidApp && window.AndroidApp.isTV) return !!window.AndroidApp.isTV();
    } catch (e) {
    }
    return !!window.webOS || /Web0S|webOS|SmartTV|SMART-TV|AFT|BRAVIA|GoogleTV|Android TV/i.test(navigator.userAgent);
  }
  function sizeUI() {
    const root3 = document.documentElement;
    const w = window.innerWidth;
    const hgt = window.innerHeight;
    const tv = isTV();
    const touch = !tv && ("ontouchstart" in window || window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    const portrait = hgt > w;
    let base3;
    if (tv || !touch && w >= 1200) base3 = w / 120;
    else base3 = Math.max(9, Math.min(w / (portrait ? 40 : 80), 15));
    root3.style.fontSize = base3 + "px";
    root3.classList.toggle("tv", tv);
    root3.classList.toggle("touch", !tv && (touch || w < 1200));
    root3.classList.toggle("portrait", portrait);
  }
  function initCloud() {
    setSaveHook(changed);
    onRemoteChange((keys) => {
      if (keys.indexOf("mc.cfg") >= 0 && S.cfg()) setConfig(S.cfg());
      const scr = current();
      if (scr && scr.isProfiles && keys.some((k) => /^mc\.(profiles|pin|theme)$/.test(k))) {
        if (scr.canBack) replace(ProfilesScreen({ canBack: true }));
        else goProfiles();
      }
    });
    startAuto(() => {
      const scr = current();
      return !!(scr && scr.theme === "player");
    });
  }
  function boot() {
    initCloud();
    sizeUI();
    window.addEventListener("resize", sizeUI);
    detectGap();
    initKeys();
    if (/[?&]reset\b/.test(location.search)) localStorage.clear();
    restart();
    setTimeout(bootOk, 4e3);
    startAuto2((st3) => updatePopup(st3));
    setInterval(() => {
      if (pendingUpd) updatePopup(getState());
    }, 15e3);
  }
  function voiceKey() {
    const scr = current();
    if (scr && scr.voice) scr.voice();
  }
  window.MiCine = Object.assign(window.MiCine || {}, { back, key: pressKey, nativeDone, voiceKey, updateMsg: (m) => window.MiCineUpdate && window.MiCineUpdate(m) });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
