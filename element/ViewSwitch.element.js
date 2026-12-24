/* ViewSwitch from Okkernoot, https://okkernoot.dev/lib/#/c/ViewSwitch. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ViewSwitch.css");

const HTML = `
  <div class="cf-vsw" id="vs">
    <header>
      <h2>Posters</h2>
      <div class="cf-segs" role="radiogroup" aria-label="View">
        <button
          data-part="cards"
          type="button"
          role="radio"
          data-v="cards"
          aria-checked="true"
          aria-label="Cards"
        ><svg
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
            <rect x="4.5" y="4.5" width="6" height="6" rx="1.5"></rect>
            <rect x="13.5" y="4.5" width="6" height="6" rx="1.5"></rect>
            <rect x="4.5" y="13.5" width="6" height="6" rx="1.5"></rect>
            <rect x="13.5" y="13.5" width="6" height="6" rx="1.5"></rect>
          </svg>Cards</button>
        <button
          data-part="list"
          type="button"
          role="radio"
          data-v="list"
          aria-checked="false"
          aria-label="List"
        ><svg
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
            <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"></path>
          </svg>List</button>
        <button
          data-part="pile"
          type="button"
          role="radio"
          data-v="stack"
          aria-checked="false"
          aria-label="Pile"
        ><svg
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
            <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
          </svg>Pile</button>
      </div>
    </header>
    <div class="cf-vsw__g" data-v="cards"></div>
  </div>
`;

customElements.define("okk-view-switch", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ViewSwitch";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#vs"),
        g = w.querySelector(".cf-vsw__g"),
        D = [
          ["covers/cactus", "Cactus in bloom", "Riso, 40 by 60", "€85"],
          ["covers/circles", "Three arches", "Silkscreen, 50 by 70", "€60"],
          ["covers/dunes", "Sand in your shoes", "Riso, 40 by 60", "€70"],
          ["covers/red-chair", "The red chair", "Photo, 60 by 80", "€120"],
          ["covers/moon", "Low tide", "Photo, 60 by 80", "€110"],
          ["covers/dancer", "Last dance", "Photo, 50 by 70", "€95"],
        ].map(function (d, i) {
          return d.concat(i);
        }),
        v = "cards",
        busy = 0;
      function draw() {
        g.dataset.v = v;
        g.innerHTML = D.map(function (d, i) {
          return (
            '<button data-part=item type="button" data-n="' +
            d[4] +
            '" class="' +
            (i ? "" : "top") +
            '" style="--k:' +
            Math.min(i, 4) +
            ";--s:" +
            (i % 2 ? 1 : -1) +
            '"><img src="https://okkernoot.dev/lib/media/' +
            d[0] +
            '.jpg" alt="" style="view-transition-name:vsw-' +
            d[4] +
            '"><span><b>' +
            d[1] +
            "</b><small>" +
            d[2] +
            "</small><em>" +
            d[3] +
            "</em></span></button>"
          );
        }).join("");
      }
      w.querySelector(".cf-segs").onclick = function (e) {
        var b = e.target.closest("[data-v]");
        if (!b || b.dataset.v === v) return;
        v = b.dataset.v;
        [].forEach.call(b.parentNode.children, function (x) {
          x.setAttribute("aria-checked", x === b);
        });
        ContentFirst.smooth(draw);
      };
      g.onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (v !== "stack") {
          ContentFirst.toast(
            D.filter(function (d) {
              return d[4] === +b.dataset.n;
            })[0][1] + " is in your basket",
          );
          return;
        }
        if (busy) return;
        busy = 1;
        var t = g.firstElementChild;
        t.style.setProperty("--gx", (busy = Math.random() < 0.5 ? -1 : 1) * 320 + "px");
        t.style.setProperty("--gr", busy * 14 + "deg");
        t.classList.add("go");
        [].slice.call(g.children, 1).forEach(function (x, i) {
          x.style.setProperty("--k", Math.min(i, 4));
          x.classList.toggle("top", i === 0);
        });
        setTimeout(function () {
          D.push(D.shift());
          draw();
          busy = 0;
        }, 380);
      };
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
