// @ts-nocheck
/* ContactSection from Okkernoot, https://okkernoot.dev/lib/#/c/ContactSection. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-contact-section",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css", "./ContactSection.css"],
  template: `
    <div class="max-w-280 my-0 mx-auto py-14 px-8">
      <div
        class="grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] gap-12 max-[760px]:gap-7 max-[760px]:grid-cols-[1fr] [&_form]:gap-3.5 [&_form]:flex [&_form]:flex-col"
      >
        <div>
          <div
            class="m-0 text-[40px]/[44px] font-normal tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[28px]/[32px]"
            style="font-size: 34px; line-height: 40px"
          >Talk to us</div>
          <div class="cf-contact-ways flex flex-col gap-0.5 mt-5.5">
            <a
              class="flex items-center gap-3 min-h-12 text-[15px]/[22px] text-(--ink-strong) no-underline font-normal [font-feature-settings:normal]"
              href="#"
            ><svg
                class="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2.5"></rect>
                <path d="m4 7 8 6 8-6"></path>
              </svg><span>hello&#64;lightroom.com<small class="block text-[13px]/[18px] text-(--ink-muted)">Answer within one working day</small></span></a>
            <a
              class="flex items-center gap-3 min-h-12 text-[15px]/[22px] text-(--ink-strong) no-underline font-normal [font-feature-settings:normal] shadow-[0_-1px_0_var(--line)]"
              href="#"
            ><svg
                class="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
                ></path>
              </svg><span>030 123 45 67<small class="block text-[13px]/[18px] text-(--ink-muted)">Mon to Fri, 09:00 to 17:00</small></span></a>
            <a
              class="flex items-center gap-3 min-h-12 text-[15px]/[22px] text-(--ink-strong) no-underline font-normal [font-feature-settings:normal] shadow-[0_-1px_0_var(--line)]"
              href="#"
            ><svg
                class="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"></path>
                <circle cx="12" cy="9.5" r="2.5"></circle>
              </svg><span>Oudegracht 112, Utrecht<small class="block text-[13px]/[18px] text-(--ink-muted)">Five minutes from Utrecht Central</small></span></a>
          </div>
        </div>
        <div id="cs">
          <form>
            <div class="flex flex-col gap-1.5 [&[hidden]]:hidden"><label
                class="text-[13px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                for="csn"
              >Name</label><input
                class="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
                id="csn"
                autocomplete="name"
              ></div>
            <div class="flex flex-col gap-1.5 [&[hidden]]:hidden">
              <label
                class="text-[13px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                for="cse"
              >Mail</label>
              <input
                class="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
                id="cse"
                type="email"
                autocomplete="email"
              >
            </div>
            <div class="flex flex-col gap-1.5 [&[hidden]]:hidden">
              <label
                class="text-[13px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                for="csm"
              >Message</label>
              <textarea
                class="block w-full min-h-24 py-2.5 px-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[22px] font-normal text-(--ink) resize-y outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
                id="csm"
                rows="4"
              ></textarea>
            </div>
            <div>
              <button
                class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                type="submit"
              >Send message</button>
            </div>
            <small
              class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              id="csx"
              style="min-height: 18px"
            ></small>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class ContactSection {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, queryAll }) => {
      queryAll(".cf-contact-ways a").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
        });
      });
      var w = query("#cs"),
        f = w.querySelector("form");
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var n = query("#csn").value.trim(),
          m = query("#cse").value.trim(),
          x = query("#csx");
        if (!n || !/^\S+@\S+\.\S+$/.test(m)) {
          x.textContent = !n ? "Enter your name." : "Enter a mail address, like name@example.com.";
          return;
        }
        w.innerHTML =
          '<div class="cf-contact-ok p-6 rounded-(--radius-xl) bg-(--surface-sunk) animate-[cf-thanks-in_420ms_var(--ease-out)_backwards]"><div class="cf-h2 m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]">Thank you, ' +
          n.split(" ")[0].replace(/</g, "") +
          '.</div><p class="cf-sub m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]" style="font-size:14px;margin:6px 0 0">Sanne reads your message and mails you back before 17:00 tomorrow at ' +
          m.replace(/</g, "") +
          ".</p></div>";
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
