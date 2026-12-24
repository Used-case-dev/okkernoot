/* ProviderPicker from Okkernoot, https://okkernoot.dev/lib/#/c/ProviderPicker. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ProviderPicker.css");

const HTML = `
  <div class="cf-pg">
    <div class="cf-prov" id="pv">
      <div>
        <h3>How do people pay you?</h3>
        <div class="cf-prov__g" data-many></div>
      </div>
      <div>
        <h3>Where is your calendar?</h3>
        <div class="cf-prov__g" role="radiogroup" aria-label="Calendar"></div>
      </div>
    </div>
    <div class="cf-row2" style="margin-top: 28px"><button data-part="connect" class="cf-lbtn" type="button">Connect 2</button></div>
  </div>
`;

customElements.define("okk-provider-picker", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ProviderPicker";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#pv"),
        g = w.querySelectorAll(".cf-prov__g"),
        b = w.parentNode.querySelector(".cf-lbtn"),
        D = [
          [
            ["stripe", "Stripe", 1],
            ["mollie", "Mollie"],
            ["paypal", "PayPal"],
            ["klarna", "Klarna"],
            ["paddle", "Paddle"],
            ["lemonsqueezy", "Lemon Squeezy"],
          ],
          [
            ["googlecalendar", "Google", 1],
            ["apple", "Apple"],
            ["calendly", "Calendly"],
            ["notion", "Notion"],
          ],
        ];
      g.forEach(function (e, k) {
        e.innerHTML = D[k]
          .map(function (d) {
            return (
              '<button data-part=provider type="button" role="' +
              (k ? "radio" : "checkbox") +
              '" aria-checked="' +
              !!d[2] +
              '"><img src="https://okkernoot.dev/lib/media/brands-color/' +
              d[0] +
              '.svg" alt=""><span>' +
              d[1] +
              '</span><i><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg></i></button>'
            );
          })
          .join("");
        e.onclick = function (v) {
          var x = v.target.closest("button");
          if (!x) return;
          if (k)
            e.querySelectorAll("button").forEach(function (y) {
              y.setAttribute("aria-checked", y === x);
            });
          else x.setAttribute("aria-checked", x.getAttribute("aria-checked") !== "true");
          var n = w.querySelectorAll("[aria-checked=true]").length;
          b.textContent = "Connect " + n;
        };
      });
      b.onclick = function () {
        ContentFirst.toast(
          [].map
            .call(w.querySelectorAll("[aria-checked=true] span"), function (x) {
              return x.textContent;
            })
            .join(", ") + " connected",
        );
      };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
