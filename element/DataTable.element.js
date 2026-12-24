/* DataTable from Okkernoot, https://okkernoot.dev/lib/#/c/DataTable. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "DataTable.css");

const HTML = `
  <div style="padding: 22px 28px">
    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px; flex-wrap: wrap">
      <div class="cf-h1" style="margin-right: auto">Members</div>
      <div class="cf-filters" style="margin: 0" id="dtf">
        <button data-part="filter" class="cf-filter" type="button" aria-pressed="true" data-f>All</button>
        <button data-part="filter" class="cf-filter" type="button" aria-pressed="false" data-f="Active">Active</button>
        <button data-part="filter" class="cf-filter" type="button" aria-pressed="false" data-f="Trial">Trial</button>
        <button data-part="filter" class="cf-filter" type="button" aria-pressed="false" data-f="Cancelled">Cancelled</button>
      </div>
    </div>
    <div class="cf-dtable-wrap">
      <table class="cf-dtable" id="dt">
        <thead>
          <tr>
            <th>
              <span class="cf-check"><input data-part="select-all" type="checkbox" aria-label="Select all" id="dta"></span>
            </th>
            <th data-k="0">
              <button data-part="name" type="button">Name<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 15 6-6 6 6"></path>
                </svg></button>
            </th>
            <th data-k="1">
              <button data-part="city" type="button">City<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 15 6-6 6 6"></path>
                </svg></button>
            </th>
            <th>Status</th>
            <th data-k="3" class="r">
              <button data-part="classes" type="button">Classes<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 15 6-6 6 6"></path>
                </svg></button>
            </th>
            <th data-k="4" class="r" aria-sort="descending">
              <button data-part="revenue" type="button">Revenue<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 15 6-6 6 6"></path>
                </svg></button>
            </th>
            <th data-k="5">
              <button data-part="latest" type="button">Latest<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 15 6-6 6 6"></path>
                </svg></button>
            </th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
    <div class="cf-pager" id="dtp" style="margin-top: 10px">
      <span class="cf-pager__info"></span>
      <button
        data-part="previous"
        class="cf-ib"
        type="button"
        data-tip="Previous"
        aria-label="Previous"
        data-m="-1"
      >
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m14 6-6 6 6 6"></path>
        </svg>
      </button>
      <button
        data-part="next"
        class="cf-ib"
        type="button"
        data-tip="Next"
        data-tip-align="end"
        aria-label="Next"
        data-m="1"
      >
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m10 6 6 6-6 6"></path>
        </svg>
      </button>
    </div>
  </div>
`;

customElements.define("okk-data-table", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "DataTable";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var M = "https://okkernoot.dev/lib/media/photos/",
        D = [
          ["Sanne Visser", "Utrecht", "Active", 148, 4820, 1, "head-sanne.jpg"],
          ["Joris de Vries", "Haarlem", "Active", 61, 2310, 3, "head-joris.jpg"],
          ["Lina Bakker", "Leiden", "Trial", 3, 0, 0, "head-lina.jpg"],
          ["Arjun Mehta", "Utrecht", "Active", 92, 3140, 2, "head-arjun.jpg"],
          ["David Smit", "Leiden", "Cancelled", 22, 960, 41, "head-david.jpg"],
          ["Emma Jansen", "Zwolle", "Active", 40, 1140, 6, "head-emma.jpg"],
          ["Fleur de Boer", "Utrecht", "Active", 57, 1890, 1],
          ["Tim Kok", "Amersfoort", "Trial", 2, 0, 4],
          ["Iris Mulder", "Utrecht", "Active", 113, 3620, 0],
          ["Bram Peters", "Zeist", "Cancelled", 9, 310, 88],
          ["Yara El Amrani", "Utrecht", "Active", 36, 1260, 5],
          ["Daan Hendriks", "Nieuwegein", "Active", 18, 640, 12],
          ["Mila Bos", "Utrecht", "Trial", 1, 0, 2],
          ["Sem Vos", "Houten", "Active", 74, 2480, 7],
        ];
      var T = query("#dt"),
        B = T.tBodies[0],
        P = query("#dtp"),
        f = "",
        k = 4,
        dir = -1,
        pg = 0,
        N = 7,
        sel = {};
      var TAG = { Active: "green", Trial: "blue", Cancelled: "red" },
        G = ["g1", "g2", "g3", "g4"];
      function ago(d) {
        return d === 0 ? "today" : d === 1 ? "yesterday" : d < 14 ? d + " days ago" : Math.round(d / 7) + " weeks ago";
      }
      function rows() {
        return D.filter(function (r) {
          return !f || r[2] === f;
        }).sort(function (a, b) {
          var x = a[k],
            y = b[k];
          return (typeof x === "string" ? x.localeCompare(y) : x - y) * dir;
        });
      }
      function draw() {
        var all = rows(),
          last = Math.max(0, Math.ceil(all.length / N) - 1);
        pg = Math.min(pg, last);
        var r = all.slice(pg * N, pg * N + N);
        B.innerHTML = r
          .map(function (x, i) {
            var id = x[0];
            return (
              '<tr class="' +
              (sel[id] ? "is-sel" : "") +
              '"><td><span class="cf-check"><input data-part=option type="checkbox" aria-label="' +
              id +
              ' select" data-id="' +
              id +
              '"' +
              (sel[id] ? " checked" : "") +
              '></span></td><td><span class="who"><span class="cf-av cf-av--sm ' +
              (x[6] ? "" : "cf-av--" + G[D.indexOf(x) % 4]) +
              '">' +
              (x[6] ? '<img src="' + M + x[6] + '" alt="">' : "") +
              "</span>" +
              id +
              '</span></td><td class="muted">' +
              x[1] +
              '</td><td><span class="cf-status cf-status--' +
              TAG[x[2]] +
              '">' +
              x[2] +
              '</span></td><td class="r">' +
              x[3] +
              '</td><td class="r">$' +
              x[4].toLocaleString("en-US") +
              '</td><td class="muted">' +
              ago(x[5]) +
              "</td></tr>"
            );
          })
          .join("");
        P.querySelector(".cf-pager__info").innerHTML = all.length
          ? "<b>" + (pg * N + 1) + "</b> to <b>" + Math.min(all.length, pg * N + N) + "</b> of " + all.length
          : "No members with this status";
        P.querySelectorAll(".cf-ib")[0].disabled = pg === 0;
        P.querySelectorAll(".cf-ib")[1].disabled = pg >= last;
        var a = query("#dta"),
          ids = r.map(function (x) {
            return x[0];
          }),
          n = ids.filter(function (i) {
            return sel[i];
          }).length;
        a.checked = n && n === ids.length;
        a.indeterminate = n > 0 && n < ids.length;
      }
      T.tHead.addEventListener("click", function (e) {
        var b = e.target.closest("th[data-k] button");
        if (!b) return;
        var th = b.parentNode,
          nk = +th.dataset.k;
        dir = nk === k ? -dir : nk === 0 || nk === 1 ? 1 : -1;
        k = nk;
        T.tHead.querySelectorAll("th").forEach(function (x) {
          x.removeAttribute("aria-sort");
        });
        th.setAttribute("aria-sort", dir > 0 ? "ascending" : "descending");
        ContentFirst.smooth(draw, "#dt tbody tr, #dt thead, #dtp");
      });
      T.addEventListener("change", function (e) {
        var c = e.target;
        if (c.id === "dta") {
          B.querySelectorAll("input").forEach(function (x) {
            sel[x.dataset.id] = c.checked;
          });
        } else if (c.dataset.id) sel[c.dataset.id] = c.checked;
        ContentFirst.smooth(draw, "#dt tbody tr, #dt thead, #dtp");
      });
      P.addEventListener("click", function (e) {
        var b = e.target.closest("[data-m]");
        if (b && !b.disabled) {
          pg += +b.dataset.m;
          ContentFirst.smooth(draw, "#dt tbody tr, #dt thead, #dtp");
        }
      });
      query("#dtf").addEventListener("click", function (e) {
        var b = e.target.closest("[data-f]");
        if (!b) return;
        this.querySelectorAll("[data-f]").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b);
        });
        f = b.dataset.f;
        pg = 0;
        ContentFirst.smooth(draw, "#dt tbody tr, #dt thead, #dtp");
      });
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
