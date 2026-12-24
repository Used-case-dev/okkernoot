/* SpendAlert from Okkernoot, https://okkernoot.dev/lib/#/c/SpendAlert. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SpendAlert.css");

const HTML = `
  <div style="padding: 22px 28px; width: 100%; max-width: 600px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-h1" style="margin-bottom: 12px">Budget for AI</div>
    <div class="cf-meta">December</div>
    <div class="cf-spend__now"><b>$64.20</b><span id="sat">of $100</span></div>
    <div class="cf-spend__track" id="st"><i style="width: 64.2%"></i></div>
    <div class="cf-setrow">
      <div><b>Budget per month</b></div>
      <div class="cf-affix" style="width: 140px; flex: none">
        <span>$</span>
        <input
          data-part="budget-per-month"
          id="sab"
          inputmode="numeric"
          value="100"
          aria-label="Budget per month"
        >
      </div>
    </div>
    <div class="cf-setrow">
      <div><b>Warn me at</b><small>By mail and in the app</small></div>
      <div class="cf-chips" id="sap">
        <button data-part="filter" class="cf-filter" type="button" aria-pressed="true" data-p="50">50%</button>
        <button data-part="filter" class="cf-filter" type="button" aria-pressed="true" data-p="80">80%</button>
        <button data-part="filter" class="cf-filter" type="button" aria-pressed="true" data-p="100">100%</button>
      </div>
    </div>
    <div class="cf-setrow">
      <div><b>At the limit</b><small id="sam">Stop until next month</small></div>
      <div class="cf-seg" role="group" id="sas">
        <button data-part="stop" aria-pressed="true" data-t="Stop until next month">Stop</button>
        <button data-part="keep-going" aria-pressed="false" data-t="Keep going, with a message every $10">Keep going</button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-spend-alert", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "SpendAlert";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var T = query("#st"),
        P = query("#sap"),
        B = query("#sab"),
        spent = 64.2;
      function marks() {
        T.querySelectorAll(".cf-spend__mark").forEach(function (m) {
          m.remove();
        });
        P.querySelectorAll("[aria-pressed=true]").forEach(function (b) {
          var p = +b.dataset.p;
          T.insertAdjacentHTML(
            "beforeend",
            '<span class="cf-spend__mark" style="left:calc(' + p + '% - 1px)"><span>' + p + "%</span></span>",
          );
        });
        var bud = +B.value || 100;
        T.querySelector("i").style.width = Math.min(100, (spent / bud) * 100) + "%";
        query("#sat").textContent = "of $" + bud;
      }
      P.addEventListener("click", function (e) {
        var b = e.target.closest("[data-p]");
        if (b) {
          b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
          marks();
        }
      });
      B.addEventListener("input", function () {
        B.value = B.value.replace(/\D/g, "");
        marks();
      });
      var seg = query("#sas"),
        pill = document.createElement("span");
      pill.className = "cf-seg__pill cf-seg__pill--k";
      seg.prepend(pill);
      function place() {
        var on = seg.querySelector('[aria-pressed="true"]');
        pill.style.setProperty("--pil-l", on.offsetLeft + "px");
        pill.style.setProperty("--pil-r", seg.clientWidth - on.offsetLeft - on.offsetWidth + "px");
      }
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        seg.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b);
        });
        query("#sam").textContent = b.dataset.t;
        place();
      });
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
      place();
      marks();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
