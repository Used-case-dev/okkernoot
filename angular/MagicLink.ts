// @ts-nocheck
/* MagicLink from Okkernoot, https://okkernoot.dev/lib/#/c/MagicLink. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-magic-link",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div class="flex flex-col gap-3.5 w-[min(380px,100%)] my-0 mx-auto py-14 px-6">
      <span
        class="grid items-center justify-items-center size-12 rounded-[14px] bg-(--surface-sunk) text-(--ink-strong) animate-[cf-pop-in_var(--dur-slow)_var(--ease-out)_backwards]"
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2.5"></rect>
          <path d="m4 7 8 6 8-6"></path>
        </svg>
      </span>
      <div
        class="m-0 font-normal tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[28px]/[32px] [&&]:text-[28px]/[34px]"
      >Check your mail</div>
      <p
        class="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin: 0"
      >We sent a link to <b style="color: var(--ink-strong); font-weight: 500">nora&#64;studionorth.com</b>. It works for 15 minutes.</p>
      <div class="flex flex-wrap gap-2 mt-1.5">
        <a
          class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          href="#"
          data-do="toast:Opens Gmail"
        ><img class="size-[15px]" src="https://okkernoot.dev/lib/media/brands/gmail.svg" alt="">Open Gmail</a>
        <button
          class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[13.5px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          type="button"
          id="mlr"
          disabled
        >Send again in 0:30</button>
      </div>
      <p
        class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin: 8px 0 0"
      >Wrong address? <a
          class="text-(--ink-strong) [text-decoration:underline] [text-underline-offset:3px] cursor-pointer [transition:text-decoration-color_var(--dur-fast)] [&&]:[text-decoration-color:color-mix(in_srgb,var(--ink-strong)_25%,transparent)] [&&]:hover:[text-decoration-color:var(--ink-strong)]"
          href="#"
          data-do="toast:Back to sign in"
        >Use another address</a></p>
    </div>
  `,
})
export class MagicLink {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, queryAll }) => {
      var r = query("#mlr"),
        n = 30;
      function tick() {
        n--;
        if (n <= 0) {
          r.disabled = false;
          r.textContent = "Send again";
          return;
        }
        r.textContent = "Send again in 0:" + String(n).padStart(2, "0");
        setTimeout(tick, 1000);
      }
      setTimeout(tick, 1000);
      r.onclick = function () {
        r.disabled = true;
        n = 30;
        r.textContent = "Sent";
        setTimeout(tick, 1000);
      };
      queryAll('a[href="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
        });
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
