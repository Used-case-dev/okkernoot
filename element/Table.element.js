/* Table from Okkernoot, https://okkernoot.dev/lib/#/c/Table. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Table.css");

const HTML = `
  <div style="padding: 24px 28px">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 18px">
      <h2 class="cf-h2" style="margin-right: auto">Customers</h2>
      <label class="cf-search" style="width: 200px"><svg
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="6.5"></circle>
          <path d="m20 20-4-4"></path>
        </svg><input
          data-part="search"
          class="cf-input"
          aria-label="Search"
          placeholder="Search"
          style="height: 32px"
        ></label>
      <button data-part="filter" class="cf-ib" data-tip="Filter" aria-label="Filter">
        <svg
          viewBox="0 0 24 24"
          width="17"
          height="17"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M4 6h16M7 12h10M10 18h4"></path>
        </svg>
      </button>
      <button
        data-part="export"
        class="cf-ib"
        data-tip="Export"
        aria-label="Export"
        data-do="toast:4 customers downloaded as CSV"
      >
        <svg
          viewBox="0 0 24 24"
          width="17"
          height="17"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4v11M8 11l4 4 4-4M5 19h14"></path>
        </svg>
      </button>
    </div>
    <div class="cf-tablewrap">
      <table class="cf-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Plan</th>
            <th>Status</th>
            <th class="num">Revenue</th>
            <th class="num">Since</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div class="cf-who">
                <span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""></span>
                <div>Nora <div style="font-size: 12.5px; color: var(--ink-muted)">nora@studionorth.com</div></div>
              </div>
            </td>
            <td>Pro</td>
            <td><span class="cf-tag cf-tag--dot cf-tag--green">Active</span></td>
            <td class="num">$29</td>
            <td class="num" style="color: var(--ink-muted)">Dec 1</td>
          </tr>
          <tr>
            <td>
              <div class="cf-who">
                <span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span>
                <div>Studio <div style="font-size: 12.5px; color: var(--ink-muted)">team@studionorth.com</div></div>
              </div>
            </td>
            <td>Team</td>
            <td><span class="cf-tag cf-tag--dot cf-tag--blue">Trial</span></td>
            <td class="num">$0</td>
            <td class="num" style="color: var(--ink-muted)">Nov 28</td>
          </tr>
          <tr>
            <td>
              <div class="cf-who">
                <span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span>
                <div>Mila de Vries <div style="font-size: 12.5px; color: var(--ink-muted)">mila@example.com</div></div>
              </div>
            </td>
            <td>Pro</td>
            <td><span class="cf-tag cf-tag--dot cf-tag--green">Active</span></td>
            <td class="num">$29</td>
            <td class="num" style="color: var(--ink-muted)">Nov 27</td>
          </tr>
          <tr>
            <td>
              <div class="cf-who">
                <span class="cf-av cf-av--sm cf-av--chrome"></span>
                <div>Guest <div style="font-size: 12.5px; color: var(--ink-muted)">no mail</div></div>
              </div>
            </td>
            <td>Free</td>
            <td><span class="cf-tag cf-tag--dot">Invited</span></td>
            <td class="num">$0</td>
            <td class="num" style="color: var(--ink-muted)">Nov 25</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
`;

customElements.define("okk-table", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Table";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var t = query(".cf-table"),
        q = query(".cf-search input"),
        f = query('[aria-label="Filter"]'),
        st = "All",
        rows = [].slice.call(t.tBodies[0].rows);
      function draw() {
        var v = q.value.trim().toLowerCase(),
          n = 0;
        rows.forEach(function (r) {
          var ok = r.innerText.toLowerCase().indexOf(v) > -1 && (st === "All" || r.cells[2].innerText.trim() === st);
          r.hidden = !ok;
          n += ok;
        });
        var e = t.querySelector(".cf-table__empty");
        if (!n && !e) {
          e = t.tBodies[0].insertRow();
          e.className = "cf-table__empty";
          e.innerHTML = '<td colspan="5" style="color:var(--ink-muted)">No customers found</td>';
        } else if (n && e) e.remove();
      }
      q.addEventListener("input", draw);
      f.addEventListener("click", function (e) {
        e.stopPropagation();
        ContentFirst.menu(f, ["All", "Active", "Trial", "Invited"], function (x) {
          st = x;
          f.setAttribute("aria-pressed", x !== "All");
          draw();
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
