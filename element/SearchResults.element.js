/* SearchResults from Okkernoot, https://okkernoot.dev/lib/#/c/SearchResults. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SearchResults.css");

const HTML = `
  <section class="x-sr" id="x-sr">
    <input
      data-part="who-do-need"
      type="search"
      placeholder="Who do you need?"
      aria-label="Who do you need?"
      value="Photographer"
      autocomplete="off"
    >
    <div class="x-sr__f" role="group" aria-label="Filter"></div>
    <ul></ul>
  </section>
`;

customElements.define("okk-search-results", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "SearchResults";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-sr"), i = w.querySelector("input"), f = w.querySelector(".x-sr__f"), u = w.querySelector("ul"), on = {}, calm = matchMedia("(prefers-reduced-motion: reduce)").matches, F = ["This week", "Under $60", "Has a studio", "Close by"],
        P = [["lina", "Lina Ford", "Photographer, $45 an hour", ["bread", "table", "cafe-latte"], [1, 1, 0, 1]], ["david", "David Moss", "Photographer, $80 an hour", ["dune-house", "canal-house", "home-living"], [0, 0, 1, 1]], ["amara", "Amara Cole", "Photographer, $55 an hour", ["ceramics", "barber-tools", "product-lamp"], [1, 1, 1, 0]], ["joris", "Joris Blake", "Film maker, $70 an hour", ["stage", "fjord", "canal-bike"], [1, 0, 0, 1]], ["noa", "Noa Berg", "Stylist, $50 an hour", ["living-room", "product-lamp", "table"], [0, 1, 1, 1]]];
      P.forEach(function (p) { var l = p.l = document.createElement("li"); l.dataset.part = "result"; l.innerHTML = '<img src="https://okkernoot.dev/lib/media/photos/head-' + p[0] + '.jpg" alt=""><span><b>' + p[1] + "</b>" + p[2] + '</span><div class="x-sr__p">' + p[3].map(function (x) { return '<img src="https://okkernoot.dev/lib/media/photos/' + x + '.jpg" alt="">'; }).join("") + "</div>"; }); F.forEach(function (x, k) { var b = document.createElement("button"); b.dataset.part = "filter"; b.type = "button"; b.textContent = x; b.setAttribute("aria-pressed", false); b.onclick = function () { on[k] = !on[k]; b.setAttribute("aria-pressed", on[k]); draw(); }; f.append(b); });
      /* What stays slides to its new place, what no longer fits is gone at once. */
      function draw() { var v = i.value.trim().toLowerCase(), old = [].slice.call(u.querySelectorAll("li")), a = old.map(function (l) { return l.offsetTop; }), L = P.filter(function (p) { return (!v || (p[1] + " " + p[2]).toLowerCase().indexOf(v) >= 0) && F.every(function (_, k) { return !on[k] || p[4][k]; }); }); u.innerHTML = ""; L.forEach(function (p) { u.append(p.l); }); if (!L.length) u.innerHTML = '<div class="x-sr__0">Nobody fits all of that. Turn one filter off.</div>'; if (!calm) L.forEach(function (p) { var k = old.indexOf(p.l), d = k < 0 ? null : a[k] - p.l.offsetTop; if (d === null) p.l.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" }); else if (d) p.l.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 480, easing: "cubic-bezier(.22,1.1,.36,1)" }); }); }
      i.oninput = draw; draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
