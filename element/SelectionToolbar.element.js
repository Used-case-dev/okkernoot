/* SelectionToolbar from Okkernoot, https://okkernoot.dev/lib/#/c/SelectionToolbar. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SelectionToolbar.css");

const HTML = `
  <div
    style="
    position: relative;
    height: 400px;
    padding: 22px 28px;
    width: 100%;
    max-width: 704px;
    margin: 0 auto;
    box-sizing: border-box;
  "
  >
    <div class="cf-h1" style="margin-bottom: 10px">Invoices</div>
    <div class="cf-checkrows" id="st" style="max-width: 640px">
      <label><span class="cf-check"><input data-part="option" type="checkbox" checked></span><span>2026-118 <small>Light Room</small></span><small>$640</small></label>
      <label><span class="cf-check"><input data-part="option" type="checkbox"></span><span>2026-117 <small>Garden Works Hoorn</small></span><small>$1,210</small></label>
      <label><span class="cf-check"><input data-part="option" type="checkbox" checked></span><span>2026-116 <small>Smith Bakery</small></span><small>$320</small></label>
      <label><span class="cf-check"><input data-part="option" type="checkbox"></span><span>2026-115 <small>Clay Atelier</small></span><small>$95</small></label>
      <label><span class="cf-check"><input data-part="option" type="checkbox"></span><span>2026-114 <small>Jansen Bikes</small></span><small>$410</small></label>
    </div>
    <div class="cf-seltool" id="stb" role="toolbar" aria-label="Selection">
      <b></b>
      <button data-part="export" class="cf-btn" type="button">
        <svg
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
          <path d="M12 4v11M8 11l4 4 4-4M5 19h14"></path>
        </svg>
        <span class="cf-seltool__l" data-a="e">Export</span>
      </button>
      <button data-part="label" class="cf-btn" type="button">
        <svg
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
          <path d="M4 4h9l7 7-9 9-7-7z"></path>
          <circle cx="8.5" cy="8.5" r="1.3"></circle>
        </svg>
        <span class="cf-seltool__l" data-a="l">Label</span>
      </button>
      <button data-part="delete" class="cf-btn" type="button" style="color: var(--danger)">
        <svg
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
          <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"></path>
        </svg>
        <span class="cf-seltool__l" data-a="d">Delete</span>
      </button>
      <i></i>
      <button
        data-part="clear-selection"
        class="cf-ib"
        type="button"
        data-tip="Clear selection"
        data-tip-align="end"
        aria-label="Clear selection"
        data-x
      >
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6 6 18"></path>
        </svg>
      </button>
    </div>
  </div>
`;

customElements.define("okk-selection-toolbar", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "SelectionToolbar";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var L = query("#st"),
        T = query("#stb"),
        n = T.querySelector("b");
      function draw() {
        var on = L.querySelectorAll("input:checked").length;
        L.querySelectorAll("label").forEach(function (l) {
          l.classList.toggle("is-sel", l.querySelector("input").checked);
        });
        n.textContent = on + " selected";
        T.classList.toggle("is-on", on > 0);
      }
      L.addEventListener("change", draw);
      function clear() {
        L.querySelectorAll("input").forEach(function (x) {
          x.checked = false;
        });
        draw();
      }
      T.addEventListener("click", function (e) {
        var b = e.target.closest(".cf-btn");
        if (!b) return;
        var a = b.querySelector("[data-a]").dataset.a,
          on = [].filter.call(L.querySelectorAll("label"), function (l) {
            return l.querySelector("input").checked;
          }),
          w = on.length === 1 ? "1 invoice" : on.length + " invoices";
        if (a === "e") {
          ContentFirst.toast(w + " downloaded");
          clear();
        }
        if (a === "l") {
          e.stopPropagation();
          ContentFirst.menu(b, ["Paid", "Waiting for client", "Check again"], function (x) {
            on.forEach(function (l) {
              var s = l.querySelectorAll("span")[1].querySelector("small");
              s.textContent = s.textContent.split(" · ")[0] + " · " + x;
            });
            clear();
          });
        }
        if (a === "d") {
          on.forEach(function (l) {
            l.hidden = true;
            l.style.display = "none";
          });
          clear();
          ContentFirst.toast(w + " deleted", "Undo", function () {
            on.forEach(function (l) {
              l.hidden = false;
              l.style.display = "";
            });
          });
        }
      });
      T.querySelector("[data-x]").onclick = clear;
      onPage(document, "keydown", function (e) {
        if (e.key === "Escape") clear();
      });
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
