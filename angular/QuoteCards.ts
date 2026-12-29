// @ts-nocheck
/* QuoteCards from Okkernoot, https://okkernoot.dev/lib/#/c/QuoteCards. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-quote-cards",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "QuoteCards" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section class="cf-k cf-kd x-qc py-16 px-0 bg-(--surface) text-white">
      <div
        class="x-qc-r flex gap-5 py-0 px-[max(20px,calc(50%_-_500px))] overflow-x-auto [scrollbar-width:none] [scroll-snap-type:x_mandatory] [scroll-padding:0_max(20px,calc(50%_-_500px))]"
      >
        <button
          class="relative flex-[1_0_300px] h-127 overflow-hidden rounded-[24px] text-left snap-start isolate before:inset-0 before:absolute before:-z-1 before:bg-[linear-gradient(#0000004d,#0000_26%,#0000_46%,#000000b3)] active:opacity-72"
          data-part="quote"
          aria-expanded="false"
        >
          <img
            class="absolute inset-[-6%] -z-2 size-[112%] max-w-none object-cover [transition:transform_1.6s_cubic-bezier(0.2,0.7,0.2,1),filter_0.8s] [filter:blur(var(--b))] [button:hover_&]:transform-[scale(1.08)]"
            style="--b: 3px"
            src="https://okkernoot.dev/lib/media/scenes/haze-dune.jpg"
            alt=""
          >
          <span
            class="absolute left-5.5 top-5 flex items-center gap-2 text-[14px] opacity-0 transition-opacity duration-350 ease-[ease] before:size-[7px] before:rounded-full before:bg-white [.vol_&]:opacity-100"
          >Northern Daily</span>
          <p
            class="absolute left-5.5 right-6 bottom-6 text-[20px]/[1.25] tracking-[-.02em] opacity-0 transition-opacity duration-350 ease-[ease] [.vol_&]:opacity-100"
          >“A thermostat you forget after a week, and that is the point.”<small
              class="grid grid-rows-[0fr] text-[14px]/[1.45] tracking-normal text-[#ffffffd9] opacity-0 transition-all duration-450 ease-[cubic-bezier(0.2,0.8,0.2,1)] [[aria-expanded=true]_&]:grid-rows-[1fr] [[aria-expanded=true]_&]:opacity-100 [[aria-expanded=true]_&]:mt-3"
            >
              <i class="min-h-0 overflow-hidden not-italic">From a test of twelve smart thermostats, 14 November.</i>
            </small></p>
        </button>
        <button
          class="relative flex-[1_0_300px] h-127 overflow-hidden rounded-[24px] text-left snap-start isolate before:inset-0 before:absolute before:-z-1 before:bg-[linear-gradient(#0000004d,#0000_26%,#0000_46%,#000000b3)] active:opacity-72"
          data-part="quote"
          aria-expanded="false"
        >
          <img
            class="absolute inset-[-6%] -z-2 size-[112%] max-w-none object-cover [transition:transform_1.6s_cubic-bezier(0.2,0.7,0.2,1),filter_0.8s] [filter:blur(var(--b))] [button:hover_&]:transform-[scale(1.08)]"
            style="--b: 9px"
            src="https://okkernoot.dev/lib/media/scenes/haze-forest.jpg"
            alt=""
          >
          <span
            class="absolute left-5.5 top-5 flex items-center gap-2 text-[14px] opacity-0 transition-opacity duration-350 ease-[ease] before:size-[7px] before:rounded-full before:bg-white [.vol_&]:opacity-100"
          >Home Guide</span>
          <p
            class="absolute left-5.5 right-6 bottom-6 text-[20px]/[1.25] tracking-[-.02em] opacity-0 transition-opacity duration-350 ease-[ease] [.vol_&]:opacity-100"
          >“The only one that explains why it does something.”<small
              class="grid grid-rows-[0fr] text-[14px]/[1.45] tracking-normal text-[#ffffffd9] opacity-0 transition-all duration-450 ease-[cubic-bezier(0.2,0.8,0.2,1)] [[aria-expanded=true]_&]:grid-rows-[1fr] [[aria-expanded=true]_&]:opacity-100 [[aria-expanded=true]_&]:mt-3"
            >
              <i class="min-h-0 overflow-hidden not-italic">Recommended buy in the winter issue, under 200 euros.</i>
            </small></p>
        </button>
        <button
          class="relative flex-[1_0_300px] h-127 overflow-hidden rounded-[24px] text-left snap-start isolate before:inset-0 before:absolute before:-z-1 before:bg-[linear-gradient(#0000004d,#0000_26%,#0000_46%,#000000b3)] active:opacity-72"
          data-part="quote"
          aria-expanded="false"
        >
          <img
            class="absolute inset-[-6%] -z-2 size-[112%] max-w-none object-cover [transition:transform_1.6s_cubic-bezier(0.2,0.7,0.2,1),filter_0.8s] [filter:blur(var(--b))] [button:hover_&]:transform-[scale(1.08)]"
            style="--b: 4px"
            src="https://okkernoot.dev/lib/media/scenes/haze-flower.jpg"
            alt=""
          >
          <span
            class="absolute left-5.5 top-5 flex items-center gap-2 text-[14px] opacity-0 transition-opacity duration-350 ease-[ease] before:size-[7px] before:rounded-full before:bg-white [.vol_&]:opacity-100"
          >Installer, Assen</span>
          <p
            class="absolute left-5.5 right-6 bottom-6 text-[20px]/[1.25] tracking-[-.02em] opacity-0 transition-opacity duration-350 ease-[ease] [.vol_&]:opacity-100"
          >“I fit four a day and never get a call back.”<small
              class="grid grid-rows-[0fr] text-[14px]/[1.45] tracking-normal text-[#ffffffd9] opacity-0 transition-all duration-450 ease-[cubic-bezier(0.2,0.8,0.2,1)] [[aria-expanded=true]_&]:grid-rows-[1fr] [[aria-expanded=true]_&]:opacity-100 [[aria-expanded=true]_&]:mt-3"
            >
              <i class="min-h-0 overflow-hidden not-italic">Jelle Postma has been fitting them in Drenthe since March.</i>
            </small></p>
        </button>
      </div>
    </section>
  `,
})
export class QuoteCards {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, queryAll }) => {
      const B = [...queryAll(".x-qc button")];
      const zo = new IntersectionObserver(
        (e) => e.forEach((x) => x.target.classList.toggle("vol", x.intersectionRatio > 0.96)),
        { root: query(".x-qc-r"), threshold: [0, 0.5, 0.96, 1] },
      );
      B.forEach((x) => zo.observe(x));
      B.forEach(
        (b) =>
          (b.onclick = () => {
            const o = b.getAttribute("aria-expanded") !== "true";
            B.forEach((x) => x.setAttribute("aria-expanded", o && x === b));
          }),
      );
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
