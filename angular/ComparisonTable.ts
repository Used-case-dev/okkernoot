// @ts-nocheck
/* ComparisonTable from Okkernoot, https://okkernoot.dev/lib/#/c/ComparisonTable. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-comparison-table",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ComparisonTable" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="cf-versus w-[min(1080px,100%)] my-0 mx-auto [&_th]:p-3.5 [&_th]:text-left [&_th]:align-top [&_th]:font-normal [&_td]:p-3.5 [&_td]:text-left [&_td]:align-top [&_td]:font-normal [&_td]:relative [&_thead_th]:px-3.5 [&_thead_th]:text-[15px]/[20px] [&_thead_th]:pt-5 [&_thead_th]:pb-4.5 [&_thead_th]:font-medium [&_thead_th]:tracking-[-.01em] [&_thead_th]:text-(--ink-strong) [&_thead_th]:[font-feature-settings:normal] [&_thead_span]:gap-[9px] [&_thead_span]:flex [&_thead_span]:items-center [&_thead_i]:size-5.5 [&_thead_i]:rounded-[7px] [&_thead_i]:text-[12px]/none [&_thead_i]:grid [&_thead_i]:items-center [&_thead_i]:justify-items-center [&_thead_i]:bg-(--surface-chip) [&_thead_i]:font-medium [&_thead_i]:[font-feature-settings:normal] [&_thead_i]:not-italic [&_tr>:first-child]:w-40 [&_tr>:first-child]:text-(--ink-muted) [&_tr>:first-child]:text-[13.5px] max-[760px]:[&_tr>:first-child]:sticky max-[760px]:[&_tr>:first-child]:left-0 max-[760px]:[&_tr>:first-child]:z-1 max-[760px]:[&&_tr>:first-child]:w-28 max-[760px]:[&_tr>:first-child]:bg-(--surface) [&_tbody_tr:nth-child(even)>*]:bg-[color-mix(in_srgb,var(--ink)_2.6%,transparent)] [&_tbody_tr:nth-child(even)>:first-child]:rounded-l-[12px] [&_tbody_tr:nth-child(even)>:first-child]:rounded-r-none [&_tbody_tr:nth-child(even)>:last-child]:rounded-l-none [&_tbody_tr:nth-child(even)>:last-child]:rounded-r-[12px] max-[760px]:[&&_tbody_tr:nth-child(even)>:first-child]:bg-[color-mix(in_srgb,var(--ink)_2.6%,var(--surface))]"
      style="padding: 44px 20px"
    >
      <h2
        class="m-0 text-center font-normal tracking-[-.042em] text-(--ink-strong) [font-feature-settings:normal] text-[length:clamp(28px,5vw,40px)]/[1.1]"
      >How we compare</h2>
      <p
        class="max-w-130 mx-auto mt-3 mb-0 text-[16px]/[24px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal]"
      >What each is good at, and where to watch out.</p>
      <div
        class="mt-9 overflow-x-auto [overscroll-behavior-x:contain] [scrollbar-width:none] outline-none [&::-webkit-scrollbar]:hidden"
        tabindex="0"
        role="region"
        aria-label="Comparison with other tools"
      >
        <table
          class="w-full min-w-225 border-separate text-[14px]/[21px] font-normal text-(--ink-muted) [border-spacing:0] [table-layout:fixed] [font-feature-settings:normal] max-[760px]:min-w-205"
          id="vt"
        ></table>
      </div>
      <p
        class="max-w-140 mx-auto mt-5.5 mb-0 text-[12.5px]/[19px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal]"
      >Example names and prices. Put the month you checked the prices here, and link to the page you got them from.</p>
    </section>
  `,
})
export class ComparisonTable {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var Y =
          '<span class="y [.cf-versus_&]:text-(--ink-strong)"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg><span class="cf-vh absolute size-px overflow-hidden [clip-path:inset(50%)]">Yes</span></span>',
        N =
          '<span class="n [.cf-versus_&]:text-(--ink-faint)"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg><span class="cf-vh absolute size-px overflow-hidden [clip-path:inset(50%)]">No</span></span>',
        H = ["Studio North", "Boardly", "Planwise", "Gridhub"],
        R = [
          [
            "Built for",
            "Small studios that plan and bill",
            "Teams with a whiteboard",
            "Freelancers with many projects",
            "Agencies from 50 people",
          ],
          ["Price", "Free, or $12 a month", "$8 per person a month", "$19 a month", "From $400 a month"],
          ["Free start", "Yes, without a card", "3 boards", "14 days", "On request"],
          ["Planning and invoices together", 1, 0, 1, 1],
          ["Works with your own AI", 1, 1, 0, 0],
          ["Works offline", 1, 0, 0, 1],
          ["One price for everyone", 1, 0, 1, 1],
          [
            "Good at",
            "Everything for one studio in one place, ready in ten minutes.",
            "Thinking together on a large board.",
            "Tracking hours per project.",
            "Rights and roles for large teams.",
          ],
          [
            "Watch out",
            "New, and made for up to 20 people.",
            "No planning and no invoices.",
            "Dated on a phone.",
            "You need training to begin.",
          ],
        ],
        t = query("#vt");
      t.innerHTML =
        '<thead><tr><th scope="col"><span class="cf-vh absolute size-px overflow-hidden [clip-path:inset(50%)]">Tool</span></th>' +
        H.map(function (h, i) {
          return '<th scope="col"' + (i ? "" : ' class="me [.cf-versus_&]:bg-(--surface-raised) [.cf-versus_&]:text-(--ink) [.cf-versus_thead_&]:rounded-t-[20px] [.cf-versus_thead_&]:rounded-b-none [.cf-versus_thead_&_i]:bg-(--action) [.cf-versus_thead_&_i]:text-(--on-action) [.cf-versus_tbody_tr:nth-child(even)>&]:bg-(--surface-raised) [.cf-versus_tbody_tr:nth-child(even)>&]:text-(--ink) [.cf-versus_tbody_tr:last-child_&]:rounded-t-none [.cf-versus_tbody_tr:last-child_&]:rounded-b-[20px]"') + "><span><i>" + h[0] + "</i>" + h + "</span></th>";
        }).join("") +
        "</tr></thead><tbody>" +
        R.map(function (r) {
          return (
            '<tr><th scope="row">' +
            r[0] +
            "</th>" +
            r
              .slice(1)
              .map(function (v, i) {
                return "<td" + (i ? "" : ' class="me [.cf-versus_&]:bg-(--surface-raised) [.cf-versus_&]:text-(--ink) [.cf-versus_thead_&]:rounded-t-[20px] [.cf-versus_thead_&]:rounded-b-none [.cf-versus_thead_&_i]:bg-(--action) [.cf-versus_thead_&_i]:text-(--on-action) [.cf-versus_tbody_tr:nth-child(even)>&]:bg-(--surface-raised) [.cf-versus_tbody_tr:nth-child(even)>&]:text-(--ink) [.cf-versus_tbody_tr:last-child_&]:rounded-t-none [.cf-versus_tbody_tr:last-child_&]:rounded-b-[20px]"') + ">" + (v === 1 ? Y : v === 0 ? N : v) + "</td>";
              })
              .join("") +
            "</tr>"
          );
        }).join("") +
        "</tbody>";
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
