/* Lightbox from Okkernoot, https://okkernoot.dev/lib/#/c/Lightbox. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Lightbox.css");

const HTML = `
  <div class="cf-lbx" id="lb" tabindex="0" aria-roledescription="gallery" aria-label="Works on paper">
    <div class="cf-lbx__s"></div>
    <div class="cf-lbx__b">
      <div aria-live="polite"><b></b><span></span></div>
      <button data-part="previous" class="cf-rbn" type="button" aria-label="Previous">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m14 6-6 6 6 6"></path>
        </svg>
      </button>
      <button data-part="next" class="cf-rbn" type="button" aria-label="Next">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m10 6 6 6-6 6"></path>
        </svg>
      </button>
    </div>
    <div class="cf-lbx__t"></div>
  </div>
`;

customElements.define("okk-lightbox", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Lightbox";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var W = [
          ["art/ridge", "Ridge no. 4", "Ink on paper, 2026"],
          ["art/halftone", "Sunday", "Screen print, 2025"],
          ["art/field", "Red hour", "Pigment, 2026"],
          ["art/cutout", "Five leaves", "Cut paper, 2024"],
          ["art/moire", "Two centers", "Screen print, 2025"],
          ["art/dune", "Before night", "Risograph, 2026"],
        ],
        w = query("#lb"),
        s = w.querySelector(".cf-lbx__s"),
        t = w.querySelector(".cf-lbx__t"),
        B = w.querySelectorAll(".cf-rbn"),
        n = W.length,
        cur = 1;
      W.forEach(function (x, i) {
        var f = document.createElement("figure"); f.dataset.part = "photo";
        f.innerHTML = '<img src="https://okkernoot.dev/lib/media/' + x[0] + '.jpg" alt="' + x[1] + '" draggable="false">';
        f.onclick = function () {
          if (f.dataset.p !== "0") go(i);
        };
        s.appendChild(f);
        var b = document.createElement("button"); b.dataset.part = "photo";
        b.type = "button";
        b.setAttribute("aria-label", x[1]);
        b.innerHTML = '<img src="https://okkernoot.dev/lib/media/' + x[0] + '.jpg" alt="">';
        b.onclick = function () {
          go(i);
        };
        t.appendChild(b);
      });
      function go(i) {
        cur = (i + n) % n;
        [].forEach.call(s.children, function (f, k) {
          var d = ((k - cur + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
          f.dataset.p = Math.abs(d) > 1 ? "x" : d;
        });
        [].forEach.call(t.children, function (b, k) {
          k === cur ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
        });
        w.querySelector("b").textContent = W[cur][1];
        w.querySelector(".cf-lbx__b span").textContent = W[cur][2] + ", " + (cur + 1) + " of " + n;
      }
      B[0].onclick = function () {
        go(cur - 1);
      };
      B[1].onclick = function () {
        go(cur + 1);
      };
      w.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") go(cur - 1);
        if (e.key === "ArrowRight") go(cur + 1);
      });
      var x = null;
      s.addEventListener("pointerdown", function (e) {
        x = e.clientX;
      });
      s.addEventListener("pointerup", function (e) {
        if (x === null) return;
        var d = e.clientX - x;
        x = null;
        if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1));
      });
      go(1);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
