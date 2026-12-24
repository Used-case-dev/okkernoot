// @ts-nocheck
/* Avatar from Okkernoot, https://okkernoot.dev/lib/#/c/Avatar. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-avatar",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Avatar" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid gap-8.5 w-[min(860px,100%)] my-0 mx-auto py-9 px-6 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
    >
      <div
        class="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-y-3.5 gap-x-6 max-[560px]:grid-cols-[1fr]"
      >Size <div class="flex flex-wrap items-center gap-3">
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 28px"
          >
            <img
              class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
              alt="Emma"
            >
          </span>
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 40px"
          >
            <img
              class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
              alt="Emma"
            >
          </span>
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 56px"
          >
            <img
              class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
              alt="Emma"
            >
          </span>
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 84px"
          >
            <img
              class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
              alt="Emma"
            >
          </span>
        </div></div>
      <div
        class="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-y-3.5 gap-x-6 max-[560px]:grid-cols-[1fr]"
      >Who <div class="flex flex-wrap items-center gap-3">
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 56px"
          >
            <img
              class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg"
              alt="Arjun"
            >
          </span>
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 56px"
            role="img"
            aria-label="Nora Klein"
          >NK</span>
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-[30%] bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 56px"
          >
            <img
              class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/art/dune.jpg"
              alt="Studio North"
            >
          </span>
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-[30%] bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 56px; background: #111113; color: #fff"
            role="img"
            aria-label="Harbor"
          >H</span>
        </div></div>
      <div
        class="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-y-3.5 gap-x-6 max-[560px]:grid-cols-[1fr]"
      >State <div class="flex flex-wrap items-center gap-3">
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 56px"
          ><img
              class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
              alt="Lina, online"
            ><i
              class="absolute right-[2%] bottom-[2%] size-[26%] rounded-full [background:var(--dot,#1f9d61)] shadow-[0_0_0_2.5px_var(--surface)]"
            ></i></span>
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 56px"
          ><img
              class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-david.jpg"
              alt="David, busy"
            ><i
              class="absolute right-[2%] bottom-[2%] size-[26%] rounded-full [background:var(--dot,#1f9d61)] shadow-[0_0_0_2.5px_var(--surface)]"
              style="--dot: var(--danger)"
            ></i></span>
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 56px"
          ><img
              class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
              alt="Sanne, from Slack"
            ><i
              class="absolute right-[-8%] bottom-[-8%] grid items-center justify-items-center size-[38%] rounded-full bg-(--surface-raised) shadow-[0_0_0_2.5px_var(--surface)]"
            >
              <img
                class="static inset-0 block size-[74%] rounded-none object-contain"
                src="https://okkernoot.dev/lib/media/brands-color/slack.svg"
                width="14"
                height="14"
                alt=""
              >
            </i></span>
          <span
            class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] shadow-[0_0_0_2.5px_var(--surface),0_0_0_3.5px_var(--ink-strong)] text-[length:calc(var(--s,48px)_*_.36)]/none"
            style="--s: 56px; margin-left: 6px"
          >
            <img
              class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-joris.jpg"
              alt="Joris, has a new story"
            >
          </span>
        </div></div>
      <div
        class="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-y-3.5 gap-x-6 max-[560px]:grid-cols-[1fr]"
      >Together <div class="flex flex-wrap items-center gap-3">
          <span class="cf-crowd flex" style="--s: 48px"><span
              class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] -ml-3 rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] shadow-[0_0_0_3px_var(--surface)] transition-[translate,margin] duration-450 ease-(--spring) text-[length:calc(var(--s,48px)_*_.36)]/none first:ml-0 [.cf-crowd:hover_&]:-ml-1 hover:[translate:0_-5px]"
            >
              <img
                class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt="Emma"
              >
            </span><span
              class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] -ml-3 rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] shadow-[0_0_0_3px_var(--surface)] transition-[translate,margin] duration-450 ease-(--spring) text-[length:calc(var(--s,48px)_*_.36)]/none first:ml-0 [.cf-crowd:hover_&]:-ml-1 hover:[translate:0_-5px]"
            >
              <img
                class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg"
                alt="Arjun"
              >
            </span><span
              class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] -ml-3 rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] shadow-[0_0_0_3px_var(--surface)] transition-[translate,margin] duration-450 ease-(--spring) text-[length:calc(var(--s,48px)_*_.36)]/none first:ml-0 [.cf-crowd:hover_&]:-ml-1 hover:[translate:0_-5px]"
            >
              <img
                class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
                alt="Lina"
              >
            </span><span
              class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] -ml-3 rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] shadow-[0_0_0_3px_var(--surface)] transition-[translate,margin] duration-450 ease-(--spring) text-[length:calc(var(--s,48px)_*_.36)]/none first:ml-0 [.cf-crowd:hover_&]:-ml-1 hover:[translate:0_-5px]"
            >
              <img
                class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-david.jpg"
                alt="David"
              >
            </span><span
              class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] -ml-3 rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] shadow-[0_0_0_3px_var(--surface)] transition-[translate,margin] duration-450 ease-(--spring) text-[length:calc(var(--s,48px)_*_.36)]/none first:ml-0 [.cf-crowd:hover_&]:-ml-1 hover:[translate:0_-5px]"
            >+8</span></span>
        </div></div>
    </div>
  `,
})
export class Avatar {}
