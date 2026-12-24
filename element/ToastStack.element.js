/* ToastStack from Okkernoot, https://okkernoot.dev/lib/#/c/ToastStack. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ToastStack.css");

const HTML = `
  <div class="x-tt" id="x-tt"><ul class="x-tt__s" aria-live="polite"></ul></div>
`;

customElements.define("okk-toast-stack", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ToastStack";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      /* New ones come in at the front. Point at the pile and it opens, throw one aside and it is gone. */
      var w = query("#x-tt"), u = w.firstElementChild, n = 0, open = false, seen = false, M = [["photos/head-emma.jpg", "Emma has the keys", "She opens tomorrow at seven", "Fine"], ["photos/table.jpg", "Table for eight is taken", "Saturday, half past six", "See"], ["photos/head-arjun.jpg", "Arjun wrote back", "The lamp fits, I measured it", "Read"], ["photos/bike-shop.jpg", "The bike is ready", "You can get it until six", "Route"], ["photos/bread.jpg", "Bread is almost gone", "Four left, bake more?", "Bake"]];
      function put() { var L = [].slice.call(u.children); L.forEach(function (l, i) { var k = L.length - 1 - i; l.style.zIndex = i; l.style.pointerEvents = open || !k ? "" : "none"; l.style.opacity = k > (open ? 3 : 2) ? 0 : 1; l.style.transform = open ? "translateY(" + -k * 86 + "px)" : "translateY(" + -k * 13 + "px) scale(" + (1 - k * .06) + ")"; l.setAttribute("aria-hidden", !open && k > 0); }); u.style.height = open ? Math.min(4, L.length) * 86 - 10 + "px" : "76px"; }
      function add() { var m = M[n++ % M.length], l = document.createElement("li"), sx = null, dx = 0, lx, lt, v = 0; l.dataset.part = "message"; l.dataset.drag = ""; l.innerHTML = '<img src="https://okkernoot.dev/lib/media/' + m[0] + '" alt="" draggable="false"><span><b>' + m[1] + "</b>" + m[2] + '</span><button data-part=answer type="button">' + m[3] + "</button>"; l.style.transform = "translateY(90px) scale(.94)"; l.style.opacity = 0; u.append(l); void l.offsetWidth; put(); while (u.children.length > 5) u.firstChild.remove();
        function off(d) { l.classList.remove("drag"); l.style.transition = "transform .3s cubic-bezier(.3,.3,.6,1), opacity .3s"; l.style.transform += " translateX(" + d * 460 + "px)"; l.style.opacity = 0; setTimeout(function () { l.remove(); put(); }, 220); } l.querySelector("button").onclick = function () { off(1); };
        l.onpointerdown = function (e) { if (e.target.tagName === "BUTTON") return; sx = lx = e.clientX; lt = e.timeStamp; v = dx = 0; l.setPointerCapture(e.pointerId); l.classList.add("drag"); }; l.onpointermove = function (e) { if (sx === null) return; dx = e.clientX - sx; v = (e.clientX - lx) / Math.max(1, e.timeStamp - lt); lx = e.clientX; lt = e.timeStamp; put(); l.style.transform += " translateX(" + dx + "px)"; l.style.opacity = 1 - Math.min(.6, Math.abs(dx) / 420); }; l.onpointerup = l.onpointercancel = function () { if (sx === null) return; sx = null; if (Math.abs(dx + v * 160) > 110) off(dx + v * 160 > 0 ? 1 : -1); else { l.classList.remove("drag"); put(); } }; }
      u.onpointerenter = function (e) { if (e.pointerType !== "touch") { open = true; put(); } }; u.onpointerleave = function (e) { if (e.pointerType !== "touch") { open = false; put(); } }; u.addEventListener("click", function (e) { if (matchMedia("(pointer: coarse)").matches && !e.target.closest("button")) { open = !open; put(); } }); u.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) { open = true; put(); } }); u.addEventListener("focusout", function () { open = false; put(); });
      add(); add(); add(); new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(w); repeat(function () { if (seen && !open && !document.hidden) add(); }, 4200);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
