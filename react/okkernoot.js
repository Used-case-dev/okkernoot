/* The small script behind the parts of Okkernoot: menus, messages, tooltips and lists that move. Once per project. */
if (typeof window !== "undefined" && !window.ContentFirst) {
(function () {
  var api = {};
  /* gedeelde hulp: tooltips op iconknoppen werken met data-tip in CSS; dit zet de juiste kant bij de rand */
  api.placeTips = function (root) {
    (root || document).querySelectorAll("[data-tip]").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < 40 && !el.getAttribute("data-tip-side")) el.setAttribute("data-tip-side", "bottom");
    });
  };
  /* The tooltip, for a mouse, a finger and the keyboard. It lies on top of the page, so the edge of a menu, a card or the screen never cuts it off.
     In a dialog it hangs in that dialog, because a dialog lies on top of everything. */
  function bubbleFor(el) {
    var t = document.createElement("span"), cs = getComputedStyle(el); t.className = "cf-tipf"; t.setAttribute("aria-hidden", "true");
    ["--action", "--on-action"].forEach(function (n) { var v = cs.getPropertyValue(n); if (v) t.style.setProperty(n, v); });
    (el.closest("dialog[open], [popover]") || document.body).appendChild(t); fit(t, el); return t;
  }
  function fit(t, el) {
    var r = el.getBoundingClientRect(), w, h, up; t.textContent = el.getAttribute("data-tip"); t.style.left = t.style.top = "0px";
    w = t.offsetWidth; h = t.offsetHeight; up = el.getAttribute("data-tip-side") !== "bottom" && r.top - h - 8 > 4; if (!up && r.bottom + h + 8 > innerHeight) up = r.top - h - 8 > 4;
    t.style.left = Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2)) + "px"; t.style.top = (up ? r.top - h - 8 : r.bottom + 8) + "px";
    var q = t.getBoundingClientRect(), x = parseFloat(t.style.left), y = parseFloat(t.style.top); if (Math.abs(q.left - x) + Math.abs(q.top - y) > 1) { t.style.left = 2 * x - q.left + "px"; t.style.top = 2 * y - q.top + "px"; } // a box around it that moves or scales
  }
  /* WebGL on one canvas. frag gets: uniform vec2 r (size), float t (seconds), vec2 m (pointer, -1 to 1) and every key of opts.u.
     Draws only while visible, one still frame with reduced motion. Returns { set(name, value), draw() }. */
  api.shader = function (cv, frag, opts) {
    opts = opts || {}; var gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: !!opts.keep }), u = {}, vals = opts.u || {}, still = matchMedia("(prefers-reduced-motion: reduce)").matches, on = false, raf = 0, t0 = performance.now(), m = [0, 0];
    if (!gl) { cv.classList.add("is-flat"); return { set: function () {}, draw: function () {}, pointer: function () {} }; }
    function sh(type, src) { var x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, "precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;" + frag)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "a"); var loc = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    function U(n) { return n in u ? u[n] : (u[n] = gl.getUniformLocation(pr, n)); }
    function size() { var d = Math.min(opts.dpr || 2, window.devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (w && h && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; } }
    function draw(now) {
      raf = 0; size(); gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U("r"), cv.width, cv.height); gl.uniform1f(U("t"), still ? 3 : ((now || performance.now()) - t0) / 1000); gl.uniform2f(U("m"), m[0], m[1]);
      for (var k in vals) { var v = vals[k]; if (typeof v === "number") gl.uniform1f(U(k), v); else gl["uniform" + v.length + "fv"](U(k), v); }
      gl.drawArrays(gl.TRIANGLES, 0, 3); if (opts.frame) opts.frame(vals); if (on && !still) raf = requestAnimationFrame(draw);
    }
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { on = e[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(draw); }).observe(cv); else { on = true; raf = requestAnimationFrame(draw); }
    return { set: function (k, v) { vals[k] = v; if (still || !on) draw(); }, pointer: function (x, y) { m = [x, y]; if (still) draw(); }, draw: draw };
  };
  /* Change the page without a jump: smooth(function () { change it }, ".row"). What stays slides to its new place, the rest fades.
     The second value is a selector or a list of elements. What stands next to them moves along by itself.
     An element that is drawn again is recognised by data-key, its id or its text.
     Without View Transitions, or with reduced motion, it just changes. */
  var vtNow = null, vtId = 0;
  api.smooth = function (change, sel) {
    if (!document.startViewTransition || document.visibilityState === "hidden" || matchMedia("(prefers-reduced-motion: reduce)").matches) { change(); return; }
    var named = [];
    function list() {
      var a = [].slice.call(!sel ? [] : typeof sel === "string" ? document.querySelectorAll(sel) : sel, 0, 60).filter(function (e) { return e.nodeType === 1 && e.isConnected; }), out = a.slice(), seen = a.map(function (e) { return e.parentNode; });
      /* the neighbours of the rows, and those of the boxes around them */
      a.slice(0, 1).concat(a.slice(-1)).forEach(function (e) {
        for (var n = e; n.parentNode && n !== document.body; n = n.parentNode) [].slice.call(n.parentNode.children, 0, 30).forEach(function (q) {
          if (q !== n && out.indexOf(q) < 0 && !/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(q.tagName) && !q.classList.contains("cf-toaster") && !a.some(function (r) { return q.contains(r); }) && out.length < 90) out.push(q);
        });
      });
      return out;
    }
    function name() {
      var used = {};
      list().forEach(function (el) {
        if (!el._vt) {
          var k = el.dataset.key || el.id || el.className + el.textContent.trim().slice(0, 60), h = 7; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0;
          el._vt = "s" + h; if (used[el._vt]) el._vt = "u" + ++vtId;
        }
        if (used[el._vt] || !el.getClientRects().length) return;
        used[el._vt] = 1; el.style.viewTransitionName = el._vt; named.push(el);
      });
    }
    function clear() { named.forEach(function (el) { el.style.viewTransitionName = ""; }); named = []; }
    if (vtNow) vtNow.clear();
    document.documentElement.classList.add("cf-smooth"); name();
    var now = vtNow = { clear: clear }, vt = document.startViewTransition(function () { change(); clear(); name(); });
    function end() { clear(); if (vtNow !== now) return; vtNow = null; document.documentElement.classList.remove("cf-smooth"); }
    vt.ready.catch(function () {}); vt.finished.then(end, end);
  };
  /* Gedeelde acties: één attribuut op een knop, zodat elke knop in een voorbeeld antwoord geeft.
     data-do="toast:Tekst"        melding onderin
     data-do="busy:Klaar"         draait even, toont Klaar en gaat terug
     data-do="copy:tekst"         kopieert; copy:.sel pakt de tekst van het dichtstbijzijnde element
     data-do="remove:.rij:Tekst"  haalt de rij weg, met Ongedaan maken in de melding
     data-do="fold:.sel"          klapt het vlak in of uit met is-folded
     data-do="press"              zet aria-pressed om
     data-do="menu:Een|Twee"      klein menu; de keuze komt in de knop als die data-set heeft, anders in een melding
     In een echte app komt hier de echte actie. */
  function near(el, sel) { for (var n = el; n && n !== document; n = n.parentNode) { if (n.matches && n.matches(sel)) return n; var h = n.querySelector && n.querySelector(sel); if (h) return h; } return null; }
  api.toast = function (text, action, onAction) {
    var box = document.querySelector(".cf-toaster");
    if (!box) { box = document.createElement("div"); box.className = "cf-toaster"; box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
    var t = document.createElement("div"); t.className = "cf-toast"; t.textContent = text;
    var gone = function () { t.classList.add("is-out"); setTimeout(function () { t.remove(); }, 220); };
    if (action) { var b = document.createElement("button"); b.type = "button"; b.dataset.part = "undo"; b.textContent = action; b.onclick = function (e) { e.stopPropagation(); onAction(); gone(); }; t.appendChild(b); }
    while (box.children.length > 1) box.firstChild.remove();
    box.appendChild(t); setTimeout(gone, action ? 5000 : 2600);
  };
  api.copy = function (text) { try { navigator.clipboard.writeText(text).catch(function () {}); } catch (e) {} api.toast("Copied"); };
  api.remove = function (row, text) {
    var par = row.parentNode, next = row.nextSibling, all = [].slice.call(par.children);
    api.smooth(function () { row.remove(); }, all);
    api.toast(text || "Deleted", "Undo", function () { api.smooth(function () { par.insertBefore(row, next && next.parentNode === par ? next : null); }, all); });
  };
  function close(m) { m._for.setAttribute("aria-expanded", "false"); m.classList.add("is-out"); setTimeout(function () { m.remove(); }, 150); }
  api.menu = function (b, items, pick) {
    var open = document.querySelector(".cf-domenu:not(.is-out)"); if (open) { var same = open._for === b; close(open); if (same) return; }
    var m = document.createElement("div"); m.className = "cf-pop cf-domenu"; m.setAttribute("role", "menu"); m._for = b;
    var now = (b.innerText || "").trim();
    items.forEach(function (x) { var o = document.createElement("button"); o.type = "button"; o.className = "cf-listbox__o"; o.dataset.part = "menu-item"; o.setAttribute("role", "menuitem"); o.textContent = x; if (x === now) o.classList.add("is-active"); o.onclick = function (e) { e.stopPropagation(); close(m); b.focus(); pick(x); }; m.appendChild(o); });
    document.body.appendChild(m); b.setAttribute("aria-expanded", "true");
    var r = b.getBoundingClientRect(), W = document.documentElement.clientWidth, H = window.innerHeight;
    m.style.minWidth = Math.max(160, r.width) + "px";
    m.style.left = Math.max(8, Math.min(r.left, W - m.offsetWidth - 8)) + window.scrollX + "px";
    m.style.top = (r.bottom + 6 + m.offsetHeight > H && r.top > m.offsetHeight + 8 ? r.top - m.offsetHeight - 6 : r.bottom + 6) + window.scrollY + "px";
    if (m.firstChild) m.firstChild.focus({ preventScroll: true });
  };
  var act = function (b) {
    var v = b.getAttribute("data-do"), i = v.indexOf(":"), k = i < 0 ? v : v.slice(0, i), a = i < 0 ? "" : v.slice(i + 1);
    if (k === "toast") return api.toast(a);
    if (k === "press") return b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
    if (k === "copy") { var c = /^[.#]/.test(a) && near(b, a); return api.copy(c ? (c.value || c.innerText).trim() : a); }
    if (k === "fold") { var f = near(b, a); if (!f) return; var on = f.classList.toggle("is-folded"); b.setAttribute("aria-expanded", !on); return; }
    if (k === "remove") { var j = a.indexOf(":"), s = j < 0 ? a : a.slice(0, j), row = b.closest(s); return row && api.remove(row, j < 0 ? "" : a.slice(j + 1)); }
    if (k === "menu") return api.menu(b, a.split("|"), function (x) {
      if (!b.hasAttribute("data-set")) return api.toast(x);
      var tn = [].filter.call(b.childNodes, function (n) { return n.nodeType === 3 && n.data.trim(); })[0];
      if (tn) tn.data = x + (/\s$/.test(tn.data) ? " " : ""); else b.textContent = x;
    });
    if (k === "busy") {
      if (b._busy) return; b._busy = true; var html = b.innerHTML, w = b.offsetWidth; b.style.minWidth = w + "px"; b.innerHTML = '<span class="cf-spin"></span>'; b.setAttribute("aria-busy", "true");
      /* the button grows or shrinks to the new text */
      var fit = function (from) { b.style.minWidth = ""; var to = b.offsetWidth; if (b.animate && Math.abs(to - from) > 1) b.animate([{ width: from + "px" }, { width: to + "px" }], { duration: 260, easing: "cubic-bezier(.22,1,.36,1)" }); };
      setTimeout(function () { b.removeAttribute("aria-busy"); b.textContent = a || "Done"; fit(w); }, 700);
      setTimeout(function () { var wide = b.offsetWidth; b.innerHTML = html; fit(wide); b._busy = false; }, 2300);
    }
  };
  if (typeof document !== "undefined") {
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-do]"), m = document.querySelector(".cf-domenu:not(.is-out)");
      if (m && !m._for.contains(e.target) && !m.contains(e.target)) { close(m); }
      if (!b || b.disabled) return;
      if (b.tagName === "A" || b.type === "submit") e.preventDefault();
      act(b);
    });
    document.addEventListener("keydown", function (e) {
      var m = document.querySelector(".cf-domenu:not(.is-out)"); if (!m) return;
      if (e.key === "Escape") { m._for.focus(); close(m); return; }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault(); var o = [].slice.call(m.children), i = o.indexOf(document.activeElement); o[(i + (e.key === "ArrowDown" ? 1 : -1) + o.length) % o.length].focus();
    });
  }
  /* stijl van de hele library: content, brutal, editorial of glass */
  var root = document.documentElement, base = null;
  api.setStyle = function (s) {
    if (base === null) base = root.getAttribute("data-theme") || "light";
    if (!s || s === "content") root.setAttribute("data-theme", base);
    else root.setAttribute("data-theme", s);
  };
  try { var saved = localStorage.getItem("cf-style"); if (saved && saved !== "content") api.setStyle(saved); } catch (e) {}
  try { window.addEventListener("storage", function (e) { if (e.key === "cf-style") api.setStyle(e.newValue); }); } catch (e) {}
  try { new BroadcastChannel("cf-style").onmessage = function (e) { api.setStyle(e.data); }; } catch (e) {}
  if (typeof document !== "undefined") {
    var run = function () { try { api.placeTips(); } catch (e) {} };
    /* The focus ring is for the keyboard: after a click or a tap there is none, also when a script moves the focus. */
    addEventListener("pointerdown", function () { document.documentElement.setAttribute("data-pointer", ""); }, true);
    addEventListener("keydown", function (e) { if (!e.metaKey && !e.ctrlKey && !e.altKey && /^(Tab|Arrow|Home|End|Enter| )/.test(e.key)) document.documentElement.removeAttribute("data-pointer"); }, true);
    /* A touch screen has no pointer that can rest on a button. There a tap shows the tooltip for a moment, and a long press for as long as you hold.
       Not on a button that opens something: what opens is the answer. */
    var tip = null, tipT = 0, held = false, finger = false, bubble = null,
      hide = function () { clearTimeout(tipT); if (tip) tip.classList.remove("is-tip"); if (bubble) bubble.remove(); tip = bubble = null; held = false; },
      show = function (el, ms) { hide(); if (!el.isConnected || !el.getAttribute("data-tip")) return; tip = el; bubble = bubbleFor(el); el.classList.add("is-tip"); if (ms) tipT = setTimeout(hide, ms); };
    document.addEventListener("pointerdown", function (e) {
      finger = e.pointerType !== "mouse"; if (!finger) return;
      root.setAttribute("data-touch", ""); hide(); var el = e.target.closest && e.target.closest("[data-tip]"); if (el) tipT = setTimeout(function () { show(el); held = true; }, 380);
    }, true);
    addEventListener("scroll", function () { if (tip) hide(); }, { capture: true, passive: true });
    /* A mouse that rests on something, or the keyboard that stands on it, shows the same tooltip. The words may change while it is there: Copy, then Copied. */
    var on = null, card = null, wait = 0, watch = 0, last = 0, words = "", CAN = ".cf-tip[data-tip], .cf-ib[data-tip]",
      off = function () { clearTimeout(wait); clearInterval(watch); if (card) { card.remove(); last = Date.now(); } on = card = null; },
      put = function () { if (!on || !on.isConnected || !on.getAttribute("data-tip")) return off(); words = on.getAttribute("data-tip"); card = bubbleFor(on); clearInterval(watch); watch = setInterval(function () { if (!on || !on.isConnected || !on.matches(":hover, :focus-visible") || on.getAttribute("aria-expanded") === "true") return off(); if (on.getAttribute("data-tip") !== words) { words = on.getAttribute("data-tip"); if (words) fit(card, on); else off(); } }, 120); },
      rest = function (el) { if (el === on) return; var quick = card || Date.now() - last < 260; off(); if (!el) return; on = el; wait = setTimeout(put, quick ? 0 : 350); };
    root.setAttribute("data-tips", "");
    document.addEventListener("pointerover", function (e) { if (e.pointerType !== "mouse") return; root.removeAttribute("data-touch"); rest(e.target.closest ? e.target.closest(CAN) : null); }, true);
    document.documentElement.addEventListener("pointerleave", off); addEventListener("blur", off);
    document.addEventListener("focusin", function (e) { if (e.target.matches && e.target.matches(CAN) && e.target.matches(":focus-visible")) rest(e.target); });
    document.addEventListener("focusout", off);
    addEventListener("scroll", function () { if (card) off(); }, { capture: true, passive: true });
    ["pointerup", "pointercancel"].forEach(function (n) { document.addEventListener(n, function () { if (held) { held = false; tipT = setTimeout(hide, 1200); } else if (!tip) clearTimeout(tipT); }, true); });
    /* A finger cannot hover either. What a rule shows on :hover shows after a tap on that thing, until you tap somewhere else: the first touch
       gives every :hover rule a second one with .is-touch, and a tap puts that class on what you tapped and everything around it. */
    var copied = false, chain = [], from = null,
      copy = function (box) {
        for (var i = box.cssRules.length - 1; i >= 0; i--) {
          var r = box.cssRules[i];
          if (r.selectorText && r.selectorText.indexOf(":hover") >= 0) { try { box.insertRule(r.selectorText.replace(/:hover/g, ".is-touch") + "{" + r.style.cssText + "}", i + 1); } catch (x) { /* a selector this browser does not know */ } }
          else if (r.cssRules && r.cssRules.length && r.insertRule) copy(r);
        }
      };
    document.addEventListener("pointerdown", function (e) {
      from = e.pointerType === "mouse" ? null : [e.clientX, e.clientY]; if (!from || copied) return; copied = true;
      [].forEach.call(document.styleSheets, function (x) { try { copy(x); } catch (y) { /* from another site */ } });
    }, true);
    document.addEventListener("pointerup", function (e) {
      if (!from || Math.abs(e.clientX - from[0]) + Math.abs(e.clientY - from[1]) > 12) return;
      var at = e.target, x, rest = function (n, el, b) { el.dispatchEvent(new PointerEvent(n, { bubbles: b, pointerType: "mouse", clientX: e.clientX, clientY: e.clientY })); };
      chain.forEach(function (y) { y.classList.remove("is-touch"); if (!y.contains(at)) rest("pointerleave", y, false); }); chain = [];
      for (x = at; x && x !== document.body && x.classList; x = x.parentElement) { x.classList.add("is-touch"); chain.push(x); }
      /* A chart that follows the pointer shows what you tapped and keeps showing it, as if a mouse rests there. */
      setTimeout(function () { if (!at.isConnected || at.closest("button, a, input, textarea, select, [contenteditable]")) return; if (at.closest("svg")) rest("pointerover", at, true); rest("pointermove", at, true); }, 0);
    }, true);
    document.addEventListener("click", function (e) {
      var el = finger && e.target.closest && e.target.closest("[data-tip]"); if (!el || tip === el) return;
      setTimeout(function () { if (el.getAttribute("aria-expanded") !== "true" && !el.hasAttribute("aria-haspopup")) show(el, 1500); }, 30);
    }, true);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  }
  // Things that travel between boxes. nodes: {id:{t:title,s:second line,i:icon,x,y and mx,my for a phone, all 0 to 1}}, links: [[from,to,bend]]
  api.flow = function (el, o) {
    var NS = "http://www.w3.org/2000/svg", calm = matchMedia("(prefers-reduced-motion: reduce)").matches, box = {}, line = {}, seen = 0, wake = [], svg = document.createElementNS(NS, "svg");
    el.classList.add("cf-flw"); svg.setAttribute("aria-hidden", "true"); el.appendChild(svg);
    o.links.forEach(function (l) { var p = document.createElementNS(NS, "path"); svg.appendChild(p); line[l[0] + ">" + l[1]] = { p: p, l: l }; });
    Object.keys(o.nodes).forEach(function (id) {
      var n = o.nodes[id], d = document.createElement(n.b ? "button" : "div"); if (n.b) { d.type = "button"; d.dataset.part = "step"; }
      d.className = "cf-flw__n" + (n.c ? " " + n.c : ""); d.innerHTML = (n.i ? "<i>" + n.i + "</i>" : "") + "<b></b><small></small>";
      d.children[n.i ? 1 : 0].textContent = n.t; d.lastElementChild.textContent = n.s || ""; el.appendChild(d); box[id] = d;
    });
    function draw() {
      var ph = el.clientWidth < 620, W = el.clientWidth, H = ph && o.mh || o.h; el.style.height = H + "px"; svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      Object.keys(box).forEach(function (id) {
        var n = o.nodes[id], x = (ph && n.mx != null ? n.mx : n.x) * W, y = (ph && n.my != null ? n.my : n.y) * H, w = box[id].offsetWidth / 2;
        x = Math.max(w + 1, Math.min(W - w - 1, x)); n.at = [x, y]; box[id].style.left = x + "px"; box[id].style.top = y + "px";
      });
      Object.keys(line).forEach(function (k) {
        var l = line[k].l, a = o.nodes[l[0]].at, b = o.nodes[l[1]].at, q = l[2] || 0, dx = b[0] - a[0], dy = b[1] - a[1];
        line[k].p.setAttribute("d", line[k].d = "M" + a.join(" ") + "Q" + ((a[0] + b[0]) / 2 - dy * q) + " " + ((a[1] + b[1]) / 2 + dx * q) + " " + b.join(" "));
      });
    }
    var F = {
      box: box, calm: calm,
      set: function (id, c, s) { box[id].className = "cf-flw__n" + (c ? " " + c : ""); if (s != null) box[id].lastElementChild.textContent = s; },
      wait: function (ms) { return new Promise(function (r) { setTimeout(r, calm ? 0 : ms); }); },
      send: function (a, b, text, ms) {
        var k = line[a + ">" + b], back = !k; if (back) k = line[b + ">" + a]; if (calm || !k) return Promise.resolve();
        var L = k.p.getTotalLength(), g = k.p.cloneNode(), s = Math.min(70, L * .4), t = { duration: ms || 700, easing: "cubic-bezier(.5,.05,.3,1)", fill: "forwards" }, d = document.createElement("span");
        g.setAttribute("class", "go"); g.style.strokeDasharray = s + " " + (L + s); svg.appendChild(g); d.className = "cf-flw__p" + (text ? " is-t" : ""); d.textContent = text || ""; d.style.offsetPath = 'path("' + k.d + '")'; el.appendChild(d);
        g.animate(back ? [{ strokeDashoffset: -L }, { strokeDashoffset: 0 }] : [{ strokeDashoffset: s }, { strokeDashoffset: s - L }], t);
        return d.animate(back ? [{ offsetDistance: "100%" }, { offsetDistance: "0%" }] : [{ offsetDistance: "0%" }, { offsetDistance: "100%" }], t).finished.catch(function () {}).then(function () { g.remove(); d.remove(); });
      },
      seen: function () { return seen ? Promise.resolve() : new Promise(function (r) { wake.push(r); }); },
      loop: function (fn) { (function go() { F.seen().then(fn).then(function (stop) { if (el.isConnected && !calm && stop !== true) go(); }); })(); }
    };
    new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; if (seen) wake.splice(0).forEach(function (f) { f(); }); }).observe(el);
    new ResizeObserver(draw).observe(el); draw(); if (document.fonts) document.fonts.ready.then(draw);
    return F;
  };
  window.ContentFirst = api;
})();
}

