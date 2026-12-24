/* NotFound from Okkernoot, https://okkernoot.dev/lib/#/c/NotFound. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "NotFound.css");

const HTML = `
  <section class="x-nf" id="x-nf">
    <h1>This page is not here</h1>
    <form data-part="form" class="x-nf__a">
      <span>halfway.app/</span>
      <input
        data-part="the-rest-address"
        value="pricng"
        aria-label="The rest of the address"
        autocapitalize="off"
        autocorrect="off"
        spellcheck="false"
      >
      <button data-part="go-there" class="cf-b cf-b--main" type="submit">Go there</button>
    </form>
    <p class="x-nf__s" aria-live="polite"></p>
  </section>
`;

customElements.define("okk-not-found", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "NotFound";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      /* Reads the address somebody typed and finds the page that looks most like it. */
      var w = query("#x-nf"), i = w.querySelector("input"), s = w.querySelector(".x-nf__s"), P = ["pricing", "bookings", "contact", "blog", "help", "sign-in", "classes", "about", "jobs"], best = "";
      function dist(a, b) { var r = []; for (var x = 0; x <= a.length; x++) { r[x] = [x]; for (var y = 1; y <= b.length; y++) r[x][y] = !x ? y : Math.min(r[x - 1][y] + 1, r[x][y - 1] + 1, r[x - 1][y - 1] + (a[x - 1] === b[y - 1] ? 0 : 1)); } return r[a.length][b.length]; }
      function mark(a, b) { var o = "", k = 0; for (var y = 0; y < b.length; y++) { if (a[k] === b[y]) { o += b[y]; k++; } else { o += "<mark>" + b[y] + "</mark>"; if (a[k + 1] === b[y + 1]) k++; } } return o; }
      function look() {
        var v = i.value.trim().toLowerCase().replace(/^\/+/, ""); i.style.setProperty("--n", Math.max(4, i.value.length + 1)); if (!v) { s.innerHTML = "<span>Everything we have: " + P.slice(0, 5).map(function (p) { return '<button data-part=page type="button" data-p="' + p + '">' + p + "</button>"; }).join(", ") + "</span>"; best = ""; return; }
        var L = P.map(function (p) { return [p.indexOf(v) === 0 ? .4 : dist(v, p), p]; }).sort(function (a, b) { return a[0] - b[0]; }); best = L[0][0] <= Math.max(2, L[0][1].length * .45) ? L[0][1] : "";
        var t = v === best ? "<span>That one exists.</span>" : best ? '<span>Did you mean <button data-part=page type="button" data-p="' + best + '">' + mark(v, best) + "</button>?</span>" : "<span>Nothing looks like that.</span>"; if (s.innerHTML !== t) s.innerHTML = t;
      }
      s.onclick = function (e) { var b = e.target.closest("button"); if (b) { i.value = b.dataset.p; look(); i.focus(); } }; i.oninput = look; w.querySelector("form").onsubmit = function (e) { e.preventDefault(); if (best) { i.value = best; look(); s.innerHTML = "<span>On our way.</span>"; } }; look();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
