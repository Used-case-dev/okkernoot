/* SiteFooter from Okkernoot, https://okkernoot.dev/lib/#/c/SiteFooter. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SiteFooter.css");

const HTML = `
  <footer class="x-sf" id="x-sf">
    <div class="x-sf__g"><p>Rooms, hours and money of your studio in one place.</p></div>
    <div class="x-sf__b">
      <span>Halfway, 2026</span>
      <div></div>
    </div>
  </footer>
`;

customElements.define("okk-site-footer", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "SiteFooter";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-sf"), g = w.firstElementChild, s = w.querySelector(".x-sf__b div"), small = matchMedia("(max-width: 760px)");
      [["Product", ["Bookings", "Payments", "Classes", "What is new"]], ["For", ["Yoga", "Music lessons", "Workshops", "Gyms"]], ["Help", ["Questions", "Move from another app", "Talk to us"]], ["Halfway", ["Our story", "Prices", "Privacy", "Terms"]]].forEach(function (c) { var d = document.createElement("details"); d.innerHTML = '<summary data-part=question><h3>' + c[0] + '</h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><ul>' + c[1].map(function (x) { return '<li><a data-part=link href="#">' + x + "</a></li>"; }).join("") + "</ul>"; g.append(d); });
      [["instagram", "Instagram"], ["linkedin", "LinkedIn"], ["x", "X"], ["github", "GitHub"]].forEach(function (x) { s.innerHTML += '<a data-part=link href="#" aria-label="' + x[1] + '" title="' + x[1] + '"><i style="--m:url(https://okkernoot.dev/lib/media/brands/' + x[0] + '.svg)"></i></a>'; });
      function fit() { [].forEach.call(g.querySelectorAll("details"), function (d) { d.open = !small.matches; }); } fit(); small.addEventListener("change", fit);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
