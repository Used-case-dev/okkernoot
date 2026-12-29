// @ts-nocheck
/* DictationButton from Okkernoot, https://okkernoot.dev/lib/#/c/DictationButton. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-dictation-button",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "DictationButton" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="cf-dct grid justify-items-center gap-8 w-full max-w-155 my-0 mx-auto py-0 px-3 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_p]:m-0 [&_p]:text-[length:clamp(24px,3.4vw,32px)]/[1.34] [&_p]:min-h-35 [&_p]:w-full [&_p]:font-normal [&_p]:tracking-[-.035em] [&_p]:text-(--ink-strong) [&_p]:text-center [&_p]:text-balance [&_p]:grid [&_p]:[align-content:end] [&_p>span]:block [&_p_s]:no-underline [&_p_s]:text-(--ink-faint) [&_p_s]:transition-opacity [&_p_s]:duration-300 [&_p_s]:ease-[ease] [&_p_b]:font-normal [&_p_b]:animate-[cfTone_.3s_both]"
      id="di"
    >
      <p aria-live="polite">
        <span><s>Press and tell what has to happen</s></span>
      </p>
      <div
        class="flex items-center h-17 overflow-hidden rounded-full bg-(--surface-chip) [&_canvas]:w-0 [&_canvas]:h-10 [&_canvas]:transition-[width,margin] [&_canvas]:duration-500 [&_canvas]:ease-(--spring) [&_time]:overflow-hidden [&_time]:text-[16px]/[20px] [&_time]:w-0 [&_time]:transition-[width] [&_time]:duration-500 [&_time]:ease-(--spring) [&_time]:font-medium [&_time]:text-(--ink-strong) [&_time]:tabular-nums [&_button]:p-0 [&_button]:size-17 [&_button]:rounded-full [&_button]:border-0 [&_button]:bg-(--action) [&_button]:text-(--on-action) [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:cursor-pointer [&_button_i]:size-5 [&_button_i]:rounded-[4px] [&_button_i]:bg-current [&_button:active]:scale-97 [.cf-dct.is-on_&_canvas]:my-0 [.cf-dct.is-on_&_canvas]:w-42.5 [.cf-dct.is-on_&_canvas]:mr-2 [.cf-dct.is-on_&_canvas]:ml-6 [.cf-dct.is-on_&_time]:w-12"
      >
        <canvas width="340" height="80" aria-hidden="true"></canvas>
        <time>0:00</time>
        <button data-part="start-talking" type="button" aria-label="Start talking">
          <svg
            viewBox="0 0 24 24"
            width="25"
            height="25"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="9" y="3.5" width="6" height="11" rx="3"></rect>
            <path d="M5.5 11.500a6.5 6.5 0 0 0 13 0M12 18v2.5"></path>
          </svg>
        </button>
      </div>
    </div>
  `,
})
export class DictationButton {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat }) => {
      var w = query("#di"),
        p = w.querySelector("p"),
        c = w.querySelector("canvas"),
        x = c.getContext("2d"),
        b = w.querySelector("button"),
        tm = w.querySelector("time"),
        MIC = b.innerHTML,
        on = 0,
        t,
        n = 0,
        k = 0,
        raf = 0,
        A = [],
        T =
          "~Um, can you ask ~uh Joris if he has two bikes for the open day, ~like, in January, and ~um tell him we bring them back on Thursday".split(
            " ",
          );
      function paint() {
        raf = 0;
        var g = getComputedStyle(w).getPropertyValue("--ink-strong") || "#111",
          s = Date.now() / 1000;
        A.push(Math.min(1, 0.18 + Math.abs(Math.sin(s * 7.3) * Math.sin(s * 3.1)) * 0.8 + Math.random() * 0.2));
        if (A.length > 34) A.shift();
        x.clearRect(0, 0, 340, 80);
        x.fillStyle = g;
        A.forEach(function (a, i) {
          var h = Math.max(6, a * 70);
          x.globalAlpha = 0.25 + (i / 34) * 0.75;
          x.beginPath();
          x.roundRect(i * 10, 40 - h / 2, 5, h, 3);
          x.fill();
        });
        if (on)
          setTimeout(function () {
            if (on && !raf) raf = requestAnimationFrame(paint);
          }, 70);
      }
      function html() {
        var first = !on;
        return (
          "<span>" +
          T.slice(0, k)
            .map(function (q, i) {
              var u = q[0] === "~",
                v = q.replace("~", "") + " ";
              if (!u && first) {
                first = 0;
                v = v[0].toUpperCase() + v.slice(1);
              }
              return u
                ? '<span class="um [.cf-dct_p_&]:[transition:opacity_.4s,font-size_.5s_var(--ease-out)] [.cf-dct.is-clean_&]:opacity-0 [.cf-dct.is-clean_&]:text-[0px]" style="display:inline"><s>' + v + "</s></span>"
                : i === k - 1 && on
                  ? "<s><b>" + v + "</b></s>"
                  : v;
            })
            .join("") +
          "</span>"
        );
      }
      function stop() {
        on = 0;
        clearTimeout(t);
        clearInterval(n);
        w.classList.remove("is-on");
        b.innerHTML = MIC;
        b.setAttribute("aria-label", "Start talking");
        p.innerHTML = html();
        setTimeout(function () {
          if (!on) w.classList.add("is-clean");
        }, 700);
      }
      function start() {
        on = 1;
        k = 0;
        A = [];
        w.classList.remove("is-clean");
        w.classList.add("is-on");
        b.innerHTML = "<i></i>";
        b.setAttribute("aria-label", "Stop");
        p.innerHTML = "<span><s>Listening</s></span>";
        var s = 0;
        tm.textContent = "0:00";
        n = repeat(function () {
          s++;
          tm.textContent = "0:" + ("0" + s).slice(-2);
        }, 1000);
        paint();
        (function go() {
          t = setTimeout(
            function () {
              k++;
              p.innerHTML = html();
              if (k < T.length) go();
              else t = setTimeout(stop, 700);
            },
            k ? 170 + Math.random() * 180 : 700,
          );
        })();
      }
      b.onclick = function () {
        on ? stop() : start();
      };
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        setTimeout(function () {
          if (!on && !k) start();
        }, 900);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
