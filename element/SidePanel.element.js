/* SidePanel from Okkernoot, https://okkernoot.dev/lib/#/c/SidePanel. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SidePanel.css");

const HTML = `
  <div class="cf-sidepanel" id="sp" style="min-height: max(560px, 100vh)">
    <div class="cf-sidepanel__main">
      <div style="display: flex; align-items: center; margin-bottom: 16px">
        <div class="cf-h1" style="margin-right: auto">Customers</div>
        <button
          data-part="add-customer"
          class="cf-btn cf-btn--primary"
          type="button"
          data-do="toast:Opens a new customer"
        >Add customer</button>
      </div>
      <div class="cf-rows" id="spl"></div>
    </div>
    <div class="cf-sidepanel__panel" role="region" aria-label="Details">
      <div class="cf-sidepanel__in" id="spi"></div>
    </div>
  </div>
`;

customElements.define("okk-side-panel", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "SidePanel";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var D = [
          [
            "Light Room",
            "Utrecht",
            "head-sanne.jpg",
            "Active",
            "green",
            "$4,820",
            "March 2024",
            "148",
            "December invoice paid",
            "January schedule shared",
          ],
          [
            "Garden Works Hoorn",
            "Hoorn",
            "head-joris.jpg",
            "Active",
            "green",
            "$2,310",
            "June 2025",
            "61",
            "Offer for spring accepted",
            "New photos delivered",
          ],
          [
            "Smith Bakery",
            "Leiden",
            "head-david.jpg",
            "Waiting for payment",
            "orange",
            "$960",
            "October 2025",
            "22",
            "Reminder sent for November invoice",
            "Second reminder planned",
          ],
          [
            "Clay Atelier",
            "Haarlem",
            "head-lina.jpg",
            "Trial",
            "blue",
            "$0",
            "December 2026",
            "3",
            "Trial started",
            "First class booked",
          ],
          [
            "Jansen Bikes",
            "Zwolle",
            "head-emma.jpg",
            "Cancelled",
            "red",
            "$1,140",
            "January 2025",
            "40",
            "Subscription cancelled",
            "Last invoice paid",
          ],
        ],
        cur = 0;
      var L = query("#spl"),
        P = query("#spi"),
        S = query("#sp"),
        M = "https://okkernoot.dev/lib/media/photos/";
      var I = function (d) {
        return (
          '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          d +
          "</svg>"
        );
      };
      L.innerHTML = D.map(function (c, i) {
        return (
          '<button data-part=customer class="cf-rowbtn" type="button" data-i="' +
          i +
          '"><span class="cf-av"><img src="' +
          M +
          c[2] +
          '" alt=""></span><div><b>' +
          c[0] +
          "</b><small>" +
          c[1] +
          '</small></div><span class="cf-status cf-status--' +
          c[4] +
          '">' +
          c[3] +
          '</span><span class="cf-num" style="width:76px;text-align:right">' +
          c[5] +
          "</span></button>"
        );
      }).join("");
      function show(i) {
        cur = (i + D.length) % D.length;
        var c = D[cur];
        L.querySelectorAll(".cf-rowbtn").forEach(function (r, k) {
          r.setAttribute("aria-current", k === cur);
        });
        S.classList.add("is-open");
        P.innerHTML =
          '<div class="cf-sidepanel__bar"><span class="cf-meta">' +
          (cur + 1) +
          " of " +
          D.length +
          '</span><button data-part=previous class="cf-ib" type="button" data-tip="Previous" data-tip-side="bottom" aria-label="Previous" data-m="-1">' +
          I('<path d="m6 15 6-6 6 6"/>') +
          '</button><button data-part=next class="cf-ib" type="button" data-tip="Next" data-tip-side="bottom" aria-label="Next" data-m="1">' +
          I('<path d="m6 9 6 6 6-6"/>') +
          '</button><button data-part=close class="cf-ib" type="button" data-tip="Close" data-tip-side="bottom" data-tip-align="end" aria-label="Close" data-x>' +
          I('<path d="M6 6l12 12M18 6 6 18"/>') +
          "</button></div>" +
          '<div style="display:flex;align-items:center;gap:14px"><span class="cf-av cf-av--lg"><img src="' +
          M +
          c[2] +
          '" alt=""></span><div><div class="cf-h2">' +
          c[0] +
          '</div><span class="cf-status cf-status--' +
          c[4] +
          '" style="margin-top:4px">' +
          c[3] +
          "</span></div></div>" +
          '<dl class="cf-kv"><dt>City</dt><dd>' +
          c[1] +
          "</dd><dt>Customer since</dt><dd>" +
          c[6] +
          "</dd><dt>Revenue</dt><dd>" +
          c[5] +
          "</dd><dt>Classes</dt><dd>" +
          c[7] +
          "</dd></dl>" +
          '<div class="cf-meta" style="margin-bottom:6px">Latest</div><div class="cf-tl" style="margin-bottom:22px"><div data-part=event class="cf-tl__item">' +
          c[8] +
          '<time>yesterday</time></div><div data-part=event class="cf-tl__item">' +
          c[9] +
          "<time>3 days</time></div></div>" +
          '<div style="display:flex;gap:8px"><button data-part=make-invoice class="cf-btn cf-btn--soft" type="button" data-do="busy:Draft ready">Make invoice</button><button data-part=send-mail class="cf-btn" type="button" data-do="toast:Opens a new mail">Send mail</button></div>';
      }
      L.addEventListener("click", function (e) {
        var r = e.target.closest(".cf-rowbtn");
        if (r) show(+r.dataset.i);
      });
      P.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.m) {
          show(cur + +b.dataset.m);
          P.querySelector('[data-m="' + b.dataset.m + '"]').focus();
        }
        if (b.hasAttribute("data-x")) close();
      });
      /* Closing puts you back on the row you came from. */
      function close() {
        if (!S.classList.contains("is-open")) return;
        S.classList.remove("is-open");
        L.querySelectorAll(".cf-rowbtn").forEach(function (r, k) {
          r.setAttribute("aria-current", false);
          if (k === cur) r.focus({ preventScroll: true });
        });
      }
      onPage(document, "keydown", function (e) {
        if (e.key === "Escape") close();
      });
      /* On a phone you start with the list, because the panel covers it. */
      if (matchMedia("(min-width: 721px)").matches) show(0);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
