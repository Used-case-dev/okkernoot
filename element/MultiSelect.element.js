/* MultiSelect from Okkernoot, https://okkernoot.dev/lib/#/c/MultiSelect. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MultiSelect.css");

const HTML = `
  <div
    style="padding: 28px; width: 100%; max-width: 380px; margin: 0 auto; box-sizing: border-box; min-height: 384px"
  >
    <div class="cf-field">
      <label for="msi">Labels</label>
      <div class="cf-dd" id="ms" style="max-width: none">
        <div class="cf-ms">
          <input data-part="labels" id="msi" placeholder="Search or make a label" autocomplete="off">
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
        </div>
        <div class="cf-pop" role="listbox" aria-multiselectable="true"><div class="cf-pop__scroll"></div></div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-multi-select", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "MultiSelect";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var all = ["Design", "Backend", "Research", "Marketing", "Bug", "Client request", "Website", "Invoices"],
        on = ["Design", "Research"];
      var w = query("#ms"),
        box = w.querySelector(".cf-ms"),
        inp = query("#msi"),
        pop = w.querySelector(".cf-pop"),
        list = pop.querySelector(".cf-pop__scroll"),
        ai = 0,
        hits = [];
      var X =
          '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>',
        CK =
          '<span class="box"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span>';
      function chips() {
        box.querySelectorAll(".cf-chipx").forEach(function (c) {
          c.remove();
        });
        on.forEach(function (v) {
          var c = document.createElement("span");
          c.className = "cf-chipx";
          c.innerHTML = v + '<button data-part=take-away type="button" aria-label="' + v + ' remove">' + X + "</button>";
          c.querySelector("button").onclick = function (e) {
            e.stopPropagation();
            toggle(v);
          };
          box.insertBefore(c, inp);
        });
      }
      function render() {
        var q = inp.value.trim().toLowerCase();
        hits = all.filter(function (v) {
          return v.toLowerCase().indexOf(q) > -1;
        });
        ai = Math.min(ai, Math.max(0, hits.length - 1));
        list.innerHTML = hits.length
          ? hits
              .map(function (v, i) {
                return (
                  '<button data-part=option class="cf-listbox__o' +
                  (i === ai ? " is-active" : "") +
                  '" role="option" aria-selected="' +
                  (on.indexOf(v) > -1) +
                  '" data-v="' +
                  v +
                  '">' +
                  CK +
                  v +
                  "</button>"
                );
              })
              .join("")
          : '<div class="cf-listbox__none">Enter makes the label "' + inp.value.replace(/</g, "&lt;") + '"</div>';
      }
      function toggle(v) {
        var i = on.indexOf(v);
        if (i > -1) on.splice(i, 1);
        else {
          if (all.indexOf(v) < 0) all.push(v);
          on.push(v);
        }
        chips();
        render();
      }
      function open(o) {
        pop.hidden = !o;
      }
      box.addEventListener("click", function () {
        inp.focus();
        open(true);
      });
      inp.addEventListener("input", function () {
        ai = 0;
        render();
        open(true);
      });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !inp.value && on.length) {
          toggle(on[on.length - 1]);
        } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          ai = Math.max(0, Math.min(hits.length - 1, ai + (e.key === "ArrowDown" ? 1 : -1)));
          render();
        } else if (e.key === "Enter") {
          e.preventDefault();
          var v = hits[ai] || inp.value.trim();
          if (v) {
            toggle(v);
            inp.value = "";
            render();
          }
        } else if (e.key === "Escape") open(false);
      });
      list.addEventListener("mousedown", function (e) {
        var o = e.target.closest("[role=option]");
        if (o) {
          e.preventDefault();
          toggle(o.dataset.v);
        }
      });
      onPage(document, "click", function (e) {
        if (!w.contains(e.target)) open(false);
      });
      chips();
      render();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
