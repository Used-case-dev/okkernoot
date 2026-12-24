/* FilterBar from Okkernoot, https://okkernoot.dev/lib/#/c/FilterBar. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "FilterBar.css");

const HTML = `
  <div style="padding: 22px 28px; width: 100%; max-width: 720px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px">
      <div class="cf-h1" style="margin-right: auto">Leads</div>
      <span class="cf-item__s" id="fbn"></span>
    </div>
    <div class="cf-fbar" id="fb"></div>
    <div class="cf-rows" id="fbr" style="margin-top: 12px"></div>
  </div>
`;

customElements.define("okk-filter-bar", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "FilterBar";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var D = [
        ["Smith Bakery", "New", "Website", "Leiden", 1200],
        ["Clay Atelier", "Talking", "Referred", "Haarlem", 3400],
        ["Jansen Bikes", "New", "Website", "Zwolle", 800],
        ["Garden Works Hoorn", "Offer", "Fair", "Hoorn", 5200],
        ["Sun Café", "New", "Referred", "Utrecht", 950],
        ["Iris Hair Studio", "Talking", "Website", "Utrecht", 1800],
        ["Studio Physio", "New", "Website", "Amersfoort", 2600],
      ];
      var F = [
          ["Status", 1, ["New", "Talking", "Offer"]],
          ["Source", 2, ["Website", "Referred", "Fair"]],
          ["City", 3, ["Utrecht", "Leiden", "Haarlem", "Zwolle", "Hoorn", "Amersfoort"]],
        ],
        on = [
          ["Status", "New"],
          ["Source", "Website"],
        ];
      var B = query("#fb"),
        R = query("#fbr"),
        N = query("#fbn"),
        T = { New: "blue", Talking: "orange", Offer: "green" };
      var X =
        '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>';
      function draw() {
        B.innerHTML =
          on
            .map(function (f, i) {
              return (
                '<span class="cf-fchip"><span>' +
                f[0] +
                " is</span><b>" +
                f[1] +
                '</b><button data-part=remove-filter type="button" aria-label="Remove filter" data-rm="' +
                i +
                '">' +
                X +
                "</button></span>"
              );
            })
            .join("") +
          '<span class="cf-dd"><button data-part=filter class="cf-fadd" type="button" data-add><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Filter</button><div class="cf-pop" hidden style="min-width:200px"></div></span>' +
          (on.length
            ? '<button data-part=clear class="cf-btn cf-btn--text" type="button" data-clear style="margin-left:auto;font-weight:400;color:var(--ink-muted)">Clear</button>'
            : "");
        var hits = D.filter(function (d) {
          return on.every(function (f) {
            var col = F.filter(function (x) {
              return x[0] === f[0];
            })[0][1];
            return d[col] === f[1];
          });
        });
        N.textContent = hits.length + (hits.length === 1 ? " lead" : " leads");
        R.innerHTML = hits.length
          ? hits
              .map(function (d) {
                return (
                  '<div class="cf-item"><div><div class="cf-item__t">' +
                  d[0] +
                  '</div><div class="cf-item__s">' +
                  d[3] +
                  ", through " +
                  d[2].toLowerCase() +
                  '</div></div><span class="cf-status cf-status--' +
                  T[d[1]] +
                  '">' +
                  d[1] +
                  '</span><span style="width:80px;text-align:right;font-variant-numeric:tabular-nums">$' +
                  d[4].toLocaleString("en-US") +
                  "</span></div>"
                );
              })
              .join("")
          : '<p class="cf-item__s" style="padding:14px 0">No leads with these filters. Remove one.</p>';
      }
      function menu(step) {
        var p = B.querySelector(".cf-pop");
        p.hidden = false;
        if (!step) {
          p.innerHTML =
            '<div class="cf-listbox__g">Filter by</div>' +
            F.map(function (f) {
              return '<button data-part=option class="cf-listbox__o" type="button" data-field="' + f[0] + '">' + f[0] + "</button>";
            }).join("");
        } else {
          var f = F.filter(function (x) {
            return x[0] === step;
          })[0];
          p.innerHTML =
            '<div class="cf-listbox__g">' +
            step +
            " is</div>" +
            f[2]
              .map(function (v) {
                return (
                  '<button data-part=option class="cf-listbox__o" type="button" data-val="' +
                  v +
                  '" data-f="' +
                  step +
                  '">' +
                  v +
                  "</button>"
                );
              })
              .join("");
        }
      }
      B.addEventListener("click", function (e) {
        var t = e.target.closest("button");
        if (!t) return;
        e.stopPropagation();
        if (t.dataset.rm != null) {
          on.splice(+t.dataset.rm, 1);
          ContentFirst.smooth(draw, "#fbr > .cf-item, .cf-filters > *");
        } else if (t.hasAttribute("data-add")) menu();
        else if (t.dataset.field) menu(t.dataset.field);
        else if (t.dataset.val) {
          on = on.filter(function (f) {
            return f[0] !== t.dataset.f;
          });
          on.push([t.dataset.f, t.dataset.val]);
          ContentFirst.smooth(draw, "#fbr > .cf-item, .cf-filters > *");
        } else if (t.hasAttribute("data-clear")) {
          on = [];
          ContentFirst.smooth(draw, "#fbr > .cf-item, .cf-filters > *");
        }
      });
      onPage(document, "click", function () {
        var p = B.querySelector(".cf-pop");
        if (p) p.hidden = true;
      });
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
