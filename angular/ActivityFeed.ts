// @ts-nocheck
/* ActivityFeed from Okkernoot, https://okkernoot.dev/lib/#/c/ActivityFeed. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-activity-feed",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ActivityFeed" },
  styleUrls: ["./okkernoot.css", "./ActivityFeed.css"],
  template: `
    <div
      class="w-full max-w-150 my-0 mx-auto py-0 px-3.5 text-[15px]/[22px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_h3]:mx-0 [&_h3]:text-[14.5px]/[20px] [&_h3]:mt-4.5 [&_h3]:mb-0.5 [&_h3]:font-medium [&_h3]:text-(--ink-muted)"
      id="af"
    >
      <header class="flex items-center justify-between gap-3 mb-3">
        <h2 class="m-0 text-[32px]/[38px] font-normal tracking-[-.055em] text-(--ink-strong)">What happened</h2>
        <button
          data-part="everything"
          class="relative inline-flex items-center justify-center gap-[7px] h-8.5 py-0 px-[15px] rounded-full border-0 bg-(--surface-chip) font-medium text-(--ink-strong) whitespace-nowrap text-[13.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
          type="button"
          data-do="menu:Everything|Only people|Only money"
        >Everything</button>
      </header>
      <div data-l></div>
    </div>
  `,
})
export class ActivityFeed {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#af"),
        l = w.querySelector("[data-l]"),
        IC = {
          c: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6.500A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.500v7a2.5 2.5 0 0 1-2.5 2.500H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.500z"/></svg>',
          p: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="6" width="17" height="12.5" rx="2.5"/><path d="M3.5 10.500h17M7 15h3"/></svg>',
          i: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="m5 17 4.5-4 3 2.5 3-3 4 4"/></svg>',
          k: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg>',
          h: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19.500S4.5 15 4.5 9.700A4 4 0 0 1 12 7.500a4 4 0 0 1 7.5 2.200C19.5 15 12 19.5 12 19.500z"/></svg>',
        },
        A = [
          ["Today"],
          [
            "sanne",
            "i",
            "<b>Sanne</b> put three photos in <b>New menu</b>",
            "9:55",
            '<img class="p [.cf-act-i_&]:rounded-[20px] [.cf-act-i_&]:block [.cf-act-i_&]:w-47.5 [.cf-act-i_&]:h-31 [.cf-act-i_&]:mt-[9px] [.cf-act-i_&]:object-cover" src="https://okkernoot.dev/lib/media/photos/bread.jpg" alt="Bread">',
          ],
          [
            "david",
            "c",
            "<b>David</b> wrote about <b>Group prices</b>",
            "9:30",
            "<q>Six or more? The menu says from five.</q>",
          ],
          ["lina", "k", "<b>Lina</b> finished <b>Call the city</b>", "9:12"],
          ["Yesterday"],
          ["joris", "p", "<b>Joris</b> paid <b>$1,840</b> for the bike site", "17:20"],
          ["arjun", "h", "<b>Arjun</b> and two others like <b>Two rounds</b>", "15:04"],
        ],
        N = [
          ["emma", "p", "<b>Harbor Bikes</b> booked <b>two tables</b> for Friday", "Now"],
          ["lina", "c", "<b>Lina</b> answered <b>David</b>", "Now", "<q>From five. I will change it.</q>"],
        ];
      function row(a, n) {
        return a.length === 1
          ? "<h3>" + a[0] + "</h3>"
          : '<div class="cf-act-i grid grid-cols-[44px_minmax(0,1fr)_auto] items-start gap-3.5 my-0 -mx-3 p-3 rounded-[22px] transition-[background-color] duration-200 ease-[ease] [&_b]:font-medium [&_b]:text-(--ink-strong) [&_time]:text-[14px]/[22px] [&_time]:font-normal [&_q]:py-[11px] [&_q]:px-[15px] [&_q]:rounded-b-[20px] [&_q]:rounded-tl-[6px] [&_q]:rounded-tr-[20px] [&_q]:block [&_q]:mt-[7px] [&_q]:bg-(--surface-chip) [&_q]:text-(--ink-strong) [&_q]:[quotes:none] [&_q]:w-fit hover:bg-(--surface-sunk) [&.is-new]:animate-[cfActN_.7s_var(--ease-out)_both] motion-reduce:[&&.is-new]:animate-none' +
              (n ? " is-new" : "") +
              '"><span class="cf-face relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none [&_img]:[border-radius:inherit] [&_img]:object-cover [&_img]:block [&_i]:size-[26%] [&_i]:rounded-full [&_i]:absolute [&_i]:right-[2%] [&_i]:bottom-[2%] [&_i]:[background:var(--dot,#1f9d61)] [&_i]:shadow-[0_0_0_2.5px_var(--surface)] [&_img]:inset-0 [&_img]:size-full [&_img]:absolute [&_i_img]:static [.cf-act-i_&]:[--s:44px] [&_i.b]:size-[38%] [&_i.b]:right-[-8%] [&_i.b]:bottom-[-8%] [&_i.b]:bg-(--surface-raised) [&_i.b]:grid [&_i.b]:items-center [&_i.b]:justify-items-center [.cf-act-i_&_u]:size-[23px] [.cf-act-i_&_u]:rounded-full [.cf-act-i_&_u]:absolute [.cf-act-i_&_u]:right-[-5px] [.cf-act-i_&_u]:-bottom-1 [.cf-act-i_&_u]:bg-(--action) [.cf-act-i_&_u]:text-(--on-action) [.cf-act-i_&_u]:shadow-[0_0_0_3px_var(--surface)] [.cf-act-i_&_u]:grid [.cf-act-i_&_u]:items-center [.cf-act-i_&_u]:justify-items-center"><img src="https://okkernoot.dev/lib/media/photos/head-' +
              a[0] +
              '.jpg" alt=""><u>' +
              IC[a[1]] +
              "</u></span><div>" +
              a[2] +
              (a[4] || "") +
              "</div><time>" +
              a[3] +
              "</time></div>";
      }
      l.innerHTML = A.map(function (a) {
        return row(a);
      }).join("");
      var i = 0;
      (function go() {
        setTimeout(
          function () {
            if (i >= N.length || !w.isConnected) return;
            if (!document.hidden) {
              var d = document.createElement("div");
              d.innerHTML = row(N[i++], 1);
              l.firstElementChild.after(d.firstElementChild);
            }
            go();
          },
          i ? 5200 : 2600,
        );
      })();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
