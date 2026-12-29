// @ts-nocheck
/* SidePanel from Okkernoot, https://okkernoot.dev/lib/#/c/SidePanel. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-side-panel",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "SidePanel" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="cf-sidepanel relative flex h-full overflow-hidden"
      id="sp"
      style="min-height: max(560px, 100vh)"
    >
      <div class="flex-1 min-w-0 py-6 px-8 overflow-auto max-[720px]:py-5 max-[720px]:px-4">
        <div style="display: flex; align-items: center; margin-bottom: 16px">
          <div
            class="m-0 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
            style="margin-right: auto"
          >Customers</div>
          <button
            data-part="add-customer"
            class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-do="toast:Opens a new customer"
          >Add customer</button>
        </div>
        <div class="[&>*+*]:shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden" id="spl"></div>
      </div>
      <div
        class="flex-none w-0 overflow-hidden bg-(--surface-raised) invisible shadow-[-1px_0_0_var(--line)] [transition:width_420ms_var(--ease-out),visibility_0s_420ms] max-[720px]:inset-y-0 max-[720px]:absolute max-[720px]:z-2 max-[720px]:right-0 max-[720px]:left-auto [.cf-sidepanel.is-open_&]:w-95 [.cf-sidepanel.is-open_&]:visible [.cf-sidepanel.is-open_&]:[transition-delay:0s] max-[720px]:[.cf-sidepanel.is-open_&&]:w-full"
        role="region"
        aria-label="Details"
      >
        <div
          class="w-95 h-full px-5 pt-4 pb-6 overflow-auto max-[720px]:w-[100vw] max-[720px]:max-w-full [.cf-sidepanel.is-open_&>*]:animate-[cf-in_420ms_var(--ease-out)_backwards]"
          id="spi"
        ></div>
      </div>
    </div>
  `,
})
export class SidePanel {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var D = [
          [
            "Light Room",
            "Utrecht",
            "head-sanne.jpg",
            "Active",
            "green",
            "$4,820",
            "March 2024",
            "148",
            "December invoice paid",
            "January schedule shared",
          ],
          [
            "Garden Works Hoorn",
            "Hoorn",
            "head-joris.jpg",
            "Active",
            "green",
            "$2,310",
            "June 2025",
            "61",
            "Offer for spring accepted",
            "New photos delivered",
          ],
          [
            "Smith Bakery",
            "Leiden",
            "head-david.jpg",
            "Waiting for payment",
            "orange",
            "$960",
            "October 2025",
            "22",
            "Reminder sent for November invoice",
            "Second reminder planned",
          ],
          [
            "Clay Atelier",
            "Haarlem",
            "head-lina.jpg",
            "Trial",
            "blue",
            "$0",
            "December 2026",
            "3",
            "Trial started",
            "First class booked",
          ],
          [
            "Jansen Bikes",
            "Zwolle",
            "head-emma.jpg",
            "Cancelled",
            "red",
            "$1,140",
            "January 2025",
            "40",
            "Subscription cancelled",
            "Last invoice paid",
          ],
        ],
        cur = 0;
      var L = query("#spl"),
        P = query("#spi"),
        S = query("#sp"),
        M = "https://okkernoot.dev/lib/media/photos/";
      var I = function (d) {
        return (
          '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          d +
          "</svg>"
        );
      };
      L.innerHTML = D.map(function (c, i) {
        return (
          '<button data-part=customer class="cf-rowbtn flex items-center gap-3 min-h-13 w-[calc(100%_+_16px)] my-0 -mx-2 p-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] text-left font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] [&>div]:flex-1 [&>div]:min-w-0 [&_b]:block [&_b]:font-medium [&_b]:text-(--ink-strong) [&_small]:text-[14px] [&_small]:text-(--ink-muted) active:opacity-72 hover:bg-(--surface-hover) aria-[current=true]:bg-(--surface-sunk)" type="button" data-i="' +
          i +
          '"><span class="cf-av relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip) [&_img]:size-full [&_img]:object-cover [&_img]:block [&_img]:rounded-full"><img src="' +
          M +
          c[2] +
          '" alt=""></span><div><b>' +
          c[0] +
          "</b><small>" +
          c[1] +
          '</small></div><span class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12px]/[16px] text-(--ink) font-medium whitespace-nowrap [font-feature-settings:normal] [&.cf-status--green]:[--c:var(--success)] [&.cf-status--orange]:[--c:var(--chart-mark)] [&.cf-status--red]:[--c:var(--danger)] [&.cf-status--blue]:[--c:var(--accent)] before:size-1.5 before:rounded-full before:[background:var(--c,var(--ink-faint))] cf-status--' +
          c[4] +
          '">' +
          c[3] +
          '</span><span class="cf-num tabular-nums [.cf-rowbtn_&]:text-[14px]/[20px] [.cf-rowbtn_&]:font-normal [.cf-rowbtn_&]:text-(--ink-strong) [.cf-rowbtn_&]:tabular-nums [.cf-rowbtn_&]:[font-feature-settings:normal]" style="width:76px;text-align:right">' +
          c[5] +
          "</span></button>"
        );
      }).join("");
      function show(i) {
        cur = (i + D.length) % D.length;
        var c = D[cur];
        L.querySelectorAll(".cf-rowbtn").forEach(function (r, k) {
          r.setAttribute("aria-current", k === cur);
        });
        S.classList.add("is-open");
        P.innerHTML =
          '<div class="cf-sidepanel-bar flex items-center gap-0.5 -mx-1.5 mt-0 mb-4 [&>span]:mr-auto"><span class="cf-meta text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]">' +
          (cur + 1) +
          " of " +
          D.length +
          '</span><button data-part=previous class="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] [&_kbd]:[font:inherit] [&_kbd]:opacity-60 [&_kbd]:ml-1.5 active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) max-[720px]:[.cf-sidepanel-bar_&]:size-11 focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden" type="button" data-tip="Previous" data-tip-side="bottom" aria-label="Previous" data-m="-1">' +
          I('<path d="m6 15 6-6 6 6"/>') +
          '</button><button data-part=next class="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] [&_kbd]:[font:inherit] [&_kbd]:opacity-60 [&_kbd]:ml-1.5 active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) max-[720px]:[.cf-sidepanel-bar_&]:size-11 focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden" type="button" data-tip="Next" data-tip-side="bottom" aria-label="Next" data-m="1">' +
          I('<path d="m6 9 6 6 6-6"/>') +
          '</button><button data-part=close class="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] [&_kbd]:[font:inherit] [&_kbd]:opacity-60 [&_kbd]:ml-1.5 active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) max-[720px]:[.cf-sidepanel-bar_&]:size-11 focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden" type="button" data-tip="Close" data-tip-side="bottom" data-tip-align="end" aria-label="Close" data-x>' +
          I('<path d="M6 6l12 12M18 6 6 18"/>') +
          "</button></div>" +
          '<div style="display:flex;align-items:center;gap:12px"><span class="cf-av relative flex-none block size-14 overflow-hidden rounded-full bg-(--surface-chip) [&_img]:size-full [&_img]:object-cover [&_img]:block [&_img]:rounded-full"><img src="' +
          M +
          c[2] +
          '" alt=""></span><div><div class="cf-h2 m-0 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]">' +
          c[0] +
          '</div><span class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12px]/[16px] text-(--ink) font-medium whitespace-nowrap [font-feature-settings:normal] [&.cf-status--green]:[--c:var(--success)] [&.cf-status--orange]:[--c:var(--chart-mark)] [&.cf-status--red]:[--c:var(--danger)] [&.cf-status--blue]:[--c:var(--accent)] before:size-1.5 before:rounded-full before:[background:var(--c,var(--ink-faint))] cf-status--' +
          c[4] +
          '" style="margin-top:4px">' +
          c[3] +
          "</span></div></div>" +
          '<dl class="cf-kv grid grid-cols-[110px_1fr] gap-y-2 gap-x-3 mx-0 mt-4 mb-5 text-[14px]/[20px] font-normal [font-feature-settings:normal] [&_dt]:text-(--ink-muted) [&_dd]:m-0 [&_dd]:text-(--ink-strong) [&_dd]:min-w-0 [&_dd]:[overflow-wrap:anywhere]"><dt>City</dt><dd>' +
          c[1] +
          "</dd><dt>Customer since</dt><dd>" +
          c[6] +
          "</dd><dt>Revenue</dt><dd>" +
          c[5] +
          "</dd><dt>Classes</dt><dd>" +
          c[7] +
          "</dd></dl>" +
          '<div class="cf-meta text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]" style="margin-bottom:6px">Latest</div><div class="cf-tl relative pl-8 before:inset-y-2.5 before:absolute before:left-[7px] before:w-px before:[background:var(--line)]" style="margin-bottom:22px"><div data-part=event class="cf-tl-item relative flex items-center gap-3 w-fit max-w-[calc(100%_+_8px)] -ml-2 p-2 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:bg-(--ink-faint) before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] [&_time]:text-[12px]/[16px] [&_time]:ml-1 [&_time]:font-normal [&_time]:text-(--ink-faint) [&_time]:tabular-nums [&_time]:[font-feature-settings:normal] hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)] [&.on]:before:bg-(--ink-strong) [&.on]:before:transform-[scale(1.5)]">' +
          c[8] +
          '<time>yesterday</time></div><div data-part=event class="cf-tl-item relative flex items-center gap-3 w-fit max-w-[calc(100%_+_8px)] -ml-2 p-2 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:bg-(--ink-faint) before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] [&_time]:text-[12px]/[16px] [&_time]:ml-1 [&_time]:font-normal [&_time]:text-(--ink-faint) [&_time]:tabular-nums [&_time]:[font-feature-settings:normal] hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)] [&.on]:before:bg-(--ink-strong) [&.on]:before:transform-[scale(1.5)]">' +
          c[9] +
          "<time>3 days</time></div></div>" +
          '<div style="display:flex;gap:8px"><button data-part=make-invoice class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button" data-do="busy:Draft ready">Make invoice</button><button data-part=send-mail class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[14px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button" data-do="toast:Opens a new mail">Send mail</button></div>';
      }
      L.addEventListener("click", function (e) {
        var r = e.target.closest(".cf-rowbtn");
        if (r) show(+r.dataset.i);
      });
      P.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.m) {
          show(cur + +b.dataset.m);
          P.querySelector('[data-m="' + b.dataset.m + '"]').focus();
        }
        if (b.hasAttribute("data-x")) close();
      });
      /* Closing puts you back on the row you came from. */
      function close() {
        if (!S.classList.contains("is-open")) return;
        S.classList.remove("is-open");
        L.querySelectorAll(".cf-rowbtn").forEach(function (r, k) {
          r.setAttribute("aria-current", false);
          if (k === cur) r.focus({ preventScroll: true });
        });
      }
      onPage(document, "keydown", function (e) {
        if (e.key === "Escape") close();
      });
      /* On a phone you start with the list, because the panel covers it. */
      if (matchMedia("(min-width: 721px)").matches) show(0);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
