/* CompareLines from Okkernoot, https://okkernoot.dev/lib/#/c/CompareLines. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "CompareLines.css");

const HTML = `
  <div class="cf-mid" style="min-height: 440px; padding: 28px 20px">
    <div class="cf-duo" id="cl2">
      <div class="cf-h2">Customers</div>
      <div class="cf-duo__h">
        <span><i style="background: var(--ink-strong)"></i>New<b>534</b></span>
        <span><i style="background: var(--ink-faint)"></i>Returning<b>114</b></span>
      </div>
      <div class="cf-duo__c">
        <svg viewBox="0 0 760 230" preserveAspectRatio="none"></svg>
        <div class="cf-duo__l"></div>
        <div class="cf-duo__t"></div>
      </div>
      <div style="display: flex; justify-content: space-between; margin-top: 8px">
        <span>Dec 8</span>
        <span>Dec 11</span>
        <span>Dec 14</span>
        <span>Dec 17</span>
        <span>Dec 21</span>
      </div>
    </div>
  </div>
`;

customElements.define("okk-compare-lines", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "CompareLines";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var A = [8, 9, 30, 33, 29, 31, 40, 44, 60, 58, 46, 52, 41, 53],
        B = [3, 4, 6, 13, 14, 11, 12, 17, 22, 18, 15, 19, 16, 21],
        w = query("#cl2"),
        s = w.querySelector("svg"),
        box = w.querySelector(".cf-duo__c"),
        l = w.querySelector(".cf-duo__l"),
        t = w.querySelector(".cf-duo__t"),
        n = A.length;
      function X(i) {
        return (i * 760) / (n - 1);
      }
      function Y(v) {
        return 220 - v * 3.3;
      }
      function p(d) {
        return d
          .map(function (v, i) {
            return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v);
          })
          .join("");
      }
      var g = "";
      for (var i = 0; i < 4; i++)
        g += '<path d="M0 ' + (20 + i * 66) + 'H760" stroke="var(--line)" vector-effect="non-scaling-stroke"/>';
      s.innerHTML =
        '<defs><linearGradient id="clg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--ink-strong)" stop-opacity=".12"/><stop offset="1" stop-color="var(--ink-strong)" stop-opacity="0"/></linearGradient></defs>' +
        g +
        '<path d="' +
        p(A) +
        'V220H0Z" fill="url(#clg)"/><path d="' +
        p(B) +
        '" fill="none" stroke="var(--ink-faint)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><path d="' +
        p(A) +
        '" fill="none" stroke="var(--ink-strong)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>';
      function show(e) {
        var r = box.getBoundingClientRect(),
          i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * (n - 1)))),
          x = (i / (n - 1)) * r.width;
        l.style.left = x + "px";
        t.innerHTML = "December " + (8 + i) + "<br>" + A[i] + " new, " + B[i] + " returning";
        t.style.left = Math.max(0, Math.min(r.width - t.offsetWidth, x - t.offsetWidth / 2)) + "px";
        l.style.opacity = t.style.opacity = 1;
      }
      box.addEventListener("pointermove", show);
      box.addEventListener("pointerdown", show);
      box.addEventListener("pointerleave", function () {
        l.style.opacity = t.style.opacity = 0;
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
