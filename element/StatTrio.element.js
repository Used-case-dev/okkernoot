/* StatTrio from Okkernoot, https://okkernoot.dev/lib/#/c/StatTrio. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "StatTrio.css");

const HTML = `
  <div class="cf-s3" id="s3">
    <article class="cf-tb">
      <h3>Requests a week</h3>
      <b data-a>54</b>
      <p>Since the form has only three questions.</p>
      <div class="cf-s3__c cf-s3__b" role="group" aria-label="Requests per week"></div>
    </article>
    <article class="cf-tg">
      <h3>Minutes on the page</h3>
      <b data-b>4.8</b>
      <p>People stay for the photos of the work.</p>
      <div class="cf-s3__c" data-c>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path class="f"></path>
          <path></path>
        </svg>
        <u></u>
      </div>
    </article>
    <article class="cf-to">
      <h3>Found through friends</h3>
      <b>61%</b>
      <p>More than all ads together.</p>
      <div class="cf-s3__c cf-s3__p">
        <div style="--v: 0.61"><span><img class="cf-lg" src="https://okkernoot.dev/lib/media/brands-color/whatsapp.svg" alt="">WhatsApp</span>61%</div>
        <div style="--v: 0.27"><span><img class="cf-lg" src="https://okkernoot.dev/lib/media/brands-color/google.svg" alt="">Google</span>27%</div>
        <div style="--v: 0.12"><span><img class="cf-lg" src="https://okkernoot.dev/lib/media/brands-color/instagram.svg" alt="">Instagram ads</span>12%</div>
      </div>
    </article>
  </div>
`;

customElements.define("okk-stat-trio", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "StatTrio";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#s3"),
        b = w.querySelector(".cf-s3__b"),
        A = [21, 24, 19, 30, 34, 42, 47, 54],
        na = w.querySelector("[data-a]"),
        B = [2.1, 2.3, 2, 2.6, 3.1, 2.9, 3.6, 3.4, 4.1, 4.3, 4.8],
        nb = w.querySelector("[data-b]"),
        c = w.querySelector("[data-c]"),
        u = c.querySelector("u"),
        P = c.querySelectorAll("path");
      b.innerHTML = A.map(function (v, i) {
        return (
          '<button data-part=period type="button" style="--h:' +
          v / 54 +
          ";--i:" +
          i +
          '" class="' +
          (i === A.length - 1 ? "on" : "") +
          '" aria-label="Week ' +
          (44 + i) +
          ", " +
          v +
          ' requests"></button>'
        );
      }).join("");
      function pick(i) {
        na.textContent = A[i];
        [].forEach.call(b.children, function (x, j) {
          x.classList.toggle("on", j === i);
        });
      }
      b.addEventListener("pointerover", function (e) {
        var i = [].indexOf.call(b.children, e.target);
        if (i >= 0) pick(i);
      });
      b.addEventListener("focusin", function (e) {
        pick([].indexOf.call(b.children, e.target));
      });
      b.addEventListener("pointerleave", function () {
        pick(A.length - 1);
      });
      function y(v) {
        return 100 - ((v - 1.4) / 3.6) * 100;
      }
      var n = B.length - 1,
        d = "M0 " + y(B[0]);
      for (var i = 1; i <= n; i++) {
        var x0 = ((i - 1) / n) * 100,
          x1 = (i / n) * 100;
        d += "C" + (x0 + x1) / 2 + " " + y(B[i - 1]) + " " + (x0 + x1) / 2 + " " + y(B[i]) + " " + x1 + " " + y(B[i]);
      }
      P[1].setAttribute("d", d);
      P[0].setAttribute("d", d + "L100 100L0 100Z");
      function at(f) {
        f = Math.max(0, Math.min(1, f));
        var i = Math.min(n - 1, Math.floor(f * n)),
          t = f * n - i;
        t = t * t * (3 - 2 * t);
        var v = B[i] + (B[i + 1] - B[i]) * t;
        u.style.setProperty("--x", f);
        u.style.setProperty("--y", y(v) / 100);
        nb.textContent = v.toFixed(1);
      }
      at(1);
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        at((e.clientX - r.left) / r.width);
      });
      c.addEventListener("pointerleave", function () {
        at(1);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
