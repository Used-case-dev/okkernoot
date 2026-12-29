// @ts-nocheck
"use client";
/* EmojiOnboarding from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiOnboarding. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiOnboarding.css";

export function EmojiOnboarding() {
  const root = useRef(null);
  useEffect(() => mount(root.current, () => {
    function wireEmoji(root) {
      function busy(btn, then) {
        if (btn.dataset.busy) return;
        var html = btn.innerHTML,
          w = btn.offsetWidth;
        btn.dataset.busy = "1";
        btn.style.minWidth = w + "px";
        btn.innerHTML = '<span class="cf-spin size-3.5 rounded-full border border-solid border-t-current border-r-transparent border-b-current border-l-current animate-[cf-spin_.7s_linear_infinite]"></span>';
        setTimeout(function () {
          btn.innerHTML = html;
          btn.style.minWidth = "";
          delete btn.dataset.busy;
          then();
        }, 700);
      }
      function soft(change, els) {
        if (window.ContentFirst && window.ContentFirst.smooth) window.ContentFirst.smooth(change, els);
        else change();
      }
      function go(btn) {
        var card = btn.closest("[data-em-state]");
        function swap() {
          card.setAttribute("data-em-state", btn.dataset.emTo);
          var next = null,
            back = btn.closest("[data-when]");
          card.querySelectorAll("[data-when]").forEach(function (x) {
            x.hidden = x.dataset.when !== btn.dataset.emTo;
            if (!x.hidden) next = x.querySelector("button");
          });
          if (next && back && back.hidden) next.focus({ preventScroll: true });
        }
        /* the card grows to its new size and the text fades, when the library's own script is there */
        soft(swap, [card]);
      }
      function nudge(el) {
        el.classList.remove("is-nudge");
        void el.offsetWidth;
        el.classList.add("is-nudge");
      }
      function flip(el, attr) {
        var on = el.getAttribute(attr) !== "true";
        el.setAttribute(attr, on);
        return on;
      }
      function onClick(e) {
        var t = e.target.closest("button");
        if (!t || !root.contains(t)) return;
        var d = t.dataset;
        if ("emTo" in d) {
          if ("emNudge" in d) return nudge(t.closest(".cf-ec"));
          if ("emBusy" in d)
            return busy(t, function () {
              go(t);
            });
          return go(t);
        }
        if ("emPress" in d) {
          t.setAttribute("aria-pressed", "true");
          nudge(t.closest(".cf-ec"));
          setTimeout(function () {
            t.setAttribute("aria-pressed", "false");
          }, 700);
          return;
        }
        if ("emToggle" in d) {
          var on = flip(t, "aria-pressed");
          t.closest("[data-em-play]").classList.toggle("is-on", on);
          t.setAttribute("data-tip", on ? "Pause" : "Play");
          t.setAttribute("aria-label", on ? "Pause" : "Play");
          return;
        }
        if ("emSwitch" in d) {
          flip(t, "aria-checked");
          return;
        }
        if ("emCheck" in d) {
          flip(t, "aria-checked");
          var list = t.closest("[data-em-list]"),
            all = list.querySelectorAll("[data-em-check]"),
            done = list.querySelectorAll('[data-em-check][aria-checked="true"]').length;
          list.querySelector("[data-em-count]").textContent =
            done === all.length ? "All done" : done + " of " + all.length;
          list.querySelector("[data-em-bar]").style.width = (done / all.length) * 100 + "%";
          return;
        }
        if ("emAdd" in d) {
          var shop = t.closest("[data-em-shop]"),
            row = shop.querySelector('[data-em-row="' + d.emAdd + '"]'),
            sum = 0;
          var added = flip(t, "aria-pressed");
          soft(
            function () {
              row.hidden = !added;
            },
            [shop].concat([].slice.call(shop.querySelectorAll("[data-em-row]"))),
          );
          shop.querySelectorAll("[data-em-row]").forEach(function (r) {
            if (r === row ? added : !r.hidden) sum += Number(r.dataset.price);
          });
          shop.querySelector("[data-em-total]").textContent = "$" + sum;
          return;
        }
        if ("emCopy" in d) {
          if (navigator.clipboard) navigator.clipboard.writeText(d.emCopy).catch(function () {});
          var label = t.querySelector("span");
          label.textContent = "Copied";
          t.classList.add("is-done");
          setTimeout(function () {
            label.textContent = d.emCopy;
            t.classList.remove("is-done");
          }, 1400);
          return;
        }
        if (t.getAttribute("role") === "radio" && t.closest("[data-em-group]")) {
          t.closest("[data-em-group]")
            .querySelectorAll("[role=radio]")
            .forEach(function (x) {
              x.setAttribute("aria-checked", x === t);
            });
          if ("emHue" in d) t.closest("[data-em-hue-card]").style.setProperty("--hue", d.emHue);
        }
      }
      root.addEventListener("click", onClick);
      return function () {
        root.removeEventListener("click", onClick);
      };
    }
    wireEmoji(document.body);
  }), []);
  return (
    <div className="okk" data-okk="EmojiOnboarding" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="grid grid-cols-12 gap-4 font-(family-name:--font-sans) max-[560px]:gap-3">
          <article
            className="cf-ec relative flex flex-col col-span-7 min-w-0 min-h-101 p-6 overflow-hidden rounded-[24px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_0%_0%,#ffe6d4_0%,transparent_70%),radial-gradient(90%_90%_at_100%_100%,#bcdcff_0%,transparent_72%),linear-gradient(#f3e6ea,#f3e6ea)] max-[560px]:p-5 max-[560px]:rounded-[24px] [&&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            data-em-state="1"
          >
            <div className="cf-ec-prog flex gap-1.5 mb-6" aria-hidden="true">
              <i
                className="w-8.5 h-px rounded-full bg-[rgba(10,10,11,.14)] transition-[background-color] duration-300 ease-[ease] [[data-em-state='3']>.cf-ec-prog_&]:bg-(--ink-strong) [[data-em-state='1']>.cf-ec-prog_&:first-child]:bg-(--ink-strong) [[data-em-state='2']>.cf-ec-prog_&:nth-child(-n+2)]:bg-(--ink-strong)"
              />
              <i
                className="w-8.5 h-px rounded-full bg-[rgba(10,10,11,.14)] transition-[background-color] duration-300 ease-[ease] [[data-em-state='3']>.cf-ec-prog_&]:bg-(--ink-strong) [[data-em-state='1']>.cf-ec-prog_&:first-child]:bg-(--ink-strong) [[data-em-state='2']>.cf-ec-prog_&:nth-child(-n+2)]:bg-(--ink-strong)"
              />
              <i
                className="w-8.5 h-px rounded-full bg-[rgba(10,10,11,.14)] transition-[background-color] duration-300 ease-[ease] [[data-em-state='3']>.cf-ec-prog_&]:bg-(--ink-strong) [[data-em-state='1']>.cf-ec-prog_&:first-child]:bg-(--ink-strong) [[data-em-state='2']>.cf-ec-prog_&:nth-child(-n+2)]:bg-(--ink-strong)"
              />
            </div>
            <div data-when="1">
              <h3
                className="m-0 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[32px]/[36px] tracking-[-.035em] [font-feature-settings:normal] max-[560px]:text-[24px]/[28px]"
              >
                What do you want to do first?
              </h3>
              <div
                className="cf-ec-tiles grid grid-cols-4 gap-2 mt-6 [&_button]:px-2 [&_button]:gap-2 [&_button]:rounded-[8px] [&_button]:border-0 [&_button]:text-[16px]/[20px] [&_button]:grid [&_button]:justify-items-center [&_button]:pt-5 [&_button]:pb-4 [&_button]:bg-[rgba(255,255,255,.42)] [&_button]:font-normal [&_button]:font-(family-name:--font-sans) [&_button]:text-(--ink-strong) [&_button]:cursor-pointer [&_button]:[transition:background-color_.2s,transform_.25s_var(--ease-out)] [&_button]:[font-feature-settings:normal] [&_button]:relative [&_button]:after:size-5 [&_button]:after:rounded-full [&_button]:after:absolute [&_button]:after:right-3 [&_button]:after:top-3 [&_button]:after:opacity-0 [&_button]:after:transform-[scale(.5)] [&_button]:after:[transition:opacity_.2s,transform_.3s_var(--ease-spring)] [&_[aria-checked=true]]:bg-white max-[560px]:grid-cols-2 [&_button:hover]:bg-[rgba(255,255,255,.7)] [&_button:active]:transform-[scale(.975)] [&_[aria-checked=true]]:after:opacity-100 [&_[aria-checked=true]]:after:transform-none [&_[aria-checked=true]:hover]:bg-white"
                role="radiogroup"
                aria-label="First goal"
                data-em-group=""
              >
                <button data-part="goal" type="button" role="radio" aria-checked="true">
                  <img
                    className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                    src="https://okkernoot.dev/lib/media/emoji3d/glass/shopping-bag.webp"
                    width="92"
                    height="92"
                    alt=""
                    loading="lazy"
                    draggable="false"
                  />
                  <span>Sell</span>
                </button>
                <button data-part="goal" type="button" role="radio" aria-checked="false">
                  <img
                    className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                    src="https://okkernoot.dev/lib/media/emoji3d/glass/calendar.webp"
                    width="92"
                    height="92"
                    alt=""
                    loading="lazy"
                    draggable="false"
                  />
                  <span>Plan</span>
                </button>
                <button data-part="goal" type="button" role="radio" aria-checked="false">
                  <img
                    className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                    src="https://okkernoot.dev/lib/media/emoji3d/glass/megaphone.webp"
                    width="92"
                    height="92"
                    alt=""
                    loading="lazy"
                    draggable="false"
                  />
                  <span>Promote</span>
                </button>
                <button data-part="goal" type="button" role="radio" aria-checked="false">
                  <img
                    className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                    src="https://okkernoot.dev/lib/media/emoji3d/glass/graduation-cap.webp"
                    width="92"
                    height="92"
                    alt=""
                    loading="lazy"
                    draggable="false"
                  />
                  <span>Teach</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-auto pt-5">
                <button
                  data-part="choose-your-team"
                  className="cf-btn cf-btn--primary inline-flex items-center justify-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                  type="button"
                  data-em-to="2"
                >
                  Choose your team
                </button>
              </div>
            </div>
            <div data-when="2" hidden>
              <h3
                className="m-0 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[32px]/[36px] tracking-[-.035em] [font-feature-settings:normal] max-[560px]:text-[24px]/[28px]"
              >
                Who do you work with?
              </h3>
              <div
                className="cf-ec-tiles grid grid-cols-3 gap-2 mt-6 [&_button]:px-2 [&_button]:gap-2 [&_button]:rounded-[8px] [&_button]:border-0 [&_button]:text-[16px]/[20px] [&_button]:grid [&_button]:justify-items-center [&_button]:pt-5 [&_button]:pb-4 [&_button]:bg-[rgba(255,255,255,.42)] [&_button]:font-normal [&_button]:font-(family-name:--font-sans) [&_button]:text-(--ink-strong) [&_button]:cursor-pointer [&_button]:[transition:background-color_.2s,transform_.25s_var(--ease-out)] [&_button]:[font-feature-settings:normal] [&_button]:relative [&_button]:after:size-5 [&_button]:after:rounded-full [&_button]:after:absolute [&_button]:after:right-3 [&_button]:after:top-3 [&_button]:after:opacity-0 [&_button]:after:transform-[scale(.5)] [&_button]:after:[transition:opacity_.2s,transform_.3s_var(--ease-spring)] [&_[aria-checked=true]]:bg-white [&_button:hover]:bg-[rgba(255,255,255,.7)] [&_button:active]:transform-[scale(.975)] [&_[aria-checked=true]]:after:opacity-100 [&_[aria-checked=true]]:after:transform-none [&_[aria-checked=true]:hover]:bg-white"
                role="radiogroup"
                aria-label="Team"
                data-em-group=""
              >
                <button data-part="team" type="button" role="radio" aria-checked="false">
                  <img
                    className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-18 [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                    src="https://okkernoot.dev/lib/media/emoji3d/glass/armchair.webp"
                    width="92"
                    height="92"
                    alt=""
                    loading="lazy"
                    draggable="false"
                  />
                  <span>On my own</span>
                </button>
                <button data-part="team" type="button" role="radio" aria-checked="true">
                  <img
                    className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-18 [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                    src="https://okkernoot.dev/lib/media/emoji3d/glass/building-blocks.webp"
                    width="92"
                    height="92"
                    alt=""
                    loading="lazy"
                    draggable="false"
                  />
                  <span>Small team</span>
                </button>
                <button data-part="team" type="button" role="radio" aria-checked="false">
                  <img
                    className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-18 [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                    src="https://okkernoot.dev/lib/media/emoji3d/glass/storefront.webp"
                    width="92"
                    height="92"
                    alt=""
                    loading="lazy"
                    draggable="false"
                  />
                  <span>Company</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-auto pt-5">
                <button
                  data-part="make-workspace"
                  className="cf-btn cf-btn--primary inline-flex items-center justify-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                  type="button"
                  data-em-to="3"
                  data-em-busy=""
                >
                  Make workspace
                </button>
                <button
                  data-part="back"
                  className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                  type="button"
                  data-em-to="1"
                >
                  Back
                </button>
              </div>
            </div>
            <div data-when="3" hidden className="items-center justify-center text-center">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] animate-[cf-em-pop_.6s_var(--ease-spring)_both] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/rocket.webp"
                width="190"
                height="190"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-0 mt-3 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[32px]/[36px] tracking-[-.035em] [font-feature-settings:normal] max-[560px]:text-[24px]/[28px]"
              >
                Your workspace is ready
              </h3>
              <div className="flex flex-wrap items-center gap-4 mt-0! pt-2!">
                <button
                  data-part="see-it-again"
                  className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                  type="button"
                  data-em-to="1"
                >
                  See it again
                </button>
              </div>
            </div>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-5 min-w-0 p-6 overflow-hidden rounded-[24px] bg-(--surface-sunk) text-(--ink) isolate max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            data-em-list=""
          >
            <div
              className="flex items-baseline justify-between gap-3 [&_span]:text-[14px]/[20px] [&_span]:font-normal [&_span]:font-(family-name:--font-sans) [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal]"
            >
              <h3
                className="m-0 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
              >
                Get started
              </h3>
              <span data-em-count="">2 of 5</span>
            </div>
            <div className="h-px mt-4 overflow-hidden rounded-full bg-[rgba(10,10,11,.1)]">
              <i
                className="block h-full rounded-[3px] bg-(--data) transition-[width] duration-500 ease-(--ease-out)"
                style={{ width: "40%" }}
                data-em-bar=""
              />
            </div>
            <div
              className="grid gap-0.5 -mx-2 mt-4 -mb-2 [&_button]:py-1.5 [&_button]:px-2 [&_button]:gap-3 [&_button]:rounded-[16px] [&_button]:border-0 [&_button]:text-[16px]/[20px] [&_button]:flex [&_button]:items-center [&_button]:min-h-14 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-normal [&_button]:font-(family-name:--font-sans) [&_button]:text-(--ink-strong) [&_button]:text-left [&_button]:cursor-pointer [&_button]:[transition:background-color_.15s,opacity_.2s] [&_button]:[font-feature-settings:normal] [&_span]:flex-1 [&_span]:transition-[color] [&_span]:duration-200 [&_span]:ease-[ease] [&_button:active]:opacity-72 [&_button:hover]:bg-(--surface-hover) [&_[aria-checked=true]_span]:text-(--ink-muted)"
            >
              <button data-part="option" type="button" role="checkbox" aria-checked="true" data-em-check="">
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/key.webp"
                  width="40"
                  height="40"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Account made</span>
                <i
                  className="grid items-center justify-items-center size-5.5 rounded-full text-transparent shadow-[inset_0_0_0_1px_var(--ink-faint)] transition-[background-color,box-shadow,color] duration-200 ease-[ease] [[aria-checked=true]_&]:bg-(--ink-strong) [[aria-checked=true]_&]:shadow-none [[aria-checked=true]_&]:text-(--surface)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </i>
              </button>{" "}
              <button data-part="option" type="button" role="checkbox" aria-checked="true" data-em-check="">
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/instant-photo.webp"
                  width="40"
                  height="40"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Photo chosen</span>
                <i
                  className="grid items-center justify-items-center size-5.5 rounded-full text-transparent shadow-[inset_0_0_0_1px_var(--ink-faint)] transition-[background-color,box-shadow,color] duration-200 ease-[ease] [[aria-checked=true]_&]:bg-(--ink-strong) [[aria-checked=true]_&]:shadow-none [[aria-checked=true]_&]:text-(--surface)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </i>
              </button>{" "}
              <button data-part="option" type="button" role="checkbox" aria-checked="false" data-em-check="">
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/envelope.webp"
                  width="40"
                  height="40"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Invite a colleague</span>
                <i
                  className="grid items-center justify-items-center size-5.5 rounded-full text-transparent shadow-[inset_0_0_0_1px_var(--ink-faint)] transition-[background-color,box-shadow,color] duration-200 ease-[ease] [[aria-checked=true]_&]:bg-(--ink-strong) [[aria-checked=true]_&]:shadow-none [[aria-checked=true]_&]:text-(--surface)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </i>
              </button>{" "}
              <button data-part="option" type="button" role="checkbox" aria-checked="false" data-em-check="">
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/paint-palette.webp"
                  width="40"
                  height="40"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Set your colors</span>
                <i
                  className="grid items-center justify-items-center size-5.5 rounded-full text-transparent shadow-[inset_0_0_0_1px_var(--ink-faint)] transition-[background-color,box-shadow,color] duration-200 ease-[ease] [[aria-checked=true]_&]:bg-(--ink-strong) [[aria-checked=true]_&]:shadow-none [[aria-checked=true]_&]:text-(--surface)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </i>
              </button>{" "}
              <button data-part="option" type="button" role="checkbox" aria-checked="false" data-em-check="">
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/megaphone.webp"
                  width="40"
                  height="40"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Write a first post</span>
                <i
                  className="grid items-center justify-items-center size-5.5 rounded-full text-transparent shadow-[inset_0_0_0_1px_var(--ink-faint)] transition-[background-color,box-shadow,color] duration-200 ease-[ease] [[aria-checked=true]_&]:bg-(--ink-strong) [[aria-checked=true]_&]:shadow-none [[aria-checked=true]_&]:text-(--surface)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </i>
              </button>
            </div>
          </article>
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-5 min-w-0 min-h-74 p-6 overflow-hidden rounded-[24px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(90%_80%_at_100%_100%,#8fd9c4_0%,transparent_72%),radial-gradient(80%_80%_at_0%_0%,#f3f8d8_0%,transparent_70%),linear-gradient(#cdeee1,#cdeee1)] max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            data-em-state="1"
          >
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="1">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 first:-mt-1.5 first:mr-0 first:mb-auto first:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/keyboard.webp"
                width="150"
                height="150"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-0 mt-4 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
              >
                Search with one key
              </h3>
              <p
                className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                Press{" "}<kbd
                  className="inline-block min-w-5.5 py-px px-1.5 rounded-[4px] bg-(--surface-chip) text-[14px]/[20px] font-normal font-(family-name:--font-mono) text-(--ink-strong) text-center"
                >
                  /
                </kbd>{" "}and type.
              </p>
            </div>
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="2" hidden>
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 first:-mt-1.5 first:mr-0 first:mb-auto first:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/sticky-notes.webp"
                width="150"
                height="150"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-0 mt-4 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
              >
                A note with every task
              </h3>
              <p
                className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                Press{" "}<kbd
                  className="inline-block min-w-5.5 py-px px-1.5 rounded-[4px] bg-(--surface-chip) text-[14px]/[20px] font-normal font-(family-name:--font-mono) text-(--ink-strong) text-center"
                >
                  N
                </kbd>{" "}and write.
              </p>
            </div>
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="3" hidden>
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 first:-mt-1.5 first:mr-0 first:mb-auto first:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/wand.webp"
                width="150"
                height="150"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-0 mt-4 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
              >
                Tidy up in one go
              </h3>
              <p
                className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                Press{" "}<kbd
                  className="inline-block min-w-5.5 py-px px-1.5 rounded-[4px] bg-(--surface-chip) text-[14px]/[20px] font-normal font-(family-name:--font-mono) text-(--ink-strong) text-center"
                >
                  O
                </kbd>{" "}to sort.
              </p>
            </div>
            <div
              className="absolute right-5 bottom-5 flex [&_button]:p-0 [&_button]:border-0 [&_button]:w-5.5 [&_button]:h-7 [&_button]:bg-[radial-gradient(circle,rgba(10,10,11,.2)_0_3.5px,transparent_4px)] [&_button]:bg-transparent [&_button]:cursor-pointer [&_button:active]:scale-97 [[data-em-state='1']>&_button:nth-child(1)]:bg-[radial-gradient(circle,#0a0a0b_0_3.5px,transparent_4px)] [[data-em-state='1']>&_button:nth-child(1)]:bg-transparent [[data-em-state='2']>&_button:nth-child(2)]:bg-[radial-gradient(circle,#0a0a0b_0_3.5px,transparent_4px)] [[data-em-state='2']>&_button:nth-child(2)]:bg-transparent [[data-em-state='3']>&_button:nth-child(3)]:bg-[radial-gradient(circle,#0a0a0b_0_3.5px,transparent_4px)] [[data-em-state='3']>&_button:nth-child(3)]:bg-transparent"
              role="group"
              aria-label="Tips"
            >
              <button data-part="tip" type="button" aria-label="Tip 1" data-em-to="1" />
              <button data-part="tip" type="button" aria-label="Tip 2" data-em-to="2" />
              <button data-part="tip" type="button" aria-label="Tip 3" data-em-to="3" />
            </div>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-7 min-w-0 p-6 overflow-hidden rounded-[24px] bg-(--surface-sunk) text-(--ink) isolate max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <h3
              className="m-0 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
            >
              Choose your pace
            </h3>
            <div
              className="cf-ec-tiles grid grid-cols-3 gap-2 mt-6 [&_button]:px-2 [&_button]:rounded-[8px] [&_button]:border-0 [&_button]:text-[16px]/[20px] [&_button]:grid [&_button]:justify-items-center [&_button]:pt-5 [&_button]:pb-4 [&_button]:font-normal [&_button]:font-(family-name:--font-sans) [&_button]:text-(--ink-strong) [&_button]:cursor-pointer [&_button]:[transition:background-color_.2s,transform_.25s_var(--ease-out)] [&_button]:[font-feature-settings:normal] [&_button]:relative [&_button]:gap-1 [&_button]:after:size-5 [&_button]:after:rounded-full [&_button]:after:absolute [&_button]:after:right-3 [&_button]:after:top-3 [&_button]:after:opacity-0 [&_button]:after:transform-[scale(.5)] [&_button]:after:[transition:opacity_.2s,transform_.3s_var(--ease-spring)] [&_button:active]:transform-[scale(.975)] [&_[aria-checked=true]]:after:opacity-100 [&_[aria-checked=true]]:after:transform-none [&_button]:bg-(--surface-chip) [&_[aria-checked=true]]:bg-(--surface-raised) [&_button:hover]:bg-(--surface-hover) [&_[aria-checked=true]:hover]:bg-(--surface-raised)"
              role="radiogroup"
              aria-label="Plan"
              data-em-group=""
            >
              <button data-part="plan" type="button" role="radio" aria-checked="false">
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-18 [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/bicycle.webp"
                  width="104"
                  height="104"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Solo</span>
                <b
                  className="text-[24px]/[28px] font-light font-(family-name:--font-sans) tracking-[-.025em] [font-feature-settings:normal]"
                >
                  $9
                </b>
              </button>
              <button data-part="plan" type="button" role="radio" aria-checked="true">
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-18 [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/car.webp"
                  width="104"
                  height="104"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Team</span>
                <b
                  className="text-[24px]/[28px] font-light font-(family-name:--font-sans) tracking-[-.025em] [font-feature-settings:normal]"
                >
                  $29
                </b>
              </button>
              <button data-part="plan" type="button" role="radio" aria-checked="false">
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-18 [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/rocket.webp"
                  width="104"
                  height="104"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Agency</span>
                <b
                  className="text-[24px]/[28px] font-light font-(family-name:--font-sans) tracking-[-.025em] [font-feature-settings:normal]"
                >
                  $79
                </b>
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
