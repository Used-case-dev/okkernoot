/* AnimatedNumber from Okkernoot, https://okkernoot.dev/lib/#/c/AnimatedNumber. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "AnimatedNumber.css");

const HTML = `
  <div style="padding: 28px; width: 100%; max-width: 271px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-meta" style="margin-bottom: 8px">Revenue this month</div>
    <div style="display: flex; align-items: baseline; gap: 12px">
      <span class="cf-odo" id="odo" aria-live="polite"></span>
      <span class="cf-stat__delta" id="odd" style="white-space: nowrap"></span>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 20px">
      <button data-part="class-card-sold" class="cf-btn cf-btn--soft" type="button" data-v="240">Class card sold</button>
      <button data-part="refund" class="cf-btn" type="button" data-v="-95">Refund</button>
    </div>
  </div>
`;

customElements.define("okk-animated-number", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "AnimatedNumber";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll }) => {
      var el = query("#odo"),
        dd = query("#odd"),
        v = 12480;
      function fmt(n) {
        return "$" + n.toLocaleString("en-US");
      }
      function build(s) {
        el.innerHTML = s
          .split("")
          .map(function (c) {
            if (/\d/.test(c)) {
              var col = "";
              for (var i = 0; i < 10; i++) col += "<span>" + i + "</span>";
              return '<span class="cf-odo__d"><span style="transform:translateY(-' + c + 'em)">' + col + "</span></span>";
            }
            return '<span class="cf-odo__s">' + (c === " " ? "&nbsp;" : c) + "</span>";
          })
          .join("");
      }
      function set(n) {
        var s = fmt(n),
          cur = el.querySelectorAll(".cf-odo__d, .cf-odo__s");
        if (cur.length !== s.length) {
          build(s);
          return;
        }
        s.split("").forEach(function (c, i) {
          var d = cur[i];
          if (/\d/.test(c) && d.classList.contains("cf-odo__d"))
            d.firstElementChild.style.transform = "translateY(-" + c + "em)";
        });
      }
      build(fmt(v));
      queryAll("[data-v]").forEach(function (b) {
        b.onclick = function () {
          var x = +b.dataset.v;
          v += x;
          set(v);
          dd.textContent = (x > 0 ? "+ " : "- ") + fmt(Math.abs(x));
          dd.classList.toggle("is-down", x < 0);
        };
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
