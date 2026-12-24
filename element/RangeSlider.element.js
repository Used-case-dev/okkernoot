/* RangeSlider from Okkernoot, https://okkernoot.dev/lib/#/c/RangeSlider. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "RangeSlider.css");

const HTML = `
  <div style="padding: 28px; width: 100%; max-width: 460px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; align-items: baseline; margin-bottom: 14px">
      <div class="cf-h2" style="font-size: 16px; margin-right: auto">Price per night</div>
      <span class="cf-item__s" id="rgv"></span>
    </div>
    <div class="cf-hist" id="hist"></div>
    <div class="cf-range" id="rg">
      <div class="cf-range__track"></div>
      <div class="cf-range__fill"></div>
      <input data-part="minimum" type="range" min="0" max="300" step="5" value="60" aria-label="Minimum">
      <input data-part="maximum" type="range" min="0" max="300" step="5" value="180" aria-label="Maximum">
    </div>
    <div style="display: flex; justify-content: space-between; margin-top: 6px" class="cf-meta">
      <span>$0</span>
      <span>$300 or more</span>
    </div>
    <div style="display: flex; align-items: center; gap: 16px; margin-top: 22px">
      <button data-part="clear" class="cf-btn cf-btn--text" type="button" id="rgx" style="margin-right: auto">Clear</button>
      <button
        data-part="show"
        class="cf-btn cf-btn--primary"
        type="button"
        id="rgb"
        data-do="toast:Shows the stays"
      ></button>
    </div>
  </div>
`;

customElements.define("okk-range-slider", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "RangeSlider";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var H = [2, 4, 7, 11, 16, 22, 28, 31, 34, 30, 27, 24, 22, 18, 15, 13, 11, 9, 8, 6, 5, 4, 3, 3, 2, 2, 1, 1, 1, 2],
        hist = query("#hist"),
        rg = query("#rg"),
        ins = rg.querySelectorAll("input"),
        fill = rg.querySelector(".cf-range__fill"),
        v = query("#rgv"),
        b = query("#rgb");
      H.forEach(function (h) {
        var i = document.createElement("i");
        i.style.height = (h / 34) * 100 + "%";
        hist.appendChild(i);
      });
      var bars = hist.querySelectorAll("i");
      function draw(e) {
        var a = +ins[0].value,
          z = +ins[1].value;
        if (a > z - 10) {
          if (e && e.target === ins[0]) ins[0].value = a = z - 10;
          else ins[1].value = z = a + 10;
        }
        fill.style.left = a / 3 + "%";
        fill.style.right = 100 - z / 3 + "%";
        var n = 0;
        bars.forEach(function (x, k) {
          var lo = k * 10,
            inn = lo >= a && lo < z;
          x.classList.toggle("in", inn);
          if (inn) n += H[k];
        });
        v.textContent = "$" + a + " to " + (z >= 300 ? "$300 or more" : "$" + z);
        b.textContent = "Show " + n + " stays";
      }
      ins.forEach(function (i) {
        i.addEventListener("input", draw);
      });
      query("#rgx").onclick = function () {
        /* both ends glide back to where they started */
        var a = +ins[0].value,
          z = +ins[1].value,
          t0 = performance.now(),
          ms = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 360;
        requestAnimationFrame(function f(now) {
          var k = ms ? Math.min(1, Math.max(0, now - t0) / ms) : 1,
            e = 1 - Math.pow(1 - k, 3);
          ins[0].value = a * (1 - e);
          ins[1].value = z + (300 - z) * e;
          draw();
          if (k < 1) requestAnimationFrame(f);
        });
      };
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
