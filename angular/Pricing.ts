// @ts-nocheck
/* Pricing from Okkernoot, https://okkernoot.dev/lib/#/c/Pricing. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-pricing",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Pricing" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="x-pr w-full max-w-260 my-0 mx-auto py-14 px-6 text-[15px]/[22px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[800px]:py-9 max-[800px]:px-4 motion-reduce:[&_*]:transition-none!"
      id="x-pr"
    >
      <div
        class="flex flex-wrap items-end justify-between gap-5.5 mx-6.5 mt-0 mb-6.5 max-[800px]:mx-2 max-[800px]:mt-0 max-[800px]:mb-5"
      >
        <h2
          class="m-0 font-normal tracking-[-.045em] text-(--ink-strong) text-[length:clamp(30px,3.8vw,42px)]/[1.12]"
        >Pay for what you carry</h2>
        <div
          class="x-pr-s relative flex [&_button]:py-0 [&_button]:px-4 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:h-9.5 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:transition-[color] [&_button]:duration-250 [&_button]:ease-[ease] [&_i]:rounded-[19px] [&_i]:absolute [&_i]:left-0 [&_i]:top-0 [&_i]:h-9.5 [&_i]:bg-(--surface-chip) [&_i]:transition-[transform,width] [&_i]:duration-500 [&_i]:ease-(--spring) [&_button[aria-pressed=true]]:text-(--ink-strong)"
        >
          <i></i>
          <button data-part="per-month" type="button" aria-pressed="false">Per month</button>
          <button data-part="per-year" type="button" aria-pressed="true">Per year</button>
        </div>
      </div>
      <div
        class="x-pr-g relative grid grid-cols-3 max-[800px]:gap-1.5 max-[800px]:grid-cols-[minmax(0,1fr)] [&>i]:rounded-[34px] [&>i]:absolute [&>i]:left-0 [&>i]:top-0 [&>i]:w-[calc(100%_/_3)] [&>i]:h-full [&>i]:bg-(--surface-raised) [&>i]:shadow-(--shadow-pop) [&>i]:transform-[translateX(calc(var(--at)_*_100%))] [&>i]:transition-[transform] [&>i]:duration-650 [&>i]:ease-(--spring) max-[800px]:[&&>i]:w-full max-[800px]:[&&>i]:h-[var(--h,33%)] max-[800px]:[&&>i]:transform-[translateY(var(--y,0px))] max-[800px]:[&&>i]:[transition:transform_.65s_var(--spring),height_.5s_var(--spring)]"
        style="--at:1"
      >
        <i></i>
      </div>
    </section>
  `,
})
export class Pricing {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var w = query("#x-pr"), g = w.querySelector(".x-pr-g"), s = w.querySelector(".x-pr-s"), year = true, at = 1,
        P = [["bicycle", "On your own", "For your first customers", 9, 7, ["20 orders a week", "One address to send from", "Help by mail"], "Start on your own"], ["cargo-bike", "With a few", "When you no longer do it alone", 29, 24, ["400 orders a week", "Three addresses", "Everyone sees the same list", "Help within a day"], "Start with a few"], ["delivery-van", "The whole shop", "For shops with their own stock", 79, 66, ["As many orders as you like", "All your addresses", "Your own labels", "Someone you can call"], "Start with the shop"]];
      var roll = "<i>" + [0,1,2,3,4,5,6,7,8,9].map(function (n) { return "<u>" + n + "</u>"; }).join("") + "</i>";
      P.forEach(function (p, i) {
        var a = document.createElement("article"); a.dataset.part = "plan"; a.className = "x-pr-p relative flex flex-col items-start min-w-0 px-7 pt-6.5 pb-7 cursor-pointer max-[800px]:py-5.5 max-[800px]:px-5 max-[800px]:grid max-[800px]:grid-cols-[68px_minmax(0,1fr)] max-[800px]:gap-x-4 [&_img]:size-23 [&_img]:mt-0 [&_img]:mr-0 [&_img]:mb-3.5 [&_img]:-ml-1.5 [&_img]:object-contain [&_img]:transition-[transform] [&_img]:duration-700 [&_img]:ease-(--spring) [&_h3]:m-0 [&_h3]:text-[19px]/[26px] [&_h3]:font-medium [&_h3]:tracking-[-.026em] [&_h3]:text-(--ink-strong) [&_p]:mx-0 [&_p]:mt-[3px] [&_p]:mb-5 [&_p]:min-h-11 [&_small]:mx-0 [&_small]:text-[13.5px]/[20px] [&_small]:block [&_small]:h-5 [&_small]:mt-1 [&_small]:mb-5.5 [&_ul]:p-0 [&_ul]:mx-0 [&_ul]:gap-[9px] [&_ul]:grid [&_ul]:mt-0 [&_ul]:mb-7 [&_ul]:list-none [&_ul]:text-(--ink) max-[800px]:[&&_img]:m-0 max-[800px]:[&&_img]:size-17 max-[800px]:[&_img]:row-[1_/_3] max-[800px]:[&_p]:mx-0 max-[800px]:[&&_p]:min-h-0 max-[800px]:[&&_p]:mt-0.5 max-[800px]:[&&_p]:mb-3 max-[800px]:[&>:not(img,h3,p)]:col-span-full max-[800px]:[&&_small]:mb-0 max-[800px]:[&&_ul]:hidden [&.is-on_img]:transform-[translateY(-4px)_scale(1.1)] max-[800px]:[&.is-on_ul]:mx-0 max-[800px]:[&.is-on_ul]:grid max-[800px]:[&.is-on_ul]:mt-4 max-[800px]:[&.is-on_ul]:mb-5.5"; a.innerHTML = '<img src="https://okkernoot.dev/lib/media/emoji3d/realistic/' + p[0] + '.webp" alt=""><h3>' + p[1] + "</h3><p>" + p[2] + '</p><div class="x-pr-m flex items-baseline gap-[7px] h-12.5 [&_b]:text-[46px]/[50px] [&_b]:flex [&_b]:font-normal [&_b]:tracking-[-.05em] [&_b]:text-(--ink-strong) [&_b]:tabular-nums [&_b_span]:overflow-hidden [&_b_span]:block [&_b_span]:h-12.5 [&_b_span_i]:block [&_b_span_i]:not-italic [&&_b_span_i]:transition-[transform] [&&_b_span_i]:duration-700 [&&_b_span_i]:ease-(--spring) [&_b_span_i_u]:block [&_b_span_i_u]:h-12.5 [&_b_span_i_u]:no-underline"><b aria-hidden="true">$' + (p[3] > 9 ? "<span>" + roll + "</span>" : "") + "<span>" + roll + "</span></b>a month</div><small></small><ul>" + p[5].map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul><button data-part=choose class="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-transparent bg-none text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [.x-pr-p_&]:py-0 [.x-pr-p_&]:px-[19px] [.x-pr-p_&]:rounded-[14px] [.x-pr-p_&]:h-10.5 [.x-pr-p_&]:text-[14.5px] [.x-pr-p_&]:mt-auto [.x-pr-p_&]:bg-(--surface-chip) [.x-pr-p_&]:[transition:background-color_.35s,color_.35s,scale_.35s_var(--spring)] max-[800px]:[.x-pr-p_&]:hidden [.x-pr-p.is-on_&]:bg-(--action) [.x-pr-p.is-on_&]:text-(--on-action) max-[800px]:[.x-pr-p.is-on_&]:inline-flex max-[800px]:[.x-pr-p.is-on_&]:justify-self-start [&.is-busy]:text-transparent!" type="button">' + p[6] + "</button>";
        a.onclick = function () { pick(i); }; a.querySelector("button").onfocus = function () { pick(i); }; g.append(a); p.el = a;
      });
      function pick(i) { at = i; P.forEach(function (p, k) { p.el.classList.toggle("is-on", k === i); }); g.style.setProperty("--at", i); g.style.setProperty("--y", P[i].el.offsetTop + "px"); g.style.setProperty("--h", P[i].el.offsetHeight + "px"); }
      function price() {
        [].forEach.call(s.querySelectorAll("button"), function (b, k) { var on = (k === 1) === year; b.setAttribute("aria-pressed", on); if (on) { s.firstElementChild.style.width = b.offsetWidth + "px"; s.firstElementChild.style.transform = "translateX(" + b.offsetLeft + "px)"; } });
        P.forEach(function (p) { var v = String(year ? p[4] : p[3]), D = p.el.querySelectorAll("b span i"); [].forEach.call(D, function (d, k) { d.style.transform = "translateY(" + -(+v.padStart(D.length, "0")[k] * 50) + "px)"; }); p.el.querySelector(".x-pr-m").setAttribute("aria-label", "$" + v + " a month"); p.el.querySelector("small").textContent = year ? "$" + (p[3] - p[4]) * 12 + " less over a year" : ""; });
      }
      s.onclick = function (e) { var b = e.target.closest("button"); if (b) { year = b === s.lastElementChild; price(); } };
      pick(1); price(); onPage(window, "resize", function () { pick(at); price(); }); if (document.fonts) document.fonts.ready.then(function () { pick(at); price(); });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
