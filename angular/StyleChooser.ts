// @ts-nocheck
/* StyleChooser from Okkernoot, https://okkernoot.dev/lib/#/c/StyleChooser. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-style-chooser",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "StyleChooser" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
      id="sc"
    >
      <div
        class="cf-look grid grid-cols-4 gap-3 max-[700px]:grid-cols-[1fr_1fr] [&_button]:p-0 [&_button]:border-0 [&_button]:text-[16px]/[20px] [&_button]:bg-transparent [&_button]:bg-none [&_button]:cursor-pointer [&_button]:font-medium [&_button]:text-(--ink-muted) [&_button]:transition-[color,opacity] [&_button]:duration-200 [&_button]:ease-[ease] [&_span]:p-5 [&_span]:rounded-[24px] [&_span]:flex [&_span]:flex-col [&_span]:items-start [&_span]:justify-between [&_span]:h-47.5 [&_span]:mb-3 [&_span]:[background:var(--b)] [&_span]:text-(--f) [&_span]:text-left [&_span]:shadow-[inset_0_0_0_1px_rgba(10,10,11,.06)] [&_span]:[transition:scale_.5s_var(--spring),box-shadow_.25s] [&_em]:[font:var(--t)] [&_em]:tracking-(--l) [&&_em]:not-italic [&_i]:py-2 [&_i]:px-4 [&_i]:rounded-(--r) [&_i]:text-[14px]/[20px] [&_i]:[background:var(--p)] [&_i]:text-(--q) [&_i]:font-medium [&_i]:not-italic max-[700px]:[&&_span]:h-44 [&_button:active]:opacity-72 [&_button[aria-checked=true]]:text-(--ink-strong) [&_button:hover_span]:[scale:1.015] [&_button[aria-checked=true]_span]:shadow-[0_0_0_3px_var(--surface),0_0_0_4px_var(--ink-strong)]"
        role="radiogroup"
        aria-label="Look"
      ></div>
      <div
        class="cf-lookp mt-6 p-[clamp(26px,5vw,52px)] rounded-(--rr) text-(--f) [background:var(--b)] shadow-[inset_0_0_0_1px_rgba(10,10,11,.06)] [transition:background-color_.45s,color_.45s,border-radius_.6s_var(--spring)] [&_button]:py-3 [&_button]:px-5 [&_button]:rounded-(--r) [&_button]:border-0 [&_button]:text-[16px]/[20px] [&_button]:[background:var(--p)] [&_button]:text-(--q) [&_button]:font-medium [&_button]:cursor-pointer [&_button]:[transition:border-radius_.5s_var(--spring),background-color_.3s,scale_.3s_var(--spring)] [&_button:active]:scale-97"
      >
        <h2 class="max-w-130 mx-0! mt-0! mb-2! text-balance tracking-(--l)! text-inherit! [font:var(--t2)]!">Your first lesson is on us</h2>
        <p class="mx-0 mt-0 mb-6 text-pretty opacity-70">Come on Thursday, bring nothing.</p>
        <button data-part="save-my-place" type="button" data-do="toast:See you on Thursday">Save my place</button>
      </div>
    </div>
  `,
})
export class StyleChooser {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#sc"),
        g = w.querySelector(".cf-look"),
        p = w.querySelector(".cf-lookp"),
        D = [
          [
            "Calm",
            "#f4f4f5",
            "#0a0a0b",
            "#111113",
            "#fff",
            "999px",
            "400 26px/28px var(--font-sans)",
            "400 46px/50px var(--font-sans)",
            "-.05em",
            "32px",
          ],
          [
            "Loud",
            "#d8ff3e",
            "#0a0a0b",
            "#0a0a0b",
            "#d8ff3e",
            "0px",
            "800 28px/26px var(--font-sans)",
            "800 54px/50px var(--font-sans)",
            "-.06em",
            "0px",
          ],
          [
            "Paper",
            "#f3ede1",
            "#2a2319",
            "#2a2319",
            "#f3ede1",
            "4px",
            "400 28px/30px Georgia,serif",
            "400 48px/52px Georgia,serif",
            "-.02em",
            "6px",
          ],
          [
            "Night",
            "#0c0c0e",
            "#f2f2f3",
            "#f2f2f3",
            "#0c0c0e",
            "14px",
            "500 20px/26px var(--font-mono)",
            "500 36px/44px var(--font-mono)",
            "-.06em",
            "20px",
          ],
        ];
      function vars(d) {
        return (
          "--b:" +
          d[1] +
          ";--f:" +
          d[2] +
          ";--p:" +
          d[3] +
          ";--q:" +
          d[4] +
          ";--r:" +
          d[5] +
          ";--t:" +
          d[6] +
          ";--t2:" +
          d[7] +
          ";--l:" +
          d[8] +
          ";--rr:" +
          d[9]
        );
      }
      g.innerHTML = D.map(function (d, i) {
        return (
          '<button data-part=time type="button" role="radio" aria-checked="' +
          !i +
          '" style="' +
          vars(d).replace(/"/g, "") +
          '"><span><em>Thursday, half past nine</em><i>Book</i></span>' +
          d[0] +
          "</button>"
        );
      }).join("");
      g.onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        ContentFirst.smooth(
          function () {
            [].forEach.call(g.children, function (x, i) {
              x.setAttribute("aria-checked", x === b);
              if (x === b) p.style.cssText = vars(D[i]);
            });
          },
          [p],
        );
      };
      p.style.cssText = vars(D[0]);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
