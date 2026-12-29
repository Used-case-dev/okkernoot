// @ts-nocheck
/* DeployList from Okkernoot, https://okkernoot.dev/lib/#/c/DeployList. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-deploy-list",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "DeployList" },
  styleUrls: ["./okkernoot.css", "./DeployList.css"],
  template: `
    <div style="padding: 20px 28px; width: 100%; max-width: 640px; margin: 0 auto; box-sizing: border-box">
      <div style="display: flex; align-items: center; margin-bottom: 6px">
        <h2
          class="m-0 text-[20px]/[28px] font-medium font-(family-name:--font-sans) tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
          style="margin-right: auto"
        >Deploys</h2>
        <div
          class="cf-seg relative inline-flex justify-self-start w-fit p-1 rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:font-(family-name:--font-sans) [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button:active]:scale-97 [&_button[aria-pressed=true]]:text-(--accent-ink)"
          role="group"
        >
          <button data-part="production" aria-pressed="true">Production</button>
          <button data-part="preview" aria-pressed="false">Preview</button>
        </div>
      </div>
      <div class="[&>*+*]:shadow-[0_-1px_0_var(--line)]">
        <div
          class="grid grid-cols-[92px_minmax(0,1fr)_auto] items-center gap-3 min-h-13 py-2 px-0 max-[480px]:gap-2 max-[480px]:grid-cols-[78px_minmax(0,1fr)_auto]"
        >
          <span
            class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-green-bg) text-[12px]/[16px] font-medium font-(family-name:--font-sans) whitespace-nowrap text-(--tag-gray-ink) [font-feature-settings:normal] [--dot:var(--tag-green-ink)] before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
          >Ready</span>
          <div class="min-w-0">
            <div
              class="overflow-hidden text-ellipsis whitespace-nowrap first:overflow-hidden first:text-[14px]/[20px] first:font-normal first:font-(family-name:--font-sans) first:text-(--ink-strong) first:text-ellipsis first:whitespace-nowrap"
            >Sign in animation and onboarding</div>
            <div
              class="overflow-hidden text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) text-ellipsis whitespace-nowrap [font-feature-settings:normal] first:overflow-hidden first:text-[14px]/[20px] first:font-normal first:font-(family-name:--font-sans) first:text-(--ink-strong) first:text-ellipsis first:whitespace-nowrap"
            >a1f3c9e · main</div>
          </div>
          <span
            class="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal] max-[480px]:text-[12px]"
          >2 min</span>
        </div>
        <div
          class="grid grid-cols-[92px_minmax(0,1fr)_auto] items-center gap-3 min-h-13 py-2 px-0 max-[480px]:gap-2 max-[480px]:grid-cols-[78px_minmax(0,1fr)_auto]"
        >
          <span
            class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-orange-bg) text-[12px]/[16px] font-medium font-(family-name:--font-sans) whitespace-nowrap text-(--tag-gray-ink) [font-feature-settings:normal] [--dot:var(--tag-orange-ink)] before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
          >Building</span>
          <div class="min-w-0">
            <div
              class="overflow-hidden text-ellipsis whitespace-nowrap first:overflow-hidden first:text-[14px]/[20px] first:font-normal first:font-(family-name:--font-sans) first:text-(--ink-strong) first:text-ellipsis first:whitespace-nowrap"
            >Calendar: week view</div>
            <div
              class="overflow-hidden text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) text-ellipsis whitespace-nowrap [font-feature-settings:normal] first:overflow-hidden first:text-[14px]/[20px] first:font-normal first:font-(family-name:--font-sans) first:text-(--ink-strong) first:text-ellipsis first:whitespace-nowrap"
            >7bd20f4 · feat/calendar</div>
          </div>
          <span
            class="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal] max-[480px]:text-[12px]"
          >now</span>
        </div>
        <div
          class="grid grid-cols-[92px_minmax(0,1fr)_auto] items-center gap-3 min-h-13 py-2 px-0 max-[480px]:gap-2 max-[480px]:grid-cols-[78px_minmax(0,1fr)_auto]"
        >
          <span
            class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-red-bg) text-[12px]/[16px] font-medium font-(family-name:--font-sans) whitespace-nowrap text-(--tag-gray-ink) [font-feature-settings:normal] [--dot:var(--tag-red-ink)] before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
          >Failed</span>
          <div class="min-w-0">
            <div
              class="overflow-hidden text-ellipsis whitespace-nowrap first:overflow-hidden first:text-[14px]/[20px] first:font-normal first:font-(family-name:--font-sans) first:text-(--ink-strong) first:text-ellipsis first:whitespace-nowrap"
            >Update tokens</div>
            <div
              class="overflow-hidden text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) text-ellipsis whitespace-nowrap [font-feature-settings:normal] first:overflow-hidden first:text-[14px]/[20px] first:font-normal first:font-(family-name:--font-sans) first:text-(--ink-strong) first:text-ellipsis first:whitespace-nowrap"
            >c09e11a · fix/tokens</div>
          </div>
          <span
            class="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal] max-[480px]:text-[12px]"
          >1 hour</span>
        </div>
        <div
          class="grid grid-cols-[92px_minmax(0,1fr)_auto] items-center gap-3 min-h-13 py-2 px-0 max-[480px]:gap-2 max-[480px]:grid-cols-[78px_minmax(0,1fr)_auto]"
        >
          <span
            class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-green-bg) text-[12px]/[16px] font-medium font-(family-name:--font-sans) whitespace-nowrap text-(--tag-gray-ink) [font-feature-settings:normal] [--dot:var(--tag-green-ink)] before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
          >Ready</span>
          <div class="min-w-0">
            <div
              class="overflow-hidden text-ellipsis whitespace-nowrap first:overflow-hidden first:text-[14px]/[20px] first:font-normal first:font-(family-name:--font-sans) first:text-(--ink-strong) first:text-ellipsis first:whitespace-nowrap"
            >Toast when archiving</div>
            <div
              class="overflow-hidden text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) text-ellipsis whitespace-nowrap [font-feature-settings:normal] first:overflow-hidden first:text-[14px]/[20px] first:font-normal first:font-(family-name:--font-sans) first:text-(--ink-strong) first:text-ellipsis first:whitespace-nowrap"
            >5e88b30 · main</div>
          </div>
          <span
            class="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal] max-[480px]:text-[12px]"
          >yesterday</span>
        </div>
      </div>
      <div
        class="text-[14px]/[20px] font-normal font-(family-name:--font-sans) tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin-top: 22px"
      >API key</div>
      <div class="flex items-center gap-2 py-3 px-0 max-[480px]:flex-wrap">
        <code
          class="text-[14px]/[20px] font-normal font-(family-name:--font-mono) text-(--ink-strong) [font-feature-settings:normal]"
        >sk_live_••••••••••••3f9a</code>
        <button
          data-part="copy"
          class="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
          data-tip="Copy"
          aria-label="Copy"
          data-do="copy:code"
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
          </svg>
        </button>
        <span
          class="text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal] max-[480px]:w-full max-[480px]:ml-0!"
          style="margin-left: auto"
        >Made on November 12</span>
      </div>
    </div>
  `,
})
export class DeployList {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ queryAll }) => {
      queryAll(".cf-seg").forEach(function (seg) {
        var pill = document.createElement("span");
        pill.className = "absolute inset-y-[3px] inset-x-0 rounded-(--radius-pill) bg-(--surface-raised) [clip-path:inset(0_var(--pil-r)_0_var(--pil-l)_round_var(--radius-pill))] [transition:--pil-l_320ms_var(--ease-out),--pil-r_240ms_var(--ease-out)] [&&]:shadow-none [[data-theme=dark]_&]:bg-[#3a3a41] motion-reduce:transition-none!";
        seg.prepend(pill);
        var last = null;
        function place(anim) {
          var on = seg.querySelector('[aria-pressed="true"]');
          if (!on) return;
          var L = on.offsetLeft,
            R = seg.clientWidth - on.offsetLeft - on.offsetWidth;
          if (anim && last !== null && L !== last) {
            var lead = "240ms var(--ease-out)",
              trail = "400ms var(--ease-out) 50ms";
            pill.style.transition =
              L > last ? "--pil-r " + lead + ", --pil-l " + trail : "--pil-l " + lead + ", --pil-r " + trail;
          } else {
            pill.style.transition = "none";
          }
          pill.style.setProperty("--pil-l", L + "px");
          pill.style.setProperty("--pil-r", R + "px");
          last = L;
        }
        seg.addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          seg.querySelectorAll("button").forEach(function (x) {
            x.setAttribute("aria-pressed", x === b);
          });
          place(true);
        });
        (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
          place(false);
        });
        place(false);
        try {
          new ResizeObserver(function () {
            place(false);
          }).observe(seg);
        } catch (e) {}
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
