/* ComparisonTable from Okkernoot, https://okkernoot.dev/lib/#/c/ComparisonTable. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ComparisonTable.css");

const HTML = `
  <section class="cf-versus" style="padding: 44px 20px">
    <h2>How we compare</h2>
    <p class="cf-versus__p">What each is good at, and where to watch out.</p>
    <div class="cf-versus__w" tabindex="0" role="region" aria-label="Comparison with other tools">
      <table id="vt"></table>
    </div>
    <p class="cf-versus__f">Example names and prices. Put the month you checked the prices here, and link to the page you got them from.</p>
  </section>
`;

customElements.define("okk-comparison-table", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ComparisonTable";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var Y =
          '<span class="y"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg><span class="cf-vh">Yes</span></span>',
        N =
          '<span class="n"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg><span class="cf-vh">No</span></span>',
        H = ["Studio North", "Boardly", "Planwise", "Gridhub"],
        R = [
          [
            "Built for",
            "Small studios that plan and bill",
            "Teams with a whiteboard",
            "Freelancers with many projects",
            "Agencies from 50 people",
          ],
          ["Price", "Free, or $12 a month", "$8 per person a month", "$19 a month", "From $400 a month"],
          ["Free start", "Yes, without a card", "3 boards", "14 days", "On request"],
          ["Planning and invoices together", 1, 0, 1, 1],
          ["Works with your own AI", 1, 1, 0, 0],
          ["Works offline", 1, 0, 0, 1],
          ["One price for everyone", 1, 0, 1, 1],
          [
            "Good at",
            "Everything for one studio in one place, ready in ten minutes.",
            "Thinking together on a large board.",
            "Tracking hours per project.",
            "Rights and roles for large teams.",
          ],
          [
            "Watch out",
            "New, and made for up to 20 people.",
            "No planning and no invoices.",
            "Dated on a phone.",
            "You need training to begin.",
          ],
        ],
        t = query("#vt");
      t.innerHTML =
        '<thead><tr><th scope="col"><span class="cf-vh">Tool</span></th>' +
        H.map(function (h, i) {
          return '<th scope="col"' + (i ? "" : ' class="me"') + "><span><i>" + h[0] + "</i>" + h + "</span></th>";
        }).join("") +
        "</tr></thead><tbody>" +
        R.map(function (r) {
          return (
            '<tr><th scope="row">' +
            r[0] +
            "</th>" +
            r
              .slice(1)
              .map(function (v, i) {
                return "<td" + (i ? "" : ' class="me"') + ">" + (v === 1 ? Y : v === 0 ? N : v) + "</td>";
              })
              .join("") +
            "</tr>"
          );
        }).join("") +
        "</tbody>";
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
