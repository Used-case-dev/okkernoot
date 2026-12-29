// @ts-nocheck
/* LineChart from Okkernoot, https://okkernoot.dev/lib/#/c/LineChart. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-line-chart",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "LineChart" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 28px; width: 100%; max-width: 660px; margin: 0 auto; box-sizing: border-box">
      <div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px 24px; margin-bottom: 34px">
        <div style="margin-right: auto">
          <div
            class="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >Sign-ups</div>
          <div class="flex flex-wrap items-baseline gap-y-0.5 gap-x-2" aria-live="polite"><span
              class="text-[48px]/[52px] font-light tracking-[-.04em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
              id="lnv"
            ></span><small
              class="text-[14px]/[20px] font-normal text-(--ink-muted) tabular-nums [font-feature-settings:normal]"
              id="lnw"
            ></small></div>
        </div>
        <div
          class="cf-tabs flex gap-(--space-6) [&_button]:p-0 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:font-medium [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-faint) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-fast),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button]:before:inset-y-[-13px] [&_button]:before:inset-x-[-11px] [&_button]:before:absolute [&_button:active]:scale-97 [&_button:hover]:text-(--ink-strong) [&_button[aria-pressed=true]]:text-(--accent-ink)"
          role="group"
          aria-label="Period"
        >
          <button data-part="option" type="button" aria-pressed="false">Week</button>
          <button data-part="option" type="button" aria-pressed="true">Month</button>
          <button data-part="option" type="button" aria-pressed="false">Year</button>
        </div>
      </div>
      <div
        class="cf-line relative h-50 mb-8 rounded-[4px] [outline-offset:8px] touch-pan-y cursor-crosshair"
        id="lnb"
        tabindex="0"
        role="group"
        aria-label="Sign-ups over time. Use the arrow keys to go from day to day"
      >
        <svg
          class="block size-full overflow-visible"
          id="ln"
          viewBox="0 0 600 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        ></svg>
        <div
          class="cf-line-x absolute inset-y-0 w-px bg-(--ink-faint) opacity-0 [transition:opacity_var(--dur-fast)] pointer-events-none after:size-[11px] after:rounded-full after:absolute after:left-[-5px] after:top-[var(--y,0)] after:mt-[-5.5px] after:bg-(--data) after:shadow-[0_0_0_3px_var(--surface)] [.cf-line.is-on_&]:opacity-100"
        ></div>
      </div>
    </div>
  `,
})
export class LineChart {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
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
        line = box.querySelector(".cf-line-x"),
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
          '<path class="rule [.cf-line_&]:stroke-(--line) [.cf-line_&]:stroke-1" vector-effect="non-scaling-stroke" d="M0 0H600M0 100H600M0 200H600"/><path d="' +
          p +
          'L600 200L0 200Z" fill="var(--data)" opacity=".05"/><path class="was [.cf-line_&]:fill-none [.cf-line_&]:stroke-(--ink-faint) [.cf-line_&]:stroke-1 [.cf-line_&]:[stroke-dasharray:2_5] [.cf-line_&]:[stroke-linecap:round] [.cf-line_&]:opacity-75" vector-effect="non-scaling-stroke" d="' +
          path(cur.was) +
          '"/><path class="path [.cf-line_&]:fill-none [.cf-line_&]:stroke-(--data) [.cf-line_&]:stroke-1 [.cf-line_&]:[stroke-linejoin:round] [.cf-line_&]:[stroke-dasharray:2000] [.cf-line_&]:[stroke-dashoffset:2000] [.cf-line_&]:animate-[cf-draw_1.6s_var(--ease-out)_forwards]" vector-effect="non-scaling-stroke" d="' +
          p +
          '"/>';
        box.querySelectorAll(".cf-line-y, .cf-line-d").forEach(function (e) {
          e.remove();
        });
        [1, 0.5].forEach(function (f) {
          var y = document.createElement("span");
          y.className = "cf-line-y absolute left-0 pr-1.5 bg-(--surface) text-[12px]/[16px] font-normal text-(--ink-muted) tabular-nums whitespace-nowrap pointer-events-none [font-feature-settings:normal] [translate:0_calc(-100%_-_3px)]";
          y.style.top = (1 - f) * 100 + "%";
          y.textContent = num(top * f);
          box.append(y);
        });
        marks.forEach(function (i, j) {
          var d = document.createElement("span");
          d.className = "cf-line-d absolute top-[calc(100%_+_10px)] text-[12px]/[16px] font-normal text-(--ink-muted) tabular-nums whitespace-nowrap pointer-events-none [font-feature-settings:normal] [translate:-50%_0] [&.is-first]:[translate:0_0] [&.is-last]:[translate:-100%_0]" + (j ? (j === marks.length - 1 ? " is-last" : "") : " is-first");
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

  ngOnDestroy() {
    this.stop?.();
  }
}
