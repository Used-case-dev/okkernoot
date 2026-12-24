// @ts-nocheck
/* Profile from Okkernoot, https://okkernoot.dev/lib/#/c/Profile. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-profile",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Profile" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-pf w-full max-w-105 my-0 mx-auto py-8 px-5 text-[14.5px]/[21px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&>div]:py-2.5 [&>div]:px-3.5 [&>div]:rounded-[30px] [&>div]:relative [&>div]:cursor-pointer [&>div]:[transition:background-color_.35s,padding_.55s_var(--spring)] [&_b]:text-[16px]/[22px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.018em] [&_b]:text-(--ink-strong) [&_b]:transition-[font-size,line-height] [&_b]:duration-500 [&_b]:ease-(--spring) [&>.on]:p-5 [&>.on]:bg-(--surface-raised) [&>.on]:shadow-(--shadow-pop) [&>.on]:cursor-default [&>div:hover:not(.on)]:bg-(--surface-chip) motion-reduce:[&_*]:transition-none!"
      id="x-pf"
    ></div>
  `,
})
export class Profile {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
      var w = query("#x-pf"), I = ['<svg viewBox="0 0 24 24"><path d="M6 4.500h2.600l1.400 4-2 1.600a12 12 0 0 0 5.900 5.900l1.600-2 4 1.400V18a2 2 0 0 1-2.200 2A15.500 15.500 0 0 1 4 6.700 2 2 0 0 1 6 4.500Z"/></svg>', '<svg viewBox="0 0 24 24"><rect x="4" y="5.500" width="16" height="14.500" rx="4"/><path d="M8.500 3.500v4M15.500 3.500v4M4 10.500h16"/></svg>'];
      [["emma", "Emma Hall", "Bakes, here until one", "Started in 2019 with croissants and never stopped. Ask her about the oven, not about Excel.", "#3a9a63"], ["arjun", "Arjun Rao", "At the counter", "Knows every customer by name and by order. Speaks four languages, five on Saturday.", "#3a9a63"], ["noa", "Noa Berg", "Back on Monday", "Makes the schedule. Wants to know before Wednesday when you are away.", "var(--ink-faint)"], ["willem", "Will Stone", "On the road, slow to answer", "Drives the van and puts the flowers in the vase. Calls back at the next traffic light.", "#e0a030"]].forEach(function (p, i) { var d = document.createElement("div"); if (i === 0) showAs(d, "on", "on", "[&.on_b]:text-[21px]/[29px] [&.on_b]:tracking-[-.032em]"); d.innerHTML = '<button data-part=person class="x-pf-r grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3.5 w-full p-0 border-0 bg-transparent bg-none text-inherit text-left [font:inherit] cursor-[inherit] [&>img]:size-11 [&>img]:rounded-[22px] [&>img]:object-cover [&>img]:transition-[width,height,border-radius] [&>img]:duration-600 [&>img]:ease-(--spring) [&_i]:size-[9px] [&_i]:rounded-full [&_i]:mr-1.5 [&_i]:[background:var(--c)] focus-visible:rounded-[22px] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:6px] [.on_&>img]:size-23 [.on_&>img]:rounded-[28px]" type="button" aria-expanded="' + !i + '"><img src="https://okkernoot.dev/lib/media/photos/head-' + p[0] + '.jpg" alt=""><span><b>' + p[1] + "</b>" + p[2] + '</span><i style="--c:' + p[4] + '"></i></button><div class="x-pf-m grid grid-rows-[0fr] transition-[grid-template-rows] duration-600 ease-(--spring) [&>div]:overflow-hidden [&_p]:px-0.5 [&_p]:m-0 [&_p]:text-[15.5px]/[24px] [&_p]:pt-4 [&_p]:pb-0 [&_p]:text-(--ink) [.on>&]:grid-rows-[1fr]"><div><p>' + p[3] + '</p><div class="x-pf-a flex items-center gap-1.5 px-0 pt-4 pb-px [&_svg]:size-5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.6] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round] [&_button:not(.cf-b)]:p-0 [&_button:not(.cf-b)]:size-10.5 [&_button:not(.cf-b)]:rounded-[14px] [&_button:not(.cf-b)]:border-0 [&_button:not(.cf-b)]:bg-transparent [&_button:not(.cf-b)]:bg-none [&_button:not(.cf-b)]:text-(--ink-strong) [&_button:not(.cf-b)]:grid [&_button:not(.cf-b)]:items-center [&_button:not(.cf-b)]:justify-items-center [&_button:not(.cf-b)]:cursor-pointer [&_button:not(.cf-b)]:[transition:background-color_.2s,scale_.4s_var(--spring)] [&_button:active]:scale-93 [&_button:not(.cf-b):hover]:bg-(--surface-chip)"><button data-part=write class="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [.x-pf-a_&]:py-0 [.x-pf-a_&]:px-4.5 [.x-pf-a_&]:rounded-[14px] [.x-pf-a_&]:h-10.5 [.x-pf-a_&]:mr-auto [&.is-busy]:text-transparent!" type="button">Write ' + p[1].split(" ")[0] + '</button><button data-part=call type="button" title="Call" aria-label="Call">' + I[0] + '</button><button data-part=plan-something type="button" title="Plan something" aria-label="Plan something">' + I[1] + "</button></div></div></div>"; d.firstChild.onclick = function () { var o = !d.classList.contains("on"); [].forEach.call(w.children, function (k) { var y = o && k === d; k.classList.toggle("on", y); k.firstChild.setAttribute("aria-expanded", y); k.querySelectorAll(".x-pf-a button").forEach(function (b) { b.tabIndex = y ? 0 : -1; }); }); }; d.querySelectorAll(".x-pf-a button").forEach(function (b) { b.tabIndex = i ? -1 : 0; }); w.append(d); });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
