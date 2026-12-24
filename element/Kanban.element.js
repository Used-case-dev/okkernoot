/* Kanban from Okkernoot, https://okkernoot.dev/lib/#/c/Kanban. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Kanban.css");

const HTML = `
  <div class="x-kb" id="x-kb"></div>
`;

customElements.define("okk-kanban", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Kanban";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-kb"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, C = [["To do", [["Call the florist about Saturday", 0, ["emma"], "Thu"], ["New photo for the front page", "living-room", ["noa"], "Fri"], ["Ask Tom what the sign costs", 0, ["david"], ""]]], ["Doing", [["Menu for the opening night", "table", ["lina", "arjun"], "Wed"], ["Fix the light above the bar", 0, ["joris"], "Today"]]], ["Done", [["Pick the chairs", 0, ["emma"], ""], ["Bike for the deliveries", "bike-shop", ["willem"], ""]]]];
      function card(t) { var l = document.createElement("li"); l.tabIndex = 0; l.dataset.part = "card"; l.dataset.drag = ""; l.innerHTML = (t[1] ? '<img src="https://okkernoot.dev/lib/media/photos/' + t[1] + '.jpg" alt="" draggable="false">' : "") + "<b></b><div>" + t[2].map(function (f) { return '<img src="https://okkernoot.dev/lib/media/photos/head-' + f + '.jpg" alt="' + f + '" draggable="false">'; }).join("") + "<span>" + t[3] + "</span></div>"; l.querySelector("b").textContent = t[0]; return l; }
      C.forEach(function (c) { var s = document.createElement("section"); s.innerHTML = "<h3>" + c[0] + ' <small></small><button data-part=new-task type="button" aria-label="New task in ' + c[0] + '"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></h3><ul></ul>'; c[1].forEach(function (t) { s.lastChild.append(card(t)); }); w.append(s);
        s.querySelector("button").onclick = function () { flip(function () { var l = card(["", 0, ["emma"], ""]), b = l.querySelector("b"); s.lastChild.prepend(l); b.contentEditable = "plaintext-only"; b.setAttribute("role", "textbox"); b.dataset.part = "task"; b.style.outline = "0"; b.style.minHeight = "21px"; b.focus(); function end() { b.removeAttribute("contenteditable"); if (!b.textContent.trim()) flip(function () { l.remove(); }); } b.onblur = end; b.onkeydown = function (e) { e.stopPropagation(); if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); if (e.key === "Escape") b.textContent = ""; b.blur(); } }; }); }; });
      function num() { [].forEach.call(w.querySelectorAll("section"), function (s) { s.querySelector("small").textContent = s.lastChild.children.length; }); }
      /* Everything that changes place slides there from where it was. */
      function flip(f) { var L = [].slice.call(w.querySelectorAll("li")), a = L.map(function (l) { return l.getBoundingClientRect(); }); f(); num(); if (!calm) L.forEach(function (l, i) { if (!l.isConnected) return; var b = l.getBoundingClientRect(), x = a[i].left - b.left, y = a[i].top - b.top; if (x || y) l.animate([{ transform: "translate(" + x + "px," + y + "px)" }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.22,1.12,.36,1)" }); }); }
      num(); var h = null;
      w.addEventListener("pointerdown", function (e) { var l = e.target.closest("li"); if (!l || e.button || e.target.isContentEditable) return; var r = l.getBoundingClientRect(); h = { l: l, x: e.clientX, y: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top, w: r.width, on: false, r: 0, touch: e.pointerType === "touch", id: e.pointerId }; if (h.touch) h.t = setTimeout(function () { if (h && !h.on) lift(); }, 260); });
      function lift() { h.on = true; var g = h.g = h.l.cloneNode(true); g.className = "x-kb__f"; g.style.cssText = "width:" + h.w + "px;box-sizing:border-box;padding:14px 16px;border-radius:20px;background:var(--surface-raised);font:400 14px/20px var(--font-sans);color:var(--ink-muted);list-style:none"; w.append(g); h.l.classList.add("gap"); h.cx = h.x; h.lx = h.x; try { w.setPointerCapture(h.id); } catch (q) {} tick(); }
      function tick() { if (!h || !h.on) return; var v = h.x - h.lx; h.lx = h.x; h.r += (Math.max(-9, Math.min(9, v * .9)) - h.r) * .16; h.s = (h.s || 1) + (1.035 - (h.s || 1)) * .25; h.g.style.transform = "translate(" + (h.x - h.ox) + "px," + (h.y - h.oy) + "px) rotate(" + h.r.toFixed(2) + "deg) scale(" + h.s.toFixed(3) + ")"; requestAnimationFrame(tick); }
      w.addEventListener("pointermove", function (e) { if (!h) return; var d = Math.hypot(e.clientX - h.x, e.clientY - h.y); if (!h.on) { if (h.touch) { if (d > 8) { clearTimeout(h.t); h = null; } return; } if (d < 5) return; h.x = e.clientX; h.y = e.clientY; lift(); } h.x = e.clientX; h.y = e.clientY;
        var u = [].find.call(w.querySelectorAll("ul"), function (q) { var r = q.getBoundingClientRect(); return h.x > r.left - 9 && h.x < r.right + 9; }); if (!u) return; var mid = h.y - h.oy + 30, b = [].find.call(u.children, function (l) { if (l === h.l) return false; var r = l.getBoundingClientRect(); return mid < r.top + r.height / 2; }) || null; if (h.l.parentElement !== u || h.l.nextElementSibling !== b) flip(function () { u.insertBefore(h.l, b); }); });
      w.addEventListener("touchmove", function (e) { if (h && h.on) e.preventDefault(); }, { passive: false });
      function drop() { if (!h) return; clearTimeout(h.t); var k = h; h = null; if (!k.on) return; var r = k.l.getBoundingClientRect(), a = k.g.animate([{ transform: k.g.style.transform }, { transform: "translate(" + r.left + "px," + r.top + "px)" }], { duration: calm ? 1 : 340, easing: "cubic-bezier(.22,1.1,.36,1)", fill: "forwards" }); a.onfinish = function () { k.l.classList.remove("gap"); k.g.remove(); }; } w.addEventListener("pointerup", drop); w.addEventListener("pointercancel", drop);
      w.addEventListener("keydown", function (e) { var l = e.target.closest("li"); if (!l || e.target !== l) return; var s = l.closest("section"), to = e.key === "ArrowRight" ? s.nextElementSibling : e.key === "ArrowLeft" ? s.previousElementSibling : null; if (to && to.tagName === "SECTION") { e.preventDefault(); flip(function () { to.lastChild.prepend(l); }); l.focus(); } });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
