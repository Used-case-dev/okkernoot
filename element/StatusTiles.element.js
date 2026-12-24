/* StatusTiles from Okkernoot, https://okkernoot.dev/lib/#/c/StatusTiles. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "StatusTiles.css");

const HTML = `
  <div class="x-st" id="x-st"></div>
`;

customElements.define("okk-status-tiles", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "StatusTiles";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-st"), N = ["Busy right now", "Waiting for your yes", "Stopped today"],
        A = [["rocket", 0], ["envelope", 0], ["calculator", 0], ["newspaper", 0], ["shopping-cart", 0], ["camera", 0], ["globe", 0], ["pencil", 0], ["receipt", 1, "Pay Bakery Smith $347"], ["megaphone", 1, "Send the mail to 34 people"], ["contract", 1, "Sign the lease for March"], ["database", 2, "The address of the shop was wrong"]],
        say = ["", "", ""], last = [];
      w.innerHTML = N.map(function (n) { return '<section class="x-st__c"><span>' + n + '</span><b aria-live="polite"><span></span></b><div class="x-st__d"></div><p></p></section>'; }).join("");
      function draw() {
        [0, 1, 2].forEach(function (s) {
          var c = w.children[s], b = c.querySelector("b"), L = A.filter(function (a) { return a[1] === s; }), n = L.length, first = L.find(function (a) { return a[2]; });
          if (last[s] !== undefined && last[s] !== n) { b.className = ""; void b.offsetWidth; b.className = n > last[s] ? "up" : "dn"; } last[s] = n; b.firstElementChild.textContent = n;
          c.querySelector("p").textContent = say[s] || (s === 0 ? "Everything goes by itself" : first ? first[2] : s === 1 ? "Nothing to decide" : "Nothing went wrong");
        });
      }
      A.forEach(function (a, i) { var b = document.createElement("button"); b.dataset.part = "status"; b.type = "button"; b.style.setProperty("--i", i); b.innerHTML = '<img src="https://okkernoot.dev/lib/media/emoji3d/thumbs/realistic/' + a[0] + '.webp" alt="">'; a.el = b; place(a); w.children[a[1]].querySelector(".x-st__d").append(b);
        b.onclick = function () { if (a[1] === 0) return; go(a); };
        b.onpointerenter = b.onfocus = function () { if (a[1] && a[2]) w.children[a[1]].querySelector("p").textContent = a[2]; }; });
      function place(a) { a.el.dataset.s = a[1]; a.el.setAttribute("aria-label", a[1] === 0 ? a[0].replace("-", " ") + ", busy" : (a[1] === 1 ? "Say yes: " : "Try again: ") + a[2]); }
      /* A tile really moves: from where it was to its new place, on a spring. */
      function go(a) {
        var from = a.el.getBoundingClientRect(); a[1] = 0; place(a); w.children[0].querySelector(".x-st__d").append(a.el); draw();
        var to = a.el.getBoundingClientRect(), calm = matchMedia("(prefers-reduced-motion: reduce)").matches; if (calm) return;
        a.el.style.zIndex = 5; a.el.animate([{ transform: "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px)" }, { transform: "translate(" + (from.left - to.left) * .4 + "px," + ((from.top - to.top) * .4 - 34) + "px) scale(1.25)", offset: .45 }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.3,.7,.2,1)" }).onfinish = function () { a.el.style.zIndex = ""; };
      }
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
