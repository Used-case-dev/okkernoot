/* ShippingCost from Okkernoot, https://okkernoot.dev/lib/#/c/ShippingCost. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ShippingCost.css");

const HTML = `
  <section class="x-sc" id="x-sc">
    <h2>Send it to <select data-part="country" aria-label="Country"></select></h2>
    <div class="x-sc__b"><label for="x-sc-v">In your bag</label><b></b></div>
    <input data-part="bag" id="x-sc-v" type="range" min="10" max="150" step="5" value="35">
    <p class="x-sc__h" aria-live="polite"></p>
    <div class="x-sc__l" role="radiogroup" aria-label="How it travels"></div>
  </section>
`;

customElements.define("okk-shipping-cost", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ShippingCost";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-sc"), land = w.querySelector("select"), bag = w.querySelector("[type=range]"), sum = w.querySelector(".x-sc__b b"), hint = w.querySelector(".x-sc__h"), list = w.querySelector(".x-sc__l"), how = "slow";
      /* free: from this amount the slow way costs nothing. Days are working days. */
      var L = { "the Netherlands": { free: 50, slow: [4.95, 2], fast: [7.95, 1], shop: [2.95, 2] }, Belgium: { free: 60, slow: [5.95, 2], fast: [11.5, 1], shop: [3.95, 3] }, Germany: { free: 75, slow: [6.95, 3], fast: [14.5, 1], shop: [4.95, 4] }, France: { free: 90, slow: [8.95, 4], fast: [17.5, 2], shop: [5.95, 5] }, Norway: { slow: [16.5, 6], fast: [34, 3] } }, NAME = { slow: "To your door", fast: "As soon as possible", shop: "To a shop near you" };
      Object.keys(L).forEach(function (k) { land.add(new Option(k)); });
      /* No delivery in the weekend and on these days, month and day. Add the holidays of the countries you send to. */
      var OFF = ["01-01", "12-25", "12-26"];
      function closed(d) { return !(d.getDay() % 6) || OFF.indexOf(("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2)) > -1; }
      function day(n) { var d = new Date(); while (n) { d.setDate(d.getDate() + 1); if (!closed(d)) n--; } return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }); } function eur(n) { return n ? "€" + n.toFixed(2) : "Free"; }
      function draw() {
        var c = L[land.value], v = +bag.value, free = c.free && v >= c.free; if (!c[how]) how = "slow"; bag.style.setProperty("--v", (v - bag.min) / (bag.max - bag.min) * 100 + "%"); bag.setAttribute("aria-valuetext", "€" + v); sum.textContent = "€" + v; hint.replaceChildren();
        if (!c.free) hint.textContent = "You may pay import tax when it arrives."; else if (free) hint.textContent = "Sending it is free now."; else { var b = document.createElement("b"); b.textContent = "€" + (c.free - v) + " more"; hint.append(b, " and we send it for free."); }
        var had = document.activeElement && list.contains(document.activeElement);
        list.replaceChildren.apply(list, ["slow", "fast", "shop"].filter(function (k) { return c[k]; }).map(function (k) { var l = document.createElement("label"), i = document.createElement("input"), d = document.createElement("span"), e = document.createElement("em"), t = document.createElement("b"); i.type = "radio"; i.name = "x-sc"; i.dataset.part = "way"; i.checked = k === how; i.onchange = function () { how = k; }; t.textContent = NAME[k]; d.append(t, "On " + day(c[k][1])); e.textContent = eur(k !== "fast" && free ? 0 : c[k][0]); l.append(i, d, e); return l; })); if (had) list.querySelector(":checked").focus();
      }
      land.onchange = bag.oninput = draw; draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
