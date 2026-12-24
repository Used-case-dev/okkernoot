/* Pricing from Okkernoot, https://okkernoot.dev/lib/#/c/Pricing. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Pricing.css");

const HTML = `
  <section class="x-pr" id="x-pr">
    <div class="x-pr__top">
      <h2>Pay for what you carry</h2>
      <div class="x-pr__s">
        <i></i>
        <button data-part="per-month" type="button" aria-pressed="false">Per month</button>
        <button data-part="per-year" type="button" aria-pressed="true">Per year</button>
      </div>
    </div>
    <div class="x-pr__g" style="--at:1"><i></i></div>
  </section>
`;

customElements.define("okk-pricing", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Pricing";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var w = query("#x-pr"), g = w.querySelector(".x-pr__g"), s = w.querySelector(".x-pr__s"), year = true, at = 1,
        P = [["bicycle", "On your own", "For your first customers", 9, 7, ["20 orders a week", "One address to send from", "Help by mail"], "Start on your own"], ["cargo-bike", "With a few", "When you no longer do it alone", 29, 24, ["400 orders a week", "Three addresses", "Everyone sees the same list", "Help within a day"], "Start with a few"], ["delivery-van", "The whole shop", "For shops with their own stock", 79, 66, ["As many orders as you like", "All your addresses", "Your own labels", "Someone you can call"], "Start with the shop"]];
      var roll = "<i>" + [0,1,2,3,4,5,6,7,8,9].map(function (n) { return "<u>" + n + "</u>"; }).join("") + "</i>";
      P.forEach(function (p, i) {
        var a = document.createElement("article"); a.dataset.part = "plan"; a.className = "x-pr__p"; a.innerHTML = '<img src="https://okkernoot.dev/lib/media/emoji3d/realistic/' + p[0] + '.webp" alt=""><h3>' + p[1] + "</h3><p>" + p[2] + '</p><div class="x-pr__m"><b aria-hidden="true">$' + (p[3] > 9 ? "<span>" + roll + "</span>" : "") + "<span>" + roll + "</span></b>a month</div><small></small><ul>" + p[5].map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul><button data-part=choose class="cf-b" type="button">' + p[6] + "</button>";
        a.onclick = function () { pick(i); }; a.querySelector("button").onfocus = function () { pick(i); }; g.append(a); p.el = a;
      });
      function pick(i) { at = i; P.forEach(function (p, k) { p.el.classList.toggle("is-on", k === i); }); g.style.setProperty("--at", i); g.style.setProperty("--y", P[i].el.offsetTop + "px"); g.style.setProperty("--h", P[i].el.offsetHeight + "px"); }
      function price() {
        [].forEach.call(s.querySelectorAll("button"), function (b, k) { var on = (k === 1) === year; b.setAttribute("aria-pressed", on); if (on) { s.firstElementChild.style.width = b.offsetWidth + "px"; s.firstElementChild.style.transform = "translateX(" + b.offsetLeft + "px)"; } });
        P.forEach(function (p) { var v = String(year ? p[4] : p[3]), D = p.el.querySelectorAll("b span i"); [].forEach.call(D, function (d, k) { d.style.transform = "translateY(" + -(+v.padStart(D.length, "0")[k] * 50) + "px)"; }); p.el.querySelector(".x-pr__m").setAttribute("aria-label", "$" + v + " a month"); p.el.querySelector("small").textContent = year ? "$" + (p[3] - p[4]) * 12 + " less over a year" : ""; });
      }
      s.onclick = function (e) { var b = e.target.closest("button"); if (b) { year = b === s.lastElementChild; price(); } };
      pick(1); price(); onPage(window, "resize", function () { pick(at); price(); }); if (document.fonts) document.fonts.ready.then(function () { pick(at); price(); });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
