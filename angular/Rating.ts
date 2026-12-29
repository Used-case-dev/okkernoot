// @ts-nocheck
/* Rating from Okkernoot, https://okkernoot.dev/lib/#/c/Rating. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-rating",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Rating" },
  styleUrls: ["./okkernoot.css", "./Rating.css"],
  template: `
    <div
      style="
    padding: 28px;
    display: grid;
    gap: 40px;
    width: 100%;
    max-width: 560px;
    margin: 0 auto;
    box-sizing: border-box;
  "
    >
      <div>
        <div
          class="m-0 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
          style="font-size: 16px"
        >How was your class with Sanne?</div>
        <div style="display: flex; align-items: center; gap: 12px; margin-top: 8px">
          <div
            class="cf-stars inline-flex gap-0.5 [&_button]:p-0 [&_button]:size-7 [&_button]:border-0 [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-faint) [&_button]:cursor-pointer [&_button]:[transition:transform_var(--dur-base)_var(--ease-spring),color_var(--dur-fast)] [&_button_svg]:fill-transparent [&_button_svg]:[transition:fill_var(--dur-fast)] [&_button.on]:text-(--ink-strong) [&_button:active]:transform-[scale(.88)]"
            id="stars"
            role="radiogroup"
            aria-label="Rating"
          ></div>
          <span
            class="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            id="starl"
          >Good</span>
        </div>
      </div>
      <div>
        <div
          class="m-0 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
          style="font-size: 16px"
        >How likely are you to recommend us to a friend?</div>
        <div
          class="grid grid-cols-11 gap-1 [&_button]:rounded-(--radius-md) [&_button]:border-0 [&_button]:text-[14px]/none [&_button]:h-9 [&_button]:bg-(--surface-chip) [&_button]:font-normal [&_button]:text-(--ink) [&_button]:cursor-pointer [&_button]:tabular-nums [&_button]:[transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-hover) [&_button[aria-checked=true]]:bg-(--action) [&_button[aria-checked=true]]:text-(--on-action)"
          id="nps"
          role="radiogroup"
          aria-label="Recommend"
          style="margin-top: 12px"
        ></div>
        <div
          class="flex justify-between mt-2 text-[12px]/[16px] font-normal text-(--ink-faint) [font-feature-settings:normal]"
        ><span>Not likely</span><span>Very likely</span></div>
      </div>
    </div>
  `,
})
export class Rating {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var st = query("#stars"),
        l = query("#starl"),
        W = ["Bad", "Fair", "Okay", "Good", "Great"],
        cur = 4;
      var S =
        '<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>';
      for (var i = 1; i <= 5; i++)
        st.insertAdjacentHTML(
          "beforeend",
          '<button data-part=option type="button" role="radio" aria-label="' + i + ' out of 5" data-n="' + i + '">' + S + "</button>",
        );
      var bs = st.querySelectorAll("button");
      function show(n) {
        bs.forEach(function (b) {
          b.classList.toggle("on", +b.dataset.n <= n);
          b.setAttribute("aria-checked", +b.dataset.n === cur);
        });
        l.textContent = n ? W[n - 1] : "Pick a star";
      }
      st.addEventListener("mouseover", function (e) {
        var b = e.target.closest("button");
        if (b) show(+b.dataset.n);
      });
      st.addEventListener("mouseleave", function () {
        show(cur);
      });
      st.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b) {
          cur = +b.dataset.n;
          show(cur);
        }
      });
      show(cur);
      var n = query("#nps");
      for (var k = 0; k <= 10; k++)
        n.insertAdjacentHTML(
          "beforeend",
          '<button data-part=option type="button" role="radio" aria-checked="' + (k === 8) + '">' + k + "</button>",
        );
      n.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        n.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-checked", x === b);
        });
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