/* Puts the stylesheets that stand next to a script on the page, each one once, and is ready when they are in. For the parts that are an element of their own. */
export function styles(from, ...files) {
  return Promise.all(files.map(file => {
    const href = new URL(file, from).href, there = [...document.querySelectorAll('link[rel="stylesheet"]')].find(l => l.href === href);
    const link = there || Object.assign(document.createElement("link"), { rel: "stylesheet", href });
    if (!there) document.head.append(link);
    return link.sheet || new Promise(done => { link.addEventListener("load", done); link.addEventListener("error", done); });
  }));
}

/* Starts the script of a part once, inside its own element, and tidies up when that element has left the page. */
export function mount(root, run) {
  if (!root) return () => {};
  if (!root._okk) {
    const off = (root._okk = []);
    const query = s => root.querySelector(s) || document.querySelector(s);
    const queryAll = s => { const own = root.querySelectorAll(s); return own.length ? own : document.querySelectorAll(s); };
    const byId = id => query("#" + CSS.escape(id));
    const onPage = (target, ...a) => { target.addEventListener(...a); off.push(() => target.removeEventListener(...a)); };
    const repeat = (fn, ms) => { const t = setInterval(fn, ms); off.push(() => clearInterval(t)); return t; };
    const isDark = () => Boolean(root.closest('.dark, [data-theme="dark"]'));
    let over;
    const onTop = () => {
      if (!over) { over = document.createElement("div"); document.body.append(over); off.push(() => over.remove()); }
      over.className = isDark() ? "okk dark" : "okk";
      return over;
    };
    /* Changes only the state of an element (is-on, is-open) and leaves its other classes; all lists every state it can have. */
    const showAs = (el, on, all, always = "") => {
      const can = all.split(" ").filter(Boolean), old = [...el.classList].filter(c => can.some(a => a.endsWith("*") ? c.startsWith(a.slice(0, -1)) : a === c));
      el.classList.remove(...old);
      el.classList.add(...(always + " " + on).split(/\s+/).filter(Boolean));
      return on;
    };
    run({ query, queryAll, byId, onPage, repeat, showAs, onTop, isDark });
  }
  return () => setTimeout(() => { if (!root.isConnected) root._okk.splice(0).forEach(f => f()); });
}
