/* OrbitLogos from Okkernoot, https://okkernoot.dev/lib/#/c/OrbitLogos. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "OrbitLogos.css");

const HTML = `
  <div class="x-ol" id="x-ol">
    <i class="x-ol__k"></i>
    <div class="x-ol__w" data-part="orbit" data-drag role="group" aria-label="Works with"></div>
    <div class="x-ol__t" aria-live="polite"></div>
  </div>
`;

customElements.define("okk-orbit-logos", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "OrbitLogos";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage, repeat }) => {
      var r = query("#x-ol"), w = r.querySelector(".x-ol__w"), t = r.querySelector(".x-ol__t"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
        L = [["slack", "Slack", "A message in your channel when somebody pays."], ["notion", "Notion", "Your pages come in with the photos still in place."], ["googlecalendar", "Google Calendar", "Move it there and it moves here."], ["figma", "Figma", "Your colors and letters come along."], ["gmail", "Gmail", "Answer from your mail, it lands in the right place."], ["linear", "Linear", "A remark becomes a task with one tap."], ["googledrive", "Google Drive", "Files stay where they are. We only show them."], ["spotify", "Spotify", "The playlist of the shop, next to the orders."], ["github", "GitHub", "Every change with the person who made it."], ["hubspot", "HubSpot", "New customers are in both lists."], ["whatsapp", "WhatsApp", "Customers send a photo and you see the order."], ["zoom", "Zoom", "The link is there before you ask for it."]],
        n = L.length, step = 360 / n, a = 0, v = 0, goal = 0, raf = 0, hold = false, top = -1, lx = 0, lt = 0, moved = 0;
      L.forEach(function (l, i) { var b = document.createElement("button"); b.dataset.part = "logo"; b.type = "button"; b.setAttribute("aria-label", l[1] + ": " + l[2]); b.innerHTML = '<img src="https://okkernoot.dev/lib/media/brands-color/' + l[0] + '.svg" alt="" draggable="false">'; b.onclick = function () { if (moved > 6) return; var d = ((-i * step - a) % 360 + 540) % 360 - 180; goal = a + d; v = 0; run(); }; b.onfocus = function () { if (b.matches(":focus-visible")) b.onclick(); }; w.append(b); });
      function put() {
        var R = w.clientWidth / 2 - (innerWidth > 600 ? 74 : 61);
        for (var i = 0; i < n; i++) { var q = i * step + a, d = Math.abs(((q % 360) + 540) % 360 - 180), k = Math.max(0, 1 - d / step), s = 1 + k * .16; w.children[i].style.transform = "rotate(" + q + "deg) translateY(" + -R + "px) rotate(" + -q * .72 + "deg) scale(" + s + ")"; }
        var c = ((Math.round(-a / step) % n) + n) % n; if (c !== top) { top = c; t.innerHTML = "<div><b>" + L[c][1] + "</b>" + L[c][2] + "</div>"; if (hold && navigator.vibrate) navigator.vibrate(4); }
      }
      /* The wheel carries on with the speed you gave it and falls into the nearest place. */
      function run() { cancelAnimationFrame(raf); if (calm) { a = goal; put(); return; } var l = performance.now(); (function go() { raf = requestAnimationFrame(function (x) { var d = Math.min(32, x - l) / 1000; l = x; v += ((goal - a) * 90 - v * 15) * d; a += v * d; put(); if (Math.abs(goal - a) > .02 || Math.abs(v) > .1) go(); else { a = goal; put(); } }); })(); }
      w.onpointerdown = function (e) { hold = true; moved = 0; lx = e.clientX; lt = performance.now(); v = 0; cancelAnimationFrame(raf); clearInterval(auto); };
      onPage(window, "pointermove", function (e) { if (!hold) return; var d = e.clientX - lx, x = performance.now(), g = d / (w.clientWidth / 2) * 57.3; moved += Math.abs(d); a += g; v = v * .6 + (g / Math.max(8, x - lt) * 1000) * .4; lx = e.clientX; lt = x; put(); });
      function up() { if (!hold) return; hold = false; if (performance.now() - lt > 90) v = 0; if (moved > 6) { goal = Math.round((a + v * .22) / step) * step; run(); } } onPage(window, "pointerup", up); onPage(window, "pointercancel", up);
      put(); onPage(window, "resize", put); var auto = calm ? 0 : repeat(function () { if (!hold && !r.matches(":hover, :focus-within")) { goal = Math.round(a / step) * step - step; run(); } }, 3200);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
