/* DatePicker from Okkernoot, https://okkernoot.dev/lib/#/c/DatePicker. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "DatePicker.css");

const HTML = `
  <div style="padding: 24px; width: 100%; max-width: 314px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-menu" id="dp" style="width: auto; display: inline-block; padding: 14px">
      <div style="display: flex; align-items: center; margin-bottom: 8px">
        <span
          id="dpM"
          style="
          font: 500 14px/20px var(--font-sans);
          color: var(--ink-strong);
          margin-right: auto;
          padding-left: 6px;
        "
        ></span>
        <button
          data-part="previous-month"
          class="cf-ib"
          data-tip="Previous month"
          aria-label="Previous month"
          data-d="-1"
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
        <button data-part="next-month" class="cf-ib" data-tip="Next month" aria-label="Next month" data-d="1">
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
      <div class="cf-datecal" id="dpG"></div>
      <div class="cf-datecal__sum" id="dpS"></div>
    </div>
  </div>
`;

customElements.define("okk-date-picker", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "DatePicker";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll }) => {
      var M = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
      var today = new Date(2026, 11, 1),
        view = new Date(2026, 11, 1),
        a = new Date(2026, 11, 8),
        b = new Date(2026, 11, 14);
      var G = query("#dpG"),
        T = query("#dpM"),
        S = query("#dpS");
      function same(x, y) {
        return (
          x && y && x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth() && x.getDate() === y.getDate()
        );
      }
      function fmt(d) {
        return d.getDate() + " " + M[d.getMonth()].slice(0, 3);
      }
      function draw() {
        T.textContent =
          M[view.getMonth()].charAt(0).toUpperCase() + M[view.getMonth()].slice(1) + " " + view.getFullYear();
        var h = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
          .map(function (x) {
            return '<span class="wd">' + x + "</span>";
          })
          .join("");
        var first = new Date(view.getFullYear(), view.getMonth(), 1),
          off = (first.getDay() + 6) % 7,
          start = new Date(first);
        start.setDate(1 - off);
        for (var i = 0; i < 42; i++) {
          var d = new Date(start);
          d.setDate(start.getDate() + i);
          var c = [];
          if (d.getMonth() !== view.getMonth()) c.push("out");
          if (same(d, today)) c.push("today");
          if (a && b) {
            if (same(d, a)) c.push("start");
            if (same(d, b)) c.push("end");
            if (d > a && d < b) c.push("in");
          } else if (a && same(d, a)) c.push("start", "end");
          h +=
            '<span class="' + c.join(" ") + '"><button data-part=day data-t="' + d.getTime() + '">' + d.getDate() + "</button></span>";
        }
        G.innerHTML = h;
        S.innerHTML =
          a && b
            ? "<b>" + fmt(a) + " to " + fmt(b) + "</b>, " + (Math.round((b - a) / 864e5) + 1) + " days"
            : a
              ? "Pick an end date"
              : "Pick a start date";
      }
      G.addEventListener("click", function (e) {
        var t = e.target.closest("button");
        if (!t) return;
        var d = new Date(+t.dataset.t);
        if (!a || b) {
          a = d;
          b = null;
        } else if (d < a) {
          b = a;
          a = d;
        } else {
          b = d;
        }
        if (d.getMonth() !== view.getMonth()) view = new Date(d.getFullYear(), d.getMonth(), 1);
        draw();
      });
      queryAll("#dp [data-d]").forEach(function (x) {
        x.addEventListener("click", function () {
          view = new Date(view.getFullYear(), view.getMonth() + +x.dataset.d, 1);
          draw();
        });
      });
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
