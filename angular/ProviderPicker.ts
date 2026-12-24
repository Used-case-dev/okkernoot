// @ts-nocheck
/* ProviderPicker from Okkernoot, https://okkernoot.dev/lib/#/c/ProviderPicker. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-provider-picker",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ProviderPicker" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[15px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_img]:block"
    >
      <div
        class="grid gap-7.5 [&_button]:p-0 [&_button]:gap-3 [&_button]:rounded-[24px] [&_button]:border-0 [&_button]:text-[14px]/[18px] [&_button]:relative [&_button]:h-29 [&_button]:bg-(--surface-sunk) [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:content-center [&_button]:font-medium [&_button]:text-(--ink-strong) [&_button]:cursor-pointer [&_button]:[transition:background-color_.25s,box-shadow_.25s,scale_.4s_var(--spring)] [&_img]:size-7 [&_img]:block [&_img]:object-contain max-[480px]:[&&_button]:h-26 max-[480px]:[&&_button]:text-[13px] [&_button>i]:size-5.5 [&_button>i]:rounded-full [&_button>i]:absolute [&_button>i]:right-2.5 [&_button>i]:top-2.5 [&_button>i]:grid [&_button>i]:items-center [&_button>i]:justify-items-center [&_button>i]:bg-(--action) [&_button>i]:text-(--on-action) [&_button>i]:scale-0 [&_button>i]:transition-[scale] [&_button>i]:duration-450 [&_button>i]:ease-(--spring-bounce) [&_button:hover]:bg-(--surface-hover) [&_button:active]:scale-96 [&_button[aria-checked=true]]:bg-(--surface-raised) [&_button[aria-checked=true]]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_button[aria-checked=true]>i]:scale-100"
        id="pv"
      >
        <div>
          <h3
            class="mx-0! mt-0! mb-3! text-(--ink-strong) text-balance text-[19px]/[25px] font-medium tracking-[-.02em]"
          >How do people pay you?</h3>
          <div
            class="cf-prov-g grid grid-cols-[repeat(auto-fill,minmax(128px,1fr))] gap-2.5 max-[480px]:grid-cols-[repeat(3,1fr)]"
            data-many
          ></div>
        </div>
        <div>
          <h3
            class="mx-0! mt-0! mb-3! text-(--ink-strong) text-balance text-[19px]/[25px] font-medium tracking-[-.02em]"
          >Where is your calendar?</h3>
          <div
            class="cf-prov-g grid grid-cols-[repeat(auto-fill,minmax(128px,1fr))] gap-2.5 max-[480px]:grid-cols-[repeat(3,1fr)]"
            role="radiogroup"
            aria-label="Calendar"
          ></div>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2.5" style="margin-top: 28px">
        <button
          data-part="connect"
          class="cf-lbtn inline-flex items-center gap-2 h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] text-(--on-action) font-medium no-underline whitespace-nowrap cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] hover:opacity-88 active:scale-97"
          type="button"
        >Connect 2</button>
      </div>
    </div>
  `,
})
export class ProviderPicker {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#pv"),
        g = w.querySelectorAll(".cf-prov-g"),
        b = w.parentNode.querySelector(".cf-lbtn"),
        D = [
          [
            ["stripe", "Stripe", 1],
            ["mollie", "Mollie"],
            ["paypal", "PayPal"],
            ["klarna", "Klarna"],
            ["paddle", "Paddle"],
            ["lemonsqueezy", "Lemon Squeezy"],
          ],
          [
            ["googlecalendar", "Google", 1],
            ["apple", "Apple"],
            ["calendly", "Calendly"],
            ["notion", "Notion"],
          ],
        ];
      g.forEach(function (e, k) {
        e.innerHTML = D[k]
          .map(function (d) {
            return (
              '<button data-part=provider type="button" role="' +
              (k ? "radio" : "checkbox") +
              '" aria-checked="' +
              !!d[2] +
              '"><img src="https://okkernoot.dev/lib/media/brands-color/' +
              d[0] +
              '.svg" alt=""><span>' +
              d[1] +
              '</span><i><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg></i></button>'
            );
          })
          .join("");
        e.onclick = function (v) {
          var x = v.target.closest("button");
          if (!x) return;
          if (k)
            e.querySelectorAll("button").forEach(function (y) {
              y.setAttribute("aria-checked", y === x);
            });
          else x.setAttribute("aria-checked", x.getAttribute("aria-checked") !== "true");
          var n = w.querySelectorAll("[aria-checked=true]").length;
          b.textContent = "Connect " + n;
        };
      });
      b.onclick = function () {
        ContentFirst.toast(
          [].map
            .call(w.querySelectorAll("[aria-checked=true] span"), function (x) {
              return x.textContent;
            })
            .join(", ") + " connected",
        );
      };
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
