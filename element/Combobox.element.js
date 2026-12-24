/* Combobox from Okkernoot, https://okkernoot.dev/lib/#/c/Combobox. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Combobox.css");

const HTML = `
  <div
    style="padding: 28px; width: 100%; max-width: 340px; margin: 0 auto; box-sizing: border-box; min-height: 294px"
  >
    <div class="cf-field">
      <label for="cbi">Location</label>
      <div class="cf-dd cf-combo" id="combo">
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
          <circle cx="11" cy="11" r="6.5"></circle>
          <path d="m20 20-4-4"></path>
        </svg>
        <input
          data-part="search-city"
          class="cf-input"
          id="cbi"
          role="combobox"
          aria-expanded="true"
          aria-controls="cbl"
          aria-autocomplete="list"
          autocomplete="off"
          placeholder="Search a city"
          value="dam"
        >
        <div class="cf-pop" role="listbox" id="cbl"><div class="cf-pop__scroll"></div></div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-combobox", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Combobox";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var P = [
        "Amsterdam",
        "Rotterdam",
        "Utrecht",
        "The Hague",
        "Eindhoven",
        "Groningen",
        "Haarlem",
        "Arnhem",
        "Nijmegen",
        "Leiden",
        "Maastricht",
        "Zwolle",
        "Breda",
        "Delft",
        "Edam",
        "Zaandam",
        "Schiedam",
        "Tilburg",
        "Amersfoort",
        "Apeldoorn",
      ];
      var wrap = query("#combo"),
        inp = query("#cbi"),
        pop = wrap.querySelector(".cf-pop"),
        list = pop.querySelector(".cf-pop__scroll"),
        hits = [],
        ai = 0;
      var CK =
        '<svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
      function esc(s) {
        return s.replace(/[&<>]/g, function (c) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
        });
      }
      function render() {
        var q = inp.value.trim().toLowerCase();
        hits = P.filter(function (p) {
          return p.toLowerCase().indexOf(q) > -1;
        }).slice(0, 7);
        ai = 0;
        if (!hits.length) {
          list.innerHTML = '<div class="cf-listbox__none">No city with "' + esc(inp.value) + '". Enter adds it.</div>';
          return;
        }
        list.innerHTML = hits
          .map(function (p, i) {
            var k = p.toLowerCase().indexOf(q);
            var t = q
              ? esc(p.slice(0, k)) + "<mark>" + esc(p.slice(k, k + q.length)) + "</mark>" + esc(p.slice(k + q.length))
              : esc(p);
            return (
              '<button data-part=option class="cf-listbox__o' +
              (i === ai ? " is-active" : "") +
              '" role="option" aria-selected="false" data-v="' +
              p +
              '">' +
              CK +
              "<span>" +
              t +
              "</span></button>"
            );
          })
          .join("");
      }
      function open(o) {
        pop.hidden = !o;
        inp.setAttribute("aria-expanded", o);
      }
      function pick(v) {
        if (P.indexOf(v) < 0) P.push(v);
        inp.value = v;
        open(false);
      }
      inp.addEventListener("input", function () {
        render();
        open(true);
      });
      inp.addEventListener("focus", function () {
        render();
        open(true);
      });
      inp.addEventListener("keydown", function (e) {
        var os = list.querySelectorAll("[role=option]");
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          if (pop.hidden) {
            open(true);
            return;
          }
          ai = Math.max(0, Math.min(os.length - 1, ai + (e.key === "ArrowDown" ? 1 : -1)));
          os.forEach(function (o, i) {
            o.classList.toggle("is-active", i === ai);
          });
          if (os[ai]) os[ai].scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (hits[ai]) pick(hits[ai]);
          else if (inp.value.trim()) pick(inp.value.trim());
        } else if (e.key === "Escape") open(false);
      });
      list.addEventListener("mousedown", function (e) {
        var o = e.target.closest("[role=option]");
        if (o) {
          e.preventDefault();
          pick(o.dataset.v);
        }
      });
      onPage(document, "click", function (e) {
        if (!wrap.contains(e.target)) open(false);
      });
      render();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
