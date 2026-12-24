/* NumberField from Okkernoot, https://okkernoot.dev/lib/#/c/NumberField. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "NumberField.css");

const HTML = `
  <div style="padding: 20px 28px; width: 100%; max-width: 560px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-numrow">
      <label>Places per class</label>
      <div class="cf-stepper" id="stp">
        <button data-part="less" type="button" aria-label="Less" data-d="-1">
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M6 12h12"></path>
          </svg>
        </button>
        <span aria-live="polite">12</span>
        <button data-part="more" type="button" aria-label="More" data-d="1">
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M12 6v12M6 12h12"></path>
          </svg>
        </button>
      </div>
    </div>
    <div class="cf-numrow">
      <label for="nmo">Price per class</label>
      <div class="cf-affix" style="max-width: 220px">
        <span>$</span>
        <input data-part="digit" id="nmo" inputmode="decimal" value="18.50">
        <span>incl. VAT</span>
      </div>
    </div>
    <div class="cf-numrow">
      <label for="ntel">Phone</label>
      <div class="cf-affix" style="max-width: 260px">
        <select data-part="country-code" aria-label="Country code">
          <option>+31</option>
          <option>+32</option>
          <option>+49</option>
          <option>+44</option>
        </select>
        <input data-part="phone" id="ntel" type="tel" inputmode="tel" value="6 12 34 56 78">
      </div>
    </div>
    <div class="cf-numrow">
      <label>Length</label>
      <div
        data-part="length-in-minutes"
        class="cf-scrubv"
        id="scr"
        role="slider"
        tabindex="0"
        aria-valuemin="15"
        aria-valuemax="180"
        aria-valuenow="60"
        aria-label="Length in minutes"
      >
        <svg
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4"></path>
        </svg>
        <span>60 min</span>
      </div>
    </div>
  </div>
`;

customElements.define("okk-number-field", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "NumberField";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var s = query("#stp"),
        v = s.querySelector("span"),
        bs = s.querySelectorAll("button"),
        n = 12,
        min = 1,
        max = 20;
      function draw() {
        v.textContent = n;
        bs[0].disabled = n <= min;
        bs[1].disabled = n >= max;
      }
      s.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        n = Math.max(min, Math.min(max, n + +b.dataset.d));
        draw();
      });
      draw();
      var mo = query("#nmo");
      mo.addEventListener("blur", function () {
        var x = parseFloat(mo.value.replace(/\./g, "").replace(",", "."));
        mo.value = isNaN(x) ? "" : x.toFixed(2).replace(".", ",");
      });
      var t = query("#ntel");
      t.addEventListener("input", function () {
        var d = t.value.replace(/\D/g, "").slice(0, 9);
        t.value = d.length ? (d[0] + " " + (d.slice(1).match(/.{1,2}/g) || []).join(" ")).trim() : "";
      });
      var sc = query("#scr"),
        sv = sc.querySelector("span"),
        val = 60,
        x0 = 0,
        v0 = 0;
      function set(x) {
        val = Math.max(15, Math.min(180, Math.round(x / 5) * 5));
        sv.textContent = val + " min";
        sc.setAttribute("aria-valuenow", val);
      }
      sc.addEventListener("pointerdown", function (e) {
        x0 = e.clientX;
        v0 = val;
        sc.setPointerCapture(e.pointerId);
        sc.classList.add("is-drag");
      });
      sc.addEventListener("pointermove", function (e) {
        if (sc.classList.contains("is-drag")) set(v0 + (e.clientX - x0) / 2);
      });
      sc.addEventListener("pointerup", function () {
        sc.classList.remove("is-drag");
      });
      sc.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          set(val + 5);
        }
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          set(val - 5);
        }
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
