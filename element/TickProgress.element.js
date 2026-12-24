/* TickProgress from Okkernoot, https://okkernoot.dev/lib/#/c/TickProgress. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "TickProgress.css");

const HTML = `
  <div class="cf-mid" style="min-height: 340px">
    <div class="cf-tprog" id="tp">
      <div class="cf-tprog__d"><svg viewBox="0 0 180 180"></svg><b></b></div>
      <div>
        <h3>Moving your files</h3>
        <dl>
          <dt>Status</dt>
          <dd id="tps"></dd>
          <dt>Done</dt>
          <dd id="tpd"></dd>
          <dt>Started</dt>
          <dd>Today, 09:12</dd>
          <dt>Ready</dt>
          <dd id="tpe"></dd>
        </dl>
        <button
          data-part="pause"
          class="cf-btn"
          type="button"
          id="tpb"
          style="margin-top: 14px; background: color-mix(in srgb, var(--on-action) 14%, transparent); color: inherit"
        >Pause</button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-tick-progress", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "TickProgress";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, byId, repeat }) => {
      var w = query("#tp"),
        s = w.querySelector("svg"),
        n = 24,
        h = "",
        v = 62,
        on = true,
        pickOne = function (i) {
          return byId(i);
        };
      for (var i = 0; i < n; i++)
        h +=
          '<path d="M80.8 5.5 A85 85 0 0 1 99.2 5.5 L95.2 44 A46 46 0 0 0 84.8 44Z" transform="rotate(' +
          (i * 15 + 7.5) +
          ' 90 90)" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>';
      s.innerHTML = h;
      var R = s.querySelectorAll("path");
      function draw() {
        R.forEach(function (r, i) {
          r.style.opacity = i < (v / 100) * n ? 1 : 0.2;
          r.style.transition = "opacity .4s";
        });
        w.querySelector(".cf-tprog__d b").textContent = Math.round(v) + "%";
        pickOne("tpd").textContent = Math.round(v * 84.2).toLocaleString("en-US") + " of 8,420 files";
        pickOne("tps").textContent = v >= 100 ? "Finished" : on ? "Running" : "Paused";
        pickOne("tpe").textContent = v >= 100 ? "Now" : "In about " + Math.max(1, Math.round((100 - v) * 0.9)) + " minutes";
      }
      repeat(function () {
        if (on && v < 100) {
          v = Math.min(100, v + 0.5);
          draw();
          if (v >= 100) pickOne("tpb").textContent = "Start again";
        }
      }, 700);
      pickOne("tpb").onclick = function () {
        if (v >= 100) {
          v = 0;
          on = true;
          this.textContent = "Pause";
        } else {
          on = !on;
          this.textContent = on ? "Pause" : "Continue";
        }
        draw();
      };
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
