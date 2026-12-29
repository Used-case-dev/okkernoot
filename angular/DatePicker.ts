// @ts-nocheck
/* DatePicker from Okkernoot, https://okkernoot.dev/lib/#/c/DatePicker. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-date-picker",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "DatePicker" },
  styleUrls: ["./okkernoot.css", "./DatePicker.css"],
  template: `
    <div style="padding: 24px; width: 100%; max-width: 314px; margin: 0 auto; box-sizing: border-box">
      <div
        class="w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
        id="dp"
        style="width: auto; display: inline-block; padding: 14px"
      >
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
            class="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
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
          <button
            data-part="next-month"
            class="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
            data-tip="Next month"
            aria-label="Next month"
            data-d="1"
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
              <path d="m10 6 6 6-6 6"></path>
            </svg>
          </button>
        </div>
        <div
          class="cf-datecal grid grid-cols-[repeat(7,34px)] gap-y-0.5 text-[14px]/[34px] font-normal text-center tabular-nums [font-feature-settings:normal] [&_span]:relative [&_span]:text-(--ink) [&_button]:p-0 [&_button]:size-8.5 [&_button]:rounded-(--radius-md) [&_button]:border-0 [&_button]:[font:inherit] [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-inherit [&_button]:cursor-pointer [&_button]:[transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [&_button]:relative [&_button]:z-1 [&_.out]:text-(--ink-faint) [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-hover) [&_.in]:before:inset-0 [&_.in]:before:absolute [&_.in]:before:bg-(--surface-hover) [&_.start]:before:inset-y-0 [&_.start]:before:absolute [&_.start]:before:right-0 [&_.start]:before:left-1/2 [&_.start]:before:bg-(--surface-hover) [&_.end]:before:inset-y-0 [&_.end]:before:absolute [&_.end]:before:right-1/2 [&_.end]:before:left-0 [&_.end]:before:bg-(--surface-hover) [&_.start.end]:before:hidden"
          id="dpG"
        ></div>
        <div
          class="mt-2 px-1.5 pt-2 pb-0.5 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[inset_0_1px_0_var(--line)] [font-feature-settings:normal] [&_b]:font-medium [&_b]:text-(--ink-strong)"
          id="dpS"
        ></div>
      </div>
    </div>
  `,
})
export class DatePicker {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, queryAll }) => {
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
            return '<span class="wd [.cf-datecal_&]:text-(--ink-faint) [.cf-datecal_&]:text-[12px]">' + x + "</span>";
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

  ngOnDestroy() {
    this.stop?.();
  }
}
