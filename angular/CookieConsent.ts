// @ts-nocheck
/* CookieConsent from Okkernoot, https://okkernoot.dev/lib/#/c/CookieConsent. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-cookie-consent",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      style="position: relative; min-height: max(440px, 100vh); background: var(--surface-sunk); overflow: hidden"
    >
      <div style="padding: 28px 32px; max-width: 560px">
        <div
          class="m-0 text-[40px]/[44px] font-normal tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[28px]/[32px]"
          style="font-size: 34px; line-height: 38px"
        >Yoga on the Oudegracht</div>
        <p
          class="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          style="margin-top: 8px"
        >Small classes, every day from 07:00 to 21:00.</p>
      </div>
      <div
        class="cf-cookie absolute left-5 bottom-5 w-[min(380px,calc(100%_-_40px))] p-4.5 rounded-(--radius-lg) bg-(--surface-raised) text-[13.5px]/[20px] font-normal text-(--ink-muted) shadow-(--shadow-pop) animate-[cf-toast-in_var(--dur-slow)_var(--ease-out)_backwards] [font-feature-settings:normal] [&.is-gone]:animate-[cf-row-out_300ms_var(--ease-out)_forwards]"
        id="ck"
        role="dialog"
        aria-label="Cookies"
      ><b class="block mb-1 text-[14px]/[20px] font-medium text-(--ink-strong)">Cookies</b>Necessary cookies make the site work. If you agree, we also measure how the site is used. <div class="cf-cookie-set flex flex-col gap-0.5 mt-3 [&[hidden]]:hidden" hidden>
          <div class="flex items-center gap-3 min-h-11">
            <span class="flex-1 text-(--ink-strong)">Necessary<small class="block text-(--ink-faint) text-[12.5px]">Signing in and your bag</small></span>
            <span class="flex-1 text-[13px]/[18px] font-normal text-(--ink-strong)">Always on</span>
          </div>
          <div class="flex items-center gap-3 min-h-11 shadow-[0_-1px_0_var(--line)]">
            <span class="flex-1 text-(--ink-strong)">Statistics<small class="block text-(--ink-faint) text-[12.5px]">Which pages are read</small></span>
            <button
              class="cf-toggle relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]"
              type="button"
              role="switch"
              aria-checked="false"
              aria-label="Statistics"
            ></button>
          </div>
          <div class="flex items-center gap-3 min-h-11 shadow-[0_-1px_0_var(--line)]">
            <span class="flex-1 text-(--ink-strong)">Marketing<small class="block text-(--ink-faint) text-[12.5px]">Ads that fit</small></span>
            <button
              class="cf-toggle relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]"
              type="button"
              role="switch"
              aria-checked="false"
              aria-label="Marketing"
            ></button>
          </div>
        </div><div class="cf-cookie-acts flex flex-wrap items-center gap-2 mt-3.5">
          <button
            class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-c="needed"
          >Only necessary</button>
          <button
            class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-c="all"
          >Allow all</button>
          <button
            class="cf-btn inline-flex items-center gap-(--space-2) h-auto ml-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[13.5px]/[20px] whitespace-nowrap no-underline font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-c="choose"
          >Choose</button>
        </div></div>
    </div>
  `,
})
export class CookieConsent {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var c = query("#ck"),
        set = c.querySelector(".cf-cookie-set"),
        acts = c.querySelector(".cf-cookie-acts");
      c.querySelectorAll(".cf-toggle").forEach(function (t) {
        t.onclick = function () {
          t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
        };
      });
      acts.addEventListener("click", function (e) {
        var b = e.target.closest("[data-c]");
        if (!b) return;
        var k = b.dataset.c;
        if (k === "choose") {
          ContentFirst.smooth(function () {
            set.hidden = false;
            b.dataset.c = "save";
            b.textContent = "Save my choice";
            b.className = "cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]";
            acts.querySelector("[data-c=all]").remove();
          }, ".cf-cookie, .cf-cookie .cf-btn");
          return;
        }
        var choice = {
          statistics:
            k === "all" || (k === "save" && c.querySelectorAll(".cf-toggle")[0].getAttribute("aria-checked") === "true"),
          marketing:
            k === "all" || (k === "save" && c.querySelectorAll(".cf-toggle")[1].getAttribute("aria-checked") === "true"),
        };
        try {
          localStorage.setItem("cf-cookies", JSON.stringify(choice));
        } catch (x) {}
        c.classList.add("is-gone");
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
