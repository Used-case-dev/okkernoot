/* Segmented from Okkernoot, https://okkernoot.dev/lib/#/c/Segmented. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Segmented.css");

const HTML = `
  <div class="cf-col" style="width: 100%; max-width: 380px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-seg" role="group">
      <button data-part="option" aria-pressed="true">Log in</button>
      <button data-part="option" aria-pressed="false">Sign up</button>
    </div>
    <div class="cf-seg" role="group">
      <button data-part="option" aria-pressed="false">List</button>
      <button data-part="option" aria-pressed="true">Cards</button>
      <button data-part="option" aria-pressed="false">Timeline</button>
    </div>
    <div class="cf-tabs" role="group">
      <button data-part="option" aria-pressed="false">Day</button>
      <button data-part="option" aria-pressed="false">Week</button>
      <button data-part="option" aria-pressed="true">Month</button>
    </div>
  </div>
`;

customElements.define("okk-segmented", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Segmented";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      queryAll(".cf-seg").forEach(function (seg) {
        var pill = document.createElement("span");
        pill.className = "cf-seg__pill cf-seg__pill--k";
        seg.prepend(pill);
        var last = null;
        function place(anim) {
          var on = seg.querySelector('[aria-pressed="true"]');
          if (!on) return;
          var L = on.offsetLeft,
            R = seg.clientWidth - on.offsetLeft - on.offsetWidth;
          if (anim && last !== null && L !== last) {
            var lead = "240ms var(--ease-out)",
              trail = "400ms var(--ease-out) 50ms";
            pill.style.transition =
              L > last ? "--pil-r " + lead + ", --pil-l " + trail : "--pil-l " + lead + ", --pil-r " + trail;
          } else {
            pill.style.transition = "none";
          }
          pill.style.setProperty("--pil-l", L + "px");
          pill.style.setProperty("--pil-r", R + "px");
          last = L;
        }
        seg.addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          seg.querySelectorAll("button").forEach(function (x) {
            x.setAttribute("aria-pressed", x === b);
          });
          place(true);
        });
        (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
          place(false);
        });
        place(false);
        try {
          new ResizeObserver(function () {
            place(false);
          }).observe(seg);
        } catch (e) {}
      });
      queryAll(".cf-tabs").forEach(function (t) {
        t.addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          t.querySelectorAll("button").forEach(function (x) {
            x.setAttribute("aria-pressed", x === b);
          });
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
