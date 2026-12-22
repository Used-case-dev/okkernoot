/* Pricing from Okkernoot, https://okkernoot.dev/lib/#/c/Pricing. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Pricing.css");

const HTML = `
  <section class="cf-pg" style="padding-top: 48px">
    <div style="display: grid; justify-items: center; text-align: center; gap: 22px">
      <h2>One price for the whole studio</h2>
      <div class="cf-segs" id="pb" role="radiogroup" aria-label="Pay per">
        <button type="button" role="radio" aria-checked="true">Monthly</button>
        <button type="button" role="radio" aria-checked="false">Yearly</button>
      </div>
    </div>
    <div class="cf-prc" id="pp">
      <div>
        <h3>Start</h3>
        <strong data-m="0" data-y="0"></strong>
        <span data-s>For as long as you want</span>
        <ul>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>10 bookings a month</li>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>One calendar</li>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>Your own page</li>
        </ul>
        <button class="cf-lbtn" type="button" data-do="toast:Your free studio is ready">Start for free</button>
      </div>
      <div class="is-pick">
        <h3>Studio</h3>
        <strong data-m="39" data-y="32"></strong>
        <span data-s>per month</span>
        <ul>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>Unlimited bookings</li>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>Five teachers</li>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>Payments and invoices</li>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>Your own domain</li>
        </ul>
        <button class="cf-lbtn" type="button" data-do="toast:14 days for free">Try 14 days</button>
      </div>
      <div>
        <h3>Team</h3>
        <strong data-m="89" data-y="74"></strong>
        <span data-s>per month</span>
        <ul>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>Everything in Studio</li>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>More than one location</li>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>Roles and permissions</li>
          <li><svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>We move your data</li>
        </ul>
        <button class="cf-lbtn" type="button" data-do="toast:Opens the calendar">Plan a call</button>
      </div>
    </div>
  </section>
`;

customElements.define("okk-pricing", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      var b = queryAll("#pb button"),
        c = queryAll("#pp strong");
      function go(y) {
        b.forEach(function (x, i) {
          x.setAttribute("aria-checked", i === (y ? 1 : 0));
        });
        c.forEach(function (s) {
          var v = "$" + s.dataset[y ? "y" : "m"],
            m = +s.dataset.m,
            n = s.nextElementSibling;
          s.innerHTML =
            '<span class="cf-roll" aria-hidden="true">' +
            v
              .split("")
              .map(function (k, i) {
                return '<span style="--i:' + i + '">' + k + "</span>";
              })
              .join("") +
            '</span><span style="position:absolute;clip-path:inset(50%)">' +
            v +
            "</span>";
          if (m) n.textContent = y ? "per month, you save $" + (m - s.dataset.y) * 12 + " a year" : "per month";
        });
      }
      b[0].onclick = function () {
        go(false);
      };
      b[1].onclick = function () {
        go(true);
      };
      go(false);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
