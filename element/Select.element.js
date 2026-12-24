/* Select from Okkernoot, https://okkernoot.dev/lib/#/c/Select. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Select.css");

const HTML = `
  <div
    style="
    padding: 28px;
    display: flex;
    gap: 40px;
    align-items: flex-start;
    flex-wrap: wrap;
    width: 100%;
    max-width: 616px;
    margin: 0 auto;
    box-sizing: border-box;
    min-height: 262px;
  "
  >
    <div class="cf-field" style="width: 260px">
      <label id="sl1">Time zone</label>
      <div class="cf-dd" data-select>
        <button
          data-part="city"
          class="cf-select"
          type="button"
          aria-haspopup="listbox"
          aria-expanded="false"
          aria-labelledby="sl1"
        >
          <span>Amsterdam</span>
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
            <path d="m6 9 6 6 6-6"></path>
          </svg>
        </button>
        <div class="cf-pop" role="listbox" hidden>
          <div class="cf-pop__scroll">
            <div class="cf-listbox__g">Europe</div>
            <button
              data-part="option"
              class="cf-listbox__o"
              role="option"
              aria-selected="false"
              data-v="Londen"
            ><svg
                class="ck"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10"></path>
              </svg>London <small>GMT</small></button>
            <button
              data-part="option"
              class="cf-listbox__o"
              role="option"
              aria-selected="true"
              data-v="Amsterdam"
            ><svg
                class="ck"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10"></path>
              </svg>Amsterdam <small>CET</small></button>
            <button
              data-part="option"
              class="cf-listbox__o"
              role="option"
              aria-selected="false"
              data-v="Berlijn"
            ><svg
                class="ck"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10"></path>
              </svg>Berlin <small>CET</small></button>
            <button
              data-part="option"
              class="cf-listbox__o"
              role="option"
              aria-selected="false"
              data-v="Helsinki"
            ><svg
                class="ck"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10"></path>
              </svg>Helsinki <small>EET</small></button>
            <div class="cf-listbox__g">America</div>
            <button
              data-part="option"
              class="cf-listbox__o"
              role="option"
              aria-selected="false"
              data-v="New York"
            ><svg
                class="ck"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10"></path>
              </svg>New York <small>EST</small></button>
            <button
              data-part="option"
              class="cf-listbox__o"
              role="option"
              aria-selected="false"
              data-v="San Francisco"
            ><svg
                class="ck"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10"></path>
              </svg>San Francisco <small>PST</small></button>
          </div>
        </div>
      </div>
    </div>
    <div class="cf-field" style="width: 260px">
      <label id="sl2">Role</label>
      <div class="cf-dd" data-select>
        <button
          data-part="role"
          class="cf-select"
          type="button"
          aria-haspopup="listbox"
          aria-expanded="true"
          aria-labelledby="sl2"
        >
          <span>Editor</span>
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
            <path d="m6 9 6 6 6-6"></path>
          </svg>
        </button>
        <div class="cf-pop" role="listbox">
          <button
            data-part="option"
            class="cf-listbox__o"
            role="option"
            aria-selected="false"
            data-v="Eigenaar"
          ><svg
              class="ck"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12 4 4 10-10"></path>
            </svg>Owner <small>payments too</small></button>
          <button
            data-part="option"
            class="cf-listbox__o"
            role="option"
            aria-selected="false"
            data-v="Beheerder"
          ><svg
              class="ck"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12 4 4 10-10"></path>
            </svg>Admin <small>members and settings</small></button>
          <button
            data-part="option"
            class="cf-listbox__o"
            role="option"
            aria-selected="true"
            data-v="Bewerker"
          ><svg
              class="ck"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12 4 4 10-10"></path>
            </svg>Editor <small>make and change</small></button>
          <button data-part="option" class="cf-listbox__o" role="option" aria-selected="false" data-v="Lezer"><svg
              class="ck"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12 4 4 10-10"></path>
            </svg>Viewer <small>only look</small></button>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-select", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Select";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll, onPage }) => {
      queryAll("[data-select]").forEach(function (dd) {
        var b = dd.querySelector(".cf-select"),
          p = dd.querySelector(".cf-pop"),
          v = b.querySelector("span"),
          opts = [].slice.call(p.querySelectorAll("[role=option]")),
          ai = -1;
        function mark() {
          opts.forEach(function (x, i) {
            x.classList.toggle("is-active", i === ai);
          });
          if (opts[ai]) opts[ai].scrollIntoView({ block: "nearest" });
        }
        function open(o) {
          p.hidden = !o;
          b.setAttribute("aria-expanded", o);
          if (o) {
            ai = opts.findIndex(function (x) {
              return x.getAttribute("aria-selected") === "true";
            });
            mark();
          }
        }
        function pick(o) {
          opts.forEach(function (x) {
            x.setAttribute("aria-selected", x === o);
          });
          v.textContent = o.dataset.v;
          open(false);
          b.focus();
        }
        b.addEventListener("click", function () {
          open(p.hidden);
        });
        p.addEventListener("click", function (e) {
          var o = e.target.closest("[role=option]");
          if (o) pick(o);
        });
        dd.addEventListener("keydown", function (e) {
          if (p.hidden) {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              open(true);
            }
            return;
          }
          if (e.key === "ArrowDown") {
            e.preventDefault();
            ai = Math.min(opts.length - 1, ai + 1);
            mark();
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            ai = Math.max(0, ai - 1);
            mark();
          } else if (e.key === "Enter" && opts[ai]) {
            e.preventDefault();
            pick(opts[ai]);
          } else if (e.key === "Escape") {
            open(false);
            b.focus();
          }
        });
        onPage(document, "click", function (e) {
          if (!dd.contains(e.target)) open(false);
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
