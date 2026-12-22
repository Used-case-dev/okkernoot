// @ts-nocheck
/* Carousel from Okkernoot, https://okkernoot.dev/lib/#/c/Carousel. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-carousel",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 24px 28px">
      <div class="relative" id="car">
        <div class="flex items-center gap-1 mb-3.5 [&>:first-child]:mr-auto">
          <div
            class="m-0 text-[28px]/[34px] font-normal tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
          >New in</div>
          <button
            class="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [@media(hover:none)]:active:data-tip:after:opacity-100 [&&&]:[@media(hover:none)]:active:data-tip:after:[transition-delay:400ms]"
            type="button"
            data-tip="Previous"
            aria-label="Previous"
            data-m="-1"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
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
            class="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [@media(hover:none)]:active:data-tip:after:opacity-100 [&&&]:[@media(hover:none)]:active:data-tip:after:[transition-delay:400ms]"
            type="button"
            data-tip="Next"
            data-tip-align="end"
            aria-label="Next"
            data-m="1"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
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
          class="cf-carousel-track flex gap-3.5 pb-0.5 overflow-x-auto [scroll-snap-type:x_mandatory] [scroll-behavior:smooth] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          tabindex="0"
          aria-label="Products"
        >
          <div class="flex-[0_0_min(300px,78%)] snap-start">
            <img
              class="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
              src="https://okkernoot.dev/lib/media/products/chair.jpg"
              alt="Oak chair"
            >
            <b
              class="block mt-2.5 text-[14.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >Oak chair</b>
            <span class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]">$289</span>
          </div>
          <div class="flex-[0_0_min(300px,78%)] snap-start">
            <img
              class="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
              src="https://okkernoot.dev/lib/media/products/vase.jpg"
              alt="Clay vase"
            >
            <b
              class="block mt-2.5 text-[14.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >Clay vase</b>
            <span class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]">$64</span>
          </div>
          <div class="flex-[0_0_min(300px,78%)] snap-start">
            <img
              class="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
              src="https://okkernoot.dev/lib/media/products/headphones.jpg"
              alt="Headphones"
            >
            <b
              class="block mt-2.5 text-[14.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >Headphones</b>
            <span class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]">$179</span>
          </div>
          <div class="flex-[0_0_min(300px,78%)] snap-start">
            <img
              class="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
              src="https://okkernoot.dev/lib/media/products/plant.jpg"
              alt="Potted plant"
            >
            <b
              class="block mt-2.5 text-[14.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >Potted plant</b>
            <span class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]">$38</span>
          </div>
          <div class="flex-[0_0_min(300px,78%)] snap-start">
            <img
              class="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
              src="https://okkernoot.dev/lib/media/products/backpack.jpg"
              alt="Backpack"
            >
            <b
              class="block mt-2.5 text-[14.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >Canvas backpack</b>
            <span class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]">$119</span>
          </div>
          <div class="flex-[0_0_min(300px,78%)] snap-start">
            <img
              class="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
              src="https://okkernoot.dev/lib/media/products/sneaker.jpg"
              alt="Sneaker"
            >
            <b
              class="block mt-2.5 text-[14.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >White sneaker</b>
            <span class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]">$139</span>
          </div>
        </div>
        <div
          class="cf-carousel-dots flex justify-center gap-1.5 mt-4 [&_i]:size-1.5 [&_i]:rounded-[3px] [&_i]:bg-(--surface-hover) [&_i]:[transition:width_var(--dur-base)_var(--ease-out),background-color_var(--dur-base)] [&_i.on]:w-5 [&_i.on]:bg-(--ink-strong)"
          aria-hidden="true"
        ></div>
      </div>
    </div>
  `,
})
export class Carousel {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var c = query("#car"),
        t = c.querySelector(".cf-carousel-track"),
        items = t.children,
        dots = c.querySelector(".cf-carousel-dots"),
        bs = c.querySelectorAll("[data-m]");
      for (var i = 0; i < items.length; i++) dots.appendChild(document.createElement("i"));
      function cur() {
        var x = t.scrollLeft,
          best = 0;
        for (var i = 0; i < items.length; i++)
          if (Math.abs(items[i].offsetLeft - t.offsetLeft - x) < Math.abs(items[best].offsetLeft - t.offsetLeft - x))
            best = i;
        return best;
      }
      function draw() {
        var k = cur();
        dots.querySelectorAll("i").forEach(function (d, i) {
          d.classList.toggle("on", i === k);
        });
        bs[0].disabled = t.scrollLeft < 4;
        bs[1].disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
      }
      c.addEventListener("click", function (e) {
        var b = e.target.closest("[data-m]");
        if (!b) return;
        var k = Math.max(0, Math.min(items.length - 1, cur() + +b.dataset.m));
        t.scrollLeft = items[k].offsetLeft - t.offsetLeft;
      });
      t.addEventListener("scroll", function () {
        requestAnimationFrame(draw);
      });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          bs[e.key === "ArrowRight" ? 1 : 0].click();
        }
      });
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
