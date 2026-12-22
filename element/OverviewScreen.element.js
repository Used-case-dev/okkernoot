/* OverviewScreen from Okkernoot, https://okkernoot.dev/lib/#/c/OverviewScreen. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "OverviewScreen.css");

const HTML = `
  <div class="cf-scr" id="ov">
    <aside class="cf-scr__s">
      <b>North Legal</b>
      <a aria-current="page"><svg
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
          <rect x="4.5" y="4.5" width="6" height="6" rx="1.5"></rect>
          <rect x="13.5" y="4.5" width="6" height="6" rx="1.5"></rect>
          <rect x="4.5" y="13.5" width="6" height="6" rx="1.5"></rect>
          <rect x="13.5" y="13.5" width="6" height="6" rx="1.5"></rect>
        </svg>Overview</a>
      <a><svg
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
          <circle cx="9" cy="8.5" r="3.2"></circle>
          <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"></path>
          <path d="M16 5.600a3 3 0 0 1 0 5.800M17.5 14.400c1.7.7 2.7 2.3 3 4.6"></path>
        </svg>Clients</a>
      <a><svg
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
          <path
            d="M4 7a1.5 1.5 0 0 1 1.5-1.500h4L11.5 8h7A1.5 1.5 0 0 1 20 9.500v8a1.5 1.5 0 0 1-1.5 1.500h-13A1.5 1.5 0 0 1 4 17.500z"
          ></path>
        </svg>Cases<small>107</small></a>
      <a><svg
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
          <path d="M6 3.500h8l4 4v13H6z"></path>
          <path d="M14 3.500v4h4"></path>
        </svg>Documents</a>
      <a><svg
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
          <rect x="4" y="5.5" width="16" height="14" rx="2.5"></rect>
          <path d="M8 3.500v4M16 3.500v4M4 10h16"></path>
        </svg>Calendar</a>
      <a><svg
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
          <rect x="3.5" y="6" width="17" height="12.5" rx="2.5"></rect>
          <path d="M3.5 10.500h17M7 15h3"></path>
        </svg>Billing</a>
      <em>Office</em>
      <a><svg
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
          <circle cx="12" cy="8.5" r="3.5"></circle>
          <path d="M5 20c.8-3.7 3.5-5.5 7-5.500s6.2 1.8 7 5.5"></path>
        </svg>Team</a>
      <a><svg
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
          <circle cx="12" cy="12" r="3"></circle>
          <path
            d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
          ></path>
        </svg>Settings</a>
      <span class="cf-scr__u"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""><span>Emma Jansen<small>Partner</small></span></span>
    </aside>
    <main class="cf-scr__m">
      <div class="cf-scr__h">
        <h2>Good morning, Emma</h2>
        <button class="cf-btn cf-btn--primary" type="button" data-do="toast:Opens a new case">New case</button>
      </div>
      <div class="cf-ov__k">
        <div><span class="cf-mu">Active cases</span><b>107</b><span class="cf-mu">9 more than in November</span></div>
        <div><span class="cf-mu">Due in 7 days</span><b>11</b><span class="cf-mu">2 without anyone on it</span></div>
        <div><span class="cf-mu">Billed this month</span><b>$28,650</b><span class="cf-mu">$4,100 still open</span></div>
      </div>
      <div class="cf-ov__d">
        <div>
          <h4>Motion to dismiss</h4>
          <dl>
            <dt>Client</dt>
            <dd>Peter Daniel</dd>
            <dt>Court date</dt>
            <dd>January 10</dd>
            <dt>By</dt>
            <dd>Lina Baker</dd>
          </dl>
        </div>
        <div>
          <h4>Statement of defense</h4>
          <dl>
            <dt>Client</dt>
            <dd>Ada Johnson</dd>
            <dt>Court date</dt>
            <dd>January 12</dd>
            <dt>By</dt>
            <dd>David Smith</dd>
          </dl>
        </div>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 6px">
        <div class="cf-tabs" style="margin-right: auto">
          <button type="button" aria-pressed="true">All</button>
          <button type="button" aria-pressed="false">Active</button>
          <button type="button" aria-pressed="false">Waiting</button>
          <button type="button" aria-pressed="false">Closed</button>
        </div>
        <label class="cf-search" style="width: 190px"><svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          >
            <circle cx="11" cy="11" r="6.5"></circle>
            <path d="m20 20-4-4"></path>
          </svg><input class="cf-input" placeholder="Search cases" aria-label="Search cases" style="height: 34px"></label>
      </div>
      <div class="cf-tablewrap"><table class="cf-table" id="ovt"></table></div>
    </main>
  </div>
`;

customElements.define("okk-overview-screen", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var D = [
          ["23882", "Peter Daniel", "Active", "Civil", "Lina Baker"],
          ["23881", "Ada Johnson", "Waiting", "Criminal", "David Smith"],
          ["23880", "Marc Olsen", "Active", "Civil", "Emma Jansen"],
          ["23876", "Nora Klein", "Closed", "Family", "Lina Baker"],
          ["23871", "Tariq Aziz", "Waiting", "Labor", "Arjun Mehta"],
        ],
        w = query("#ov"),
        t = query("#ovt"),
        q = w.querySelector("input"),
        s = "All";
      function draw() {
        var v = q.value.toLowerCase(),
          r = D.filter(function (d) {
            return (s === "All" || d[2] === s) && d.join(" ").toLowerCase().indexOf(v) > -1;
          });
        t.innerHTML =
          "<thead><tr><th>Case</th><th>Client</th><th>Status</th><th>Kind</th><th>By</th></tr></thead><tbody>" +
          (r
            .map(function (d) {
              return (
                '<tr><td class="cf-mono">' +
                d[0] +
                "</td><td>" +
                d[1] +
                '</td><td><span class="cf-status' +
                (d[2] === "Active" ? " cf-status--green" : d[2] === "Waiting" ? " cf-status--orange" : "") +
                '">' +
                d[2] +
                "</span></td><td>" +
                d[3] +
                "</td><td>" +
                d[4] +
                "</td></tr>"
              );
            })
            .join("") || '<tr><td colspan="5" class="cf-mu">No cases found</td></tr>') +
          "</tbody>";
      }
      q.addEventListener("input", draw);
      w.querySelector(".cf-tabs").onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        this.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b);
        });
        s = b.textContent;
        ContentFirst.smooth(draw, ".cf-table tbody tr, .cf-tablewrap");
      };
      w.querySelector("aside").onclick = function (e) {
        var a = e.target.closest("a");
        if (a) {
          this.querySelectorAll("a").forEach(function (x) {
            x.removeAttribute("aria-current");
          });
          a.setAttribute("aria-current", "page");
        }
      };
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
