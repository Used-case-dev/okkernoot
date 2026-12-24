/* BillingToggle from Okkernoot, https://okkernoot.dev/lib/#/c/BillingToggle. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "BillingToggle.css");

const HTML = `
  <div style="padding: 32px 28px" class="cf-billing" id="bil">
    <div class="cf-seg" role="group">
      <button data-part="monthly" aria-pressed="true" data-p="m">Monthly</button>
      <button data-part="yearly" aria-pressed="false" data-p="y">Yearly</button>
    </div>
    <div class="cf-billing__price"><b id="bilp">$24</b><span>per month</span></div>
    <p class="cf-item__s" id="bils" style="margin: 0">Cancel any month</p>
  </div>
`;

customElements.define("okk-billing-toggle", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "BillingToggle";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#bil"),
        seg = w.querySelector(".cf-seg"),
        p = query("#bilp"),
        s = query("#bils");
      var D = { m: ["$24", "Cancel any month"], y: ["$20", "$240 a year at once, you save $48"] };
      var pill = document.createElement("span");
      pill.className = "cf-seg__pill cf-seg__pill--k";
      seg.prepend(pill);
      function place() {
        var on = seg.querySelector('[aria-pressed="true"]');
        pill.style.setProperty("--pil-l", on.offsetLeft + "px");
        pill.style.setProperty("--pil-r", seg.clientWidth - on.offsetLeft - on.offsetWidth + "px");
      }
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b || b.getAttribute("aria-pressed") === "true") return;
        seg.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b);
        });
        place();
        var d = D[b.dataset.p];
        p.className = "is-out";
        setTimeout(function () {
          p.textContent = d[0];
          s.textContent = d[1];
          p.className = "is-in";
        }, 180);
      });
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
      place();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
