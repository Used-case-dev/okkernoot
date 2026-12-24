// @ts-nocheck
/* SiteFooter from Okkernoot, https://okkernoot.dev/lib/#/c/SiteFooter. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-site-footer",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "SiteFooter" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <footer
      class="x-sf w-full max-w-285 my-0 mx-auto px-9 pt-18 pb-8 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[760px]:px-5 max-[760px]:pt-11 max-[760px]:pb-6 [&_h3]:mx-0 [&_h3]:text-[15px]/[24px] [&_h3]:mt-0 [&_h3]:mb-3 [&_h3]:font-medium [&_h3]:tracking-[-.01em] [&_h3]:text-(--ink-strong) [&_ul]:p-0 [&_ul]:m-0 [&_ul]:gap-2 [&_ul]:grid [&_ul]:justify-items-start [&_ul]:list-none [&_a]:text-inherit [&_a]:no-underline [&_a]:transition-[color] [&_a]:duration-200 [&_a]:ease-[ease] [&_summary]:list-none min-[761px]:[&_summary]:pointer-events-none max-[760px]:[&_summary]:flex max-[760px]:[&_summary]:items-center max-[760px]:[&_summary]:justify-between max-[760px]:[&_summary]:cursor-pointer max-[760px]:[&_h3]:py-3 max-[760px]:[&_h3]:px-0 max-[760px]:[&&_h3]:m-0 max-[760px]:[&&_h3]:text-[17px] max-[760px]:[&&_ul]:gap-3 max-[760px]:[&&_ul]:pb-3.5 max-[760px]:[&_ul]:text-[16px] [&_summary::-webkit-details-marker]:hidden min-[761px]:[&_summary_svg]:hidden min-[761px]:[&_details::details-content]:[content-visibility:visible] min-[761px]:[&_details::details-content]:h-auto max-[760px]:[&_summary_svg]:w-5 max-[760px]:[&_summary_svg]:text-(--ink-faint) max-[760px]:[&_summary_svg]:transition-[transform] max-[760px]:[&_summary_svg]:duration-450 max-[760px]:[&_summary_svg]:ease-(--spring) [&_a:hover]:text-(--ink-strong) max-[760px]:[&_details[open]_summary_svg]:transform-[rotate(135deg)]"
      id="x-sf"
    >
      <div
        class="grid grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))] gap-8 max-[760px]:gap-0 max-[760px]:grid-cols-[minmax(0,1fr)]"
      >
        <p
          class="max-w-75 mx-0 -mt-1 mb-0 text-[27px]/[35px] font-normal tracking-[-.045em] text-(--ink-strong) text-balance max-[760px]:mb-7"
        >Rooms, hours and money of your studio in one place.</p>
      </div>
      <div
        class="x-sf-b flex items-center justify-between gap-5 mt-21 text-[14px] max-[760px]:mt-10 [&_a]:size-9.5 [&_a]:rounded-[12px] [&_a]:grid [&_a]:items-center [&_a]:justify-items-center [&&_a]:[transition:background-color_.2s,color_.2s,scale_.4s_var(--spring)] [&_i]:size-4.5 [&_i]:bg-current [&_i]:[-webkit-mask:var(--m)_center_/_contain_no-repeat] [&_i]:[mask:var(--m)_center_/_contain_no-repeat] [&_a:hover]:bg-(--surface-chip) [&_a:active]:scale-92"
      >
        <span>Halfway, 2026</span>
        <div class="flex gap-1 mr-[-9px]"></div>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-sf"), g = w.firstElementChild, s = w.querySelector(".x-sf-b div"), small = matchMedia("(max-width: 760px)");
      [["Product", ["Bookings", "Payments", "Classes", "What is new"]], ["For", ["Yoga", "Music lessons", "Workshops", "Gyms"]], ["Help", ["Questions", "Move from another app", "Talk to us"]], ["Halfway", ["Our story", "Prices", "Privacy", "Terms"]]].forEach(function (c) { var d = document.createElement("details"); d.innerHTML = '<summary data-part=question><h3>' + c[0] + '</h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><ul>' + c[1].map(function (x) { return '<li><a data-part=link href="#">' + x + "</a></li>"; }).join("") + "</ul>"; g.append(d); });
      [["instagram", "Instagram"], ["linkedin", "LinkedIn"], ["x", "X"], ["github", "GitHub"]].forEach(function (x) { s.innerHTML += '<a data-part=link href="#" aria-label="' + x[1] + '" title="' + x[1] + '"><i style="--m:url(https://okkernoot.dev/lib/media/brands/' + x[0] + '.svg)"></i></a>'; });
      function fit() { [].forEach.call(g.querySelectorAll("details"), function (d) { d.open = !small.matches; }); } fit(); small.addEventListener("change", fit);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
