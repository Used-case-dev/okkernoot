/* ResizablePanels from Okkernoot, https://okkernoot.dev/lib/#/c/ResizablePanels. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ResizablePanels.css");

const HTML = `
  <div class="cf-resizebox" style="padding: 20px; height: 420px">
    <div class="cf-resize" id="rz">
      <div class="cf-resize__p" style="flex-basis: 220px">
        <div class="cf-meta" style="margin-bottom: 10px">Files</div>
        <div class="cf-ftree">
          <span>light-room</span>
          <span class="in">app</span>
          <span class="in2 on">schedule.md</span>
          <span class="in2">members.md</span>
          <span class="in">design</span>
          <span class="in2">content-first.css</span>
          <span class="in">docs</span>
          <span class="in2">design.md</span>
        </div>
      </div>
      <div
        class="cf-resize__h"
        data-part="edge"
        data-drag
        role="separator"
        aria-orientation="vertical"
        tabindex="0"
        aria-label="Change width"
      ></div>
      <div class="cf-resize__p" style="flex: 1 1 0">
        <div class="cf-meta" style="margin-bottom: 10px">schedule.md</div>
        <pre style="margin: 0; font: 400 13px/22px var(--font-mono); color: var(--ink); white-space: pre-wrap"># Schedule January

- di 07:30 Vinyasa flow, Sanne
- di 19:00 Yin yoga, Lina
- wo 09:00 Hatha for beginners
- do 18:30 Meditation, 30 min</pre>
      </div>
      <div
        class="cf-resize__h"
        data-part="edge"
        data-drag
        role="separator"
        aria-orientation="vertical"
        tabindex="0"
        aria-label="Change width"
      ></div>
      <div class="cf-resize__p cf-resize__p--raised" style="flex-basis: 340px">
        <div class="cf-meta" style="margin-bottom: 10px">Example</div>
        <div class="cf-h1" style="margin-bottom: 10px">Schedule January</div>
        <div class="cf-rows">
          <div class="cf-item" style="min-height: 44px">
            <div>
              <div class="cf-item__t">Vinyasa flow</div>
              <div class="cf-item__s">Tue 07:30, Sanne</div>
            </div>
          </div>
          <div class="cf-item" style="min-height: 44px">
            <div>
              <div class="cf-item__t">Yin yoga</div>
              <div class="cf-item__s">Tue 19:00, Lina</div>
            </div>
          </div>
          <div class="cf-item" style="min-height: 44px">
            <div>
              <div class="cf-item__t">Hatha for beginners</div>
              <div class="cf-item__s">Wed 09:00</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-resizable-panels", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ResizablePanels";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var rz = query("#rz"),
        P = rz.querySelectorAll(".cf-resize__p"),
        H = rz.querySelectorAll(".cf-resize__h"),
        base = [220, 340],
        /* On a phone the panels stand under each other and the line moves up and down. */
        tall = matchMedia("(max-width: 480px)"),
        MIN = 150;
      function size(p) {
        return tall.matches ? p.offsetHeight : p.offsetWidth;
      }
      function setW(i, w) {
        var other = i === 0 ? size(P[2]) : size(P[0]),
          max = (tall.matches ? rz.clientHeight : rz.clientWidth) - other - MIN - 20;
        w = Math.max(MIN, Math.min(max, w));
        P[i === 0 ? 0 : 2].style.flexBasis = w + "px";
      }
      H.forEach(function (h, k) {
        var x0 = 0,
          w0 = 0;
        h.addEventListener("pointerdown", function (e) {
          h.setPointerCapture(e.pointerId);
          h.classList.add("is-drag");
          x0 = tall.matches ? e.clientY : e.clientX;
          w0 = size(k === 0 ? P[0] : P[2]);
        });
        h.addEventListener("pointermove", function (e) {
          if (!h.classList.contains("is-drag")) return;
          var dx = (tall.matches ? e.clientY : e.clientX) - x0;
          setW(k === 0 ? 0 : 2, k === 0 ? w0 + dx : w0 - dx);
        });
        h.addEventListener("pointerup", function () {
          h.classList.remove("is-drag");
        });
        h.addEventListener("dblclick", function () {
          P[0].style.flexBasis = base[0] + "px";
          P[2].style.flexBasis = base[1] + "px";
        });
        h.addEventListener("keydown", function (e) {
          var t = k === 0 ? P[0] : P[2],
            d = /Right|Down/.test(e.key) ? 16 : /Left|Up/.test(e.key) ? -16 : 0;
          if (!d) return;
          e.preventDefault();
          setW(k === 0 ? 0 : 2, size(t) + (k === 0 ? d : -d));
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
