/* LineChart from Okkernoot, https://okkernoot.dev/lib/#/c/LineChart. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "LineChart.css");

const HTML = `
  <div style="padding: 28px; width: 100%; max-width: 660px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 14px 24px; margin-bottom: 34px">
      <div style="margin-right: auto">
        <div class="cf-meta">Sign-ups</div>
        <div class="cf-line__v" aria-live="polite"><span class="cf-stat__value" id="lnv"></span><small id="lnw"></small></div>
      </div>
      <div class="cf-tabs" role="group" aria-label="Period">
        <button data-part="option" type="button" aria-pressed="false">Week</button>
        <button data-part="option" type="button" aria-pressed="true">Month</button>
        <button data-part="option" type="button" aria-pressed="false">Year</button>
      </div>
    </div>
    <div
      class="cf-line"
      id="lnb"
      tabindex="0"
      role="group"
      aria-label="Sign-ups over time. Use the arrow keys to go from day to day"
    >
      <svg id="ln" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true"></svg>
      <div class="cf-line__x"></div>
    </div>
  </div>
`;

customElements.define("okk-line-chart", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "LineChart";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      /* Put your own numbers here: the period itself, and the one before it for the dotted line. The totals are counted from them. */
      var DATA = {
        Week: { step: "day", before: "last week", now: [38, 44, 41, 52, 47, 36, 54], was: [35, 39, 42, 40, 44, 31, 38] },
        Month: {
          step: "day",
          before: "the month before",
          now: [28, 31, 26, 34, 38, 29, 24, 36, 41, 39, 44, 47, 33, 30, 42, 45, 49, 46, 52, 37, 34, 48, 53, 51, 57, 60, 43, 40, 55, 63],
          was: [24, 27, 25, 29, 31, 23, 20, 28, 33, 30, 34, 36, 27, 24, 33, 35, 38, 34, 39, 29, 26, 35, 40, 37, 41, 44, 32, 30, 39, 45],
        },
        Year: {
          step: "month",
          before: "the year before",
          now: [420, 468, 512, 590, 640, 712, 770, 812, 905, 1012, 1108, 1204],
          was: [310, 335, 322, 378, 401, 440, 428, 495, 520, 561, 604, 648],
        },
      };
      var LAST = new Date(2026, 11, 22); // the day of the last number
      var svg = query("#ln"),
        box = query("#lnb"),
        line = box.querySelector(".cf-line__x"),
        value = query("#lnv"),
        note = query("#lnw"),
        W = 600,
        H = 200,
        cur,
        top,
        at = -1;
      var num = function (n) {
        return n.toLocaleString("en-US");
      };
      var sum = function (a) {
        return a.reduce(function (s, v) {
          return s + v;
        }, 0);
      };
      function when(i, long) {
        var d = new Date(LAST),
          back = cur.now.length - 1 - i;
        if (cur.step === "month") {
          d.setDate(1);
          d.setMonth(d.getMonth() - back);
          return d.toLocaleDateString("en-US", long ? { month: "long", year: "numeric" } : { month: "short" });
        }
        d.setDate(d.getDate() - back);
        return d.toLocaleDateString("en-US", long ? { weekday: "long", month: "long", day: "numeric" } : { month: "short", day: "numeric" });
      }
      /* A round number above the highest one, that can be cut in two. */
      function ceiling(v) {
        var p = Math.pow(10, Math.floor(Math.log10(v)));
        return [1, 1.2, 1.4, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10].map(function (k) { return k * p; }).find(function (k) { return k >= v; });
      }
      function path(a) {
        return a
          .map(function (v, i) {
            return (i ? "L" : "M") + ((i / (a.length - 1)) * W).toFixed(1) + " " + (H - (v / top) * H).toFixed(1);
          })
          .join(" ");
      }
      function total() {
        at = -1;
        box.classList.remove("is-on");
        var a = sum(cur.now),
          up = Math.round((a / sum(cur.was) - 1) * 100);
        value.textContent = num(a);
        note.textContent = (up < 0 ? "" : "+") + up + "% on " + cur.before;
      }
      /* One moment: the big number becomes that day, so there is no box over the line. */
      function point(i) {
        i = Math.max(0, Math.min(cur.now.length - 1, i));
        box.classList.add("is-on");
        line.style.left = (i / (cur.now.length - 1)) * 100 + "%";
        line.style.setProperty("--y", (1 - cur.now[i] / top) * 100 + "%");
        if (i === at) return;
        at = i;
        value.textContent = num(cur.now[i]);
        note.textContent = when(i, true) + ", " + num(cur.was[i]) + " " + cur.before;
      }
      function draw(k) {
        cur = DATA[k];
        top = ceiling(Math.max.apply(null, cur.now.concat(cur.was)));
        var p = path(cur.now),
          n = cur.now.length,
          marks = [0, Math.round((n - 1) / 3), Math.round(((n - 1) * 2) / 3), n - 1];
        svg.innerHTML =
          '<path class="rule" vector-effect="non-scaling-stroke" d="M0 0H600M0 100H600M0 200H600"/><path d="' +
          p +
          'L600 200L0 200Z" fill="var(--ink-strong)" opacity=".05"/><path class="was" vector-effect="non-scaling-stroke" d="' +
          path(cur.was) +
          '"/><path class="path" vector-effect="non-scaling-stroke" d="' +
          p +
          '"/>';
        box.querySelectorAll(".cf-line__y, .cf-line__d").forEach(function (e) {
          e.remove();
        });
        [1, 0.5].forEach(function (f) {
          var y = document.createElement("span");
          y.className = "cf-line__y";
          y.style.top = (1 - f) * 100 + "%";
          y.textContent = num(top * f);
          box.append(y);
        });
        marks.forEach(function (i, j) {
          var d = document.createElement("span");
          d.className = "cf-line__d" + (j ? (j === marks.length - 1 ? " is-last" : "") : " is-first");
          d.style.left = (i / (n - 1)) * 100 + "%";
          d.textContent = when(i);
          box.append(d);
        });
        total();
      }
      var near = function (e) {
        var r = box.getBoundingClientRect();
        point(Math.round(((e.clientX - r.left) / r.width) * (cur.now.length - 1)));
      };
      box.addEventListener("pointermove", near);
      box.addEventListener("pointerdown", near);
      box.addEventListener("pointerleave", total);
      box.addEventListener("pointercancel", total);
      box.addEventListener("blur", total);
      box.addEventListener("keydown", function (e) {
        var last = cur.now.length - 1,
          to = { ArrowLeft: at < 0 ? last : at - 1, ArrowRight: at < 0 ? 0 : at + 1, Home: 0, End: last }[e.key];
        if (e.key === "Escape") return total();
        if (to === undefined) return;
        e.preventDefault();
        point(to);
      });
      box.parentNode.querySelector(".cf-tabs").addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        this.querySelectorAll("button").forEach(function (z) {
          z.setAttribute("aria-pressed", z === b);
        });
        ContentFirst.smooth(function () {
          draw(b.textContent);
        });
      });
      draw("Month");
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
