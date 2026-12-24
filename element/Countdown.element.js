/* Countdown from Okkernoot, https://okkernoot.dev/lib/#/c/Countdown. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Countdown.css");

const HTML = `
  <div style="padding: 28px; width: 100%; max-width: 451px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-meta" style="margin-bottom: 14px">The class in the Vondelpark starts in</div>
    <div class="cf-countdown" id="cd">
      <div>
        <b><span>00</span></b>
        <small>days</small>
      </div>
      <i>:</i>
      <div>
        <b><span>00</span></b>
        <small>hours</small>
      </div>
      <i>:</i>
      <div>
        <b><span>00</span></b>
        <small>minutes</small>
      </div>
      <i>:</i>
      <div>
        <b><span>00</span></b>
        <small>seconds</small>
      </div>
    </div>
    <div style="display: flex; align-items: center; gap: 16px; margin-top: 22px">
      <span class="cf-item__s">Saturday January 9, 10:00 Amsterdam</span>
      <button
        data-part="add-to-calendar"
        class="cf-btn cf-btn--soft"
        type="button"
        data-do="busy:In your calendar"
      >Add to calendar</button>
    </div>
  </div>
`;

customElements.define("okk-countdown", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Countdown";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      var T = new Date("2027-01-09T10:00:00+01:00").getTime(),
        bs = query("#cd").querySelectorAll("b"),
        prev = [];
      function tick() {
        var s = Math.max(0, Math.floor((T - Date.now()) / 1000)),
          v = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60].map(
            function (x) {
              return String(x).padStart(2, "0");
            },
          );
        v.forEach(function (x, i) {
          if (prev[i] === x) return;
          bs[i].innerHTML = '<span class="' + (prev.length ? "is-in" : "") + '">' + x + "</span>";
        });
        prev = v;
      }
      tick();
      repeat(tick, 1000);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
