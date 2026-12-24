// @ts-nocheck
/* Notifications from Okkernoot, https://okkernoot.dev/lib/#/c/Notifications. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-notifications",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Notifications" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="cf-col flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
      style="gap: 0; width: 100%; max-width: 460px; margin: 0 auto; box-sizing: border-box"
    >
      <div style="display: flex; align-items: center; margin-bottom: 8px">
        <span
          class="m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
          style="margin-right: auto"
        >Notifications</span>
        <button
          data-part="mark-all-read"
          class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[13.5px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          style="height: 30px; font-size: 13px"
        >Mark all read</button>
      </div>
      <div
        data-part="message"
        class="flex items-start gap-3 my-0 -mx-2.5 py-3 px-2.5 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
      >
        <span class="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
          <img
            class="block size-full rounded-full object-cover"
            src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
            alt=""
          >
        </span>
        <div
          class="flex-1 min-w-0 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        ><b class="font-medium text-(--ink-strong)">Mila</b> commented on <b class="font-medium text-(--ink-strong)">Opening in March</b><time class="block mt-0.5 text-[12px] text-(--ink-faint)">2 hours ago</time></div>
        <span class="cf-unread flex-none size-1.5 mt-2 rounded-full bg-(--accent)"></span>
      </div>
      <div
        data-part="message"
        class="flex items-start gap-3 my-0 -mx-2.5 py-3 px-2.5 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
      >
        <img
          class="block flex-none mt-1.5 text-(--ink-strong) object-contain"
          src="https://okkernoot.dev/lib/media/brands-color/github.svg"
          alt=""
          width="20"
          height="20"
        >
        <div
          class="flex-1 min-w-0 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        ><b class="font-medium text-(--ink-strong)">GitHub</b>: pull request #42 was merged<time class="block mt-0.5 text-[12px] text-(--ink-faint)">4 hours ago</time></div>
        <span class="cf-unread flex-none size-1.5 mt-2 rounded-full bg-(--accent)"></span>
      </div>
      <div
        data-part="message"
        class="flex items-start gap-3 my-0 -mx-2.5 py-3 px-2.5 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
      >
        <img
          class="block flex-none mt-1.5 text-(--ink-strong) object-contain"
          src="https://okkernoot.dev/lib/media/brands-color/stripe.svg"
          alt=""
          width="20"
          height="20"
        >
        <div
          class="flex-1 min-w-0 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        ><b class="font-medium text-(--ink-strong)">Stripe</b>: new payment of $29<time class="block mt-0.5 text-[12px] text-(--ink-faint)">yesterday</time></div>
      </div>
      <div
        data-part="message"
        class="flex items-start gap-3 my-0 -mx-2.5 py-3 px-2.5 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
      >
        <span class="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
          <img
            class="block size-full rounded-full object-cover"
            src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
            alt=""
          >
        </span>
        <div
          class="flex-1 min-w-0 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        ><b class="font-medium text-(--ink-strong)">Studio</b> invited you to <b class="font-medium text-(--ink-strong)">Harbor Bikes</b><time class="block mt-0.5 text-[12px] text-(--ink-faint)">Nov 28</time></div>
      </div>
    </div>
  `,
})
export class Notifications {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, queryAll }) => {
      query(".cf-col .cf-btn").addEventListener("click", function () {
        queryAll(".cf-unread").forEach(function (u) {
          u.remove();
        });
        this.disabled = true;
        ContentFirst.toast("Mark all read");
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
