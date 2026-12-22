// @ts-nocheck
/* Newsletter from Okkernoot, https://okkernoot.dev/lib/#/c/Newsletter. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-newsletter",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css", "./Newsletter.css"],
  template: `
    <div class="max-w-280 my-0 mx-auto py-14 px-8" style="padding-top: 32px; padding-bottom: 32px">
      <div
        class="flex flex-wrap items-center justify-between gap-7 p-8 rounded-(--radius-xl) bg-(--surface-sunk) [&_form]:gap-2 [&_form]:flex [&_form]:flex-1 [&_form]:min-w-65 [&_form]:max-w-105 [&_small]:text-[12.5px]/[16px] [&_small]:block [&_small]:mt-2 [&_small]:font-normal [&_small]:text-(--ink-muted) [&_small]:[font-feature-settings:normal] [&>div:first-child]:max-w-105"
      >
        <div>
          <div
            class="m-0 text-[28px]/[34px] font-normal tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
          >One mail a month</div>
          <p
            class="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            style="font-size: 14.5px; margin-top: 6px"
          >The new schedule, workshops and an exercise for at home.</p>
        </div>
        <div id="nw">
          <form>
            <input
              class="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-raised) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
              type="email"
              placeholder="you@example.com"
              aria-label="Mail address"
              autocomplete="email"
            >
            <button
              class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="submit"
            >Sign up</button>
          </form>
          <small>You can sign off below every mail.</small>
        </div>
      </div>
    </div>
  `,
})
export class Newsletter {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#nw");
      w.querySelector("form").addEventListener("submit", function (e) {
        e.preventDefault();
        var v = w.querySelector("input").value.trim();
        if (!/^\S+@\S+\.\S+$/.test(v)) {
          w.querySelector("small").textContent = "Enter a mail address, like name@example.com.";
          return;
        }
        w.innerHTML =
          '<div class="cf-h2 m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]" style="font-size:16px">Check your mail</div><small style="font-size:13.5px;line-height:20px">We sent a link to ' +
          v.replace(/</g, "") +
          ". Click it to confirm your sign-up.</small>";
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
