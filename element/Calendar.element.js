/* Calendar from Okkernoot, https://okkernoot.dev/lib/#/c/Calendar. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Calendar.css");

const HTML = `
  <div class="cf-mcd" id="cl">
    <div>
      <header>
        <h2></h2>
        <button
          data-part="month-before"
          class="cf-b cf-b--i"
          type="button"
          aria-label="Month before"
          data-m="-1"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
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
        <button data-part="today" class="cf-b cf-b--text cf-b--s" type="button" data-t>Today</button>
        <button data-part="next-month" class="cf-b cf-b--i" type="button" aria-label="Next month" data-m="1">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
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
      </header>
      <div class="cf-mcd__g"></div>
    </div>
    <div class="cf-mcd__l" aria-live="polite">
      <h3></h3>
      <div></div>
    </div>
  </div>
`;

customElements.define("okk-calendar", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Calendar";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#cl"),
        g = w.querySelector(".cf-mcd__g"),
        l = w.querySelector(".cf-mcd__l > div"),
        M = "January February March April May June July August September October November December".split(" "),
        D = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        now = new Date(2026, 11, 10),
        at = new Date(now),
        mo = new Date(2026, 11, 1),
        IC = {
          c: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/></svg>',
          p: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
        },
        F = {
          e: "photos/head-emma",
          d: "photos/head-david",
          s: "photos/head-sanne",
          l: "photos/head-lina",
          j: "photos/head-joris",
          a: "photos/head-arjun",
          k: "people/faces/12",
        };
      var E = {
        "11-1": [["9:30", "Standup", "g", "eds"]],
        "11-3": [["14:00", "Demo for Harbor Bikes", "o", "jd", "Their workshop", "", "photos/bike-shop"]],
        "11-7": [
          ["10:00", "Look at the new menu", "b", "sl"],
          ["16:00", "New site goes live", "o", "ds", "", "zoom"],
        ],
        "11-10": [
          ["11:00", "Lunch with Joris", "p", "j", "Café Fifth", "", "photos/cafe-latte"],
          ["15:30", "Call with Emma", "g", "e", "", "zoom"],
          ["17:00", "Run along the river", "v", "", "From the bridge"],
        ],
        "11-12": [["19:00", "Dinner at Lina’s", "p", "lej", "Canal Street 8", "", "photos/table"]],
        "11-15": [["9:00", "Dentist", "v", "", "Reed Lane 12"]],
        "11-16": [["13:00", "Photos in the shop", "b", "sl", "Bakery Smith", "", "photos/bread"]],
        "11-18": [["12:00", "Offer has to be out", "o", "k"]],
        "11-22": [
          ["9:00", "Write", "v", "", "Quiet room"],
          ["14:00", "Mrs. Kaya chooses colors", "o", "ks", "Canal house", "", "photos/canal-house"],
        ],
        "11-24": [["17:00", "Everyone home", "p", "ljd"]],
        "11-29": [["10:00", "Winter walk", "p", "ae", "", "", "photos/venice-winter"]],
        "10-26": [["10:00", "Plan the winter", "g", "eds"]],
        "0-4": [["9:00", "Back to work", "g", "edsl"]],
        "0-14": [["11:00", "Open day", "o", "eds", "The whole studio", "", "photos/ceramics"]],
      };
      function ev(d) {
        return E[d.getMonth() + "-" + d.getDate()] || [];
      }
      function same(a, b) {
        return a.toDateString() === b.toDateString();
      }
      function list() {
        var L = ev(at);
        w.querySelector("h3").textContent = D[at.getDay()] + ", " + M[at.getMonth()] + " " + at.getDate();
        l.innerHTML =
          L.map(function (e, i) {
            return (
              '<div data-part=event class="cf-ecd cf-t' +
              e[2] +
              '" style="--i:' +
              i +
              '">' +
              (e[6] ? '<img class="cf-mcd__v" src="https://okkernoot.dev/lib/media/' + e[6] + '.jpg" alt="">' : "") +
              "<b>" +
              e[1] +
              "</b><span>" +
              IC.c +
              "<em>" +
              e[0] +
              "</em></span>" +
              (e[4] ? "<span>" + IC.p + "<em>" + e[4] + "</em></span>" : "") +
              (e[3] || e[5]
                ? '<footer><span class="cf-ecd__w">' +
                  e[3]
                    .split("")
                    .map(function (k) {
                      return F[k] ? '<img src="https://okkernoot.dev/lib/media/' + F[k] + '.jpg" alt="">' : "";
                    })
                    .join("") +
                  "</span>" +
                  (e[5] ? '<img class="cf-ecd__l" src="https://okkernoot.dev/lib/media/brands-color/' + e[5] + '.svg" alt="Zoom call">' : "") +
                  "</footer>"
                : "") +
              "</div>"
            );
          }).join("") || "<p>Nothing planned. A free day.</p>";
      }
      function draw() {
        w.querySelector("h2").textContent = M[mo.getMonth()] + " " + mo.getFullYear();
        var h = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
            .map(function (x) {
              return "<span>" + x + "</span>";
            })
            .join(""),
          o = (mo.getDay() + 6) % 7,
          n = Math.ceil((o + new Date(mo.getFullYear(), mo.getMonth() + 1, 0).getDate()) / 7) * 7;
        for (var i = 0; i < n; i++) {
          var d = new Date(mo.getFullYear(), mo.getMonth(), 1 - o + i),
            L = ev(d);
          h +=
            '<button data-part=day type="button" data-d="' +
            d.getTime() +
            '" class="' +
            (d.getMonth() !== mo.getMonth() ? "is-out " : "") +
            (same(d, now) ? "is-now " : "") +
            (same(d, at) ? "is-at" : "") +
            '" aria-label="' +
            M[d.getMonth()] +
            " " +
            d.getDate() +
            ", " +
            L.length +
            ' planned"><strong>' +
            d.getDate() +
            '</strong><span class="dots">' +
            L.map(function (e) {
              return '<i class="cf-t' + e[2] + '"></i>';
            }).join("") +
            "</span>" +
            L.slice(0, L.length > 2 ? 1 : 2)
              .map(function (e) {
                return '<div data-part=event class="cf-ecd is-row cf-t' + e[2] + '"><b>' + e[1] + "</b></div>";
              })
              .join("") +
            (L.length > 2 ? "<small>" + (L.length - 1) + " more</small>" : "") +
            "</button>";
        }
        g.innerHTML = h;
        list();
      }
      g.onclick = function (e) {
        var b = e.target.closest("[data-d]");
        if (!b) return;
        at = new Date(+b.dataset.d);
        if (at.getMonth() !== mo.getMonth()) mo = new Date(at.getFullYear(), at.getMonth(), 1);
        draw();
      };
      g.addEventListener("keydown", function (e) {
        var k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!k) return;
        e.preventDefault();
        at = new Date(at.getFullYear(), at.getMonth(), at.getDate() + k);
        if (at.getMonth() !== mo.getMonth()) mo = new Date(at.getFullYear(), at.getMonth(), 1);
        draw();
        var b = g.querySelector(".is-at");
        if (b) b.focus();
      });
      w.querySelector("header").onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.m) {
          mo = new Date(mo.getFullYear(), mo.getMonth() + +b.dataset.m, 1);
          draw();
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
            g.animate(
              [
                { opacity: 0, translate: b.dataset.m * 24 + "px 0" },
                { opacity: 1, translate: "0 0" },
              ],
              { duration: 340, easing: "cubic-bezier(.22,1,.36,1)" },
            );
        } else {
          at = new Date(now);
          mo = new Date(2026, 11, 1);
          draw();
        }
      };
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
