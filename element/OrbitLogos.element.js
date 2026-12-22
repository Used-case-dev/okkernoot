/* OrbitLogos from Okkernoot, https://okkernoot.dev/lib/#/c/OrbitLogos. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "OrbitLogos.css");

const HTML = `
  <div
    class="cf-orbl"
    id="ol"
    role="img"
    aria-label="Works with Slack, Stripe, Google Calendar, Notion, GitHub, Figma, Shopify, Linear, Zoom and Google Drive"
  >
    <b>N</b>
  </div>
`;

customElements.define("okk-orbit-logos", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#ol"),
        L = [
          ["slack", 0],
          ["stripe", 0],
          ["googlecalendar", 0],
          ["notion", 0],
          ["github", 1],
          ["figma", 1],
          ["shopify", 1],
          ["linear", 1],
          ["zoom", 1],
          ["googledrive", 1],
        ],
        C = [4, 6],
        n = [0, 0],
        sp = 1,
        to = 1,
        a = 0,
        last = 0,
        E = L.map(function (l) {
          var e = document.createElement("span");
          e.innerHTML = '<img src="https://okkernoot.dev/lib/media/brands/' + l[0] + '.svg" alt="" draggable="false">';
          w.insertBefore(e, w.firstChild);
          return { e: e, r: l[1], k: n[l[1]]++, x: 0, y: 0, vx: 0, vy: 0, g: 0 };
        }),
        calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      function put() {
        var S = w.clientWidth / 2;
        E.forEach(function (o) {
          var t = (o.k / C[o.r]) * 6.283 + (o.r ? -a * 0.7 : a) + (o.r ? 0.35 : 0),
            R = S * (o.r ? 0.96 : 0.58) - (o.r ? 0 : 0),
            hx = Math.cos(t) * R,
            hy = Math.sin(t) * R;
          if (!o.g) {
            o.vx += (0 - o.x) * 0.09;
            o.vy += (0 - o.y) * 0.09;
            o.vx *= 0.8;
            o.vy *= 0.8;
            o.x += o.vx;
            o.y += o.vy;
          } else {
            o.x = o.g.x - hx;
            o.y = o.g.y - hy;
          }
          o.e.style.translate = hx * 0.9 + o.x + "px " + (hy * 0.9 + o.y) + "px";
        });
      }
      w.addEventListener("pointerover", function (e) {
        to = e.target.closest("span") ? 0.12 : 1;
      });
      w.addEventListener("pointerleave", function () {
        to = 1;
      });
      E.forEach(function (o) {
        o.e.addEventListener("pointerdown", function (e) {
          o.e.setPointerCapture(e.pointerId);
          mv(e);
          o.e.onpointermove = mv;
        });
        function mv(e) {
          var b = w.getBoundingClientRect();
          o.g = { x: e.clientX - b.left - b.width / 2, y: e.clientY - b.top - b.height / 2 };
        }
        function up() {
          o.g = 0;
          o.e.onpointermove = null;
        }
        o.e.addEventListener("pointerup", up);
        o.e.addEventListener("pointercancel", up);
      });
      if (calm) put();
      else
        (function go(t) {
          sp += (to - sp) * 0.06;
          if (last) a += ((t - last) / 1000) * 0.24 * sp;
          last = t;
          put();
          requestAnimationFrame(go);
        })(0);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
