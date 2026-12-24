// @ts-nocheck
"use client";
/* EmojiWidgets from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiWidgets. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiWidgets.css";

export function EmojiWidgets() {
  const root = useRef(null);
  useEffect(() => mount(root.current, () => {
    function wireEmoji(root) {
      function busy(btn, then) {
        if (btn.dataset.busy) return;
        var html = btn.innerHTML,
          w = btn.offsetWidth;
        btn.dataset.busy = "1";
        btn.style.minWidth = w + "px";
        btn.innerHTML = '<span class="cf-spin size-3.5 rounded-full border-[length:1.5px] border-solid border-t-current border-r-transparent border-b-current border-l-current animate-[cf-spin_.7s_linear_infinite]"></span>';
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
    <div className="okk" data-okk="EmojiWidgets" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="grid grid-cols-12 gap-4 font-(family-name:--font-sans) max-[560px]:gap-3">
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6.5 overflow-hidden rounded-[28px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(90%_90%_at_100%_100%,#7ea6c9_0%,transparent_74%),linear-gradient(180deg,#d9e4ec,#b7cbdb)] max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <span
              className="cf-ec-num mb-1.5 text-[60px]/[60px] font-light font-(family-name:--font-sans) tracking-[-.05em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
            >
              14°
            </span>
            <h3
              className="m-0 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[18px]/[24px] tracking-[-.02em] [font-feature-settings:normal]"
            >
              Rain from 15:00
            </h3>
            <img
              className="cf-em absolute -right-5.5 -bottom-6.5 -z-1 block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [@media(hover:hover)]:[.cf-ec:hover>&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/umbrella.webp"
              width="180"
              height="180"
              alt=""
              loading="lazy"
              draggable="false"
            />
          </article>
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6.5 overflow-hidden rounded-[28px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(75%_90%_at_100%_100%,#86bbff_0%,transparent_68%),radial-gradient(80%_90%_at_0%_100%,#ffc2a3_0%,transparent_70%),radial-gradient(90%_90%_at_70%_0%,#ffd9a0_0%,transparent_72%),linear-gradient(#ffcdb4,#ffcdb4)] max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <img
              className="cf-em absolute -right-3.5 -top-3.5 -z-1 block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [@media(hover:hover)]:[.cf-ec:hover>&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/medal.webp"
              width="130"
              height="130"
              alt=""
              loading="lazy"
              draggable="false"
            />
            <span
              className="cf-ec-num mb-1.5 text-[60px]/[60px] font-light font-(family-name:--font-sans) tracking-[-.05em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
            >
              12
            </span>
            <h3
              className="m-0 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[18px]/[24px] tracking-[-.02em] [font-feature-settings:normal]"
            >
              days in a row
            </h3>
            <div
              className="flex justify-between mt-auto [&_span]:gap-1.5 [&_span]:text-[12px]/[16px] [&_span]:grid [&_span]:justify-items-center [&_span]:font-normal [&_span]:font-(family-name:--font-sans) [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal]"
              aria-hidden="true"
            >
              <span>
                <i
                  className="grid items-center justify-items-center size-6.5 rounded-full bg-[#0a0a0b] text-white"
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
                </i>m
              </span>
              <span>
                <i
                  className="grid items-center justify-items-center size-6.5 rounded-full bg-[#0a0a0b] text-white"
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
                </i>t
              </span>
              <span>
                <i
                  className="grid items-center justify-items-center size-6.5 rounded-full bg-[#0a0a0b] text-white"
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
                </i>w
              </span>
              <span>
                <i
                  className="grid items-center justify-items-center size-6.5 rounded-full bg-[#0a0a0b] text-white"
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
                </i>t
              </span>
              <span>
                <i
                  className="grid items-center justify-items-center size-6.5 rounded-full bg-[#0a0a0b] text-white"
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
                </i>f
              </span>
              <span>
                <i
                  className="grid items-center justify-items-center size-6.5 rounded-full bg-[rgba(255,255,255,.5)]"
                />s
              </span>
              <span>
                <i
                  className="grid items-center justify-items-center size-6.5 rounded-full bg-[rgba(255,255,255,.5)]"
                />s
              </span>
            </div>
          </article>
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6.5 overflow-hidden rounded-[28px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_100%_100%,#ffb9a8_0%,transparent_66%),radial-gradient(90%_90%_at_0%_0%,#d9ecff_0%,transparent_70%),linear-gradient(180deg,#b9dbff,#c9e2ff)] max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <img
              className="cf-em absolute -right-3.5 -top-3.5 -z-1 block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [@media(hover:hover)]:[.cf-ec:hover>&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/money-box.webp"
              width="150"
              height="150"
              alt=""
              loading="lazy"
              draggable="false"
            />
            <span
              className="cf-ec-num mb-1.5 text-[60px]/[60px] font-light font-(family-name:--font-sans) tracking-[-.05em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
            >
              $640
            </span>
            <h3
              className="m-0 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[18px]/[24px] tracking-[-.02em] [font-feature-settings:normal]"
            >
              saved of $900
            </h3>
            <div
              className="h-1.5 mt-auto overflow-hidden rounded-[3px] bg-[rgba(10,10,11,.1)]"
              role="meter"
              aria-label="Savings goal"
              aria-valuenow="71"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <i
                className="block h-full rounded-[3px] bg-(--ink-strong) transition-[width] duration-500 ease-(--ease-out)"
                style={{ width: "71%" }}
              />
            </div>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-7 min-w-0 p-6.5 overflow-hidden rounded-[28px] bg-(--surface-sunk) text-(--ink) isolate max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <h3
              className="m-0 text-[24px]/[29px] font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [.cf-ec-num+&]:text-[18px]/[24px] [.cf-ec-num+&]:tracking-[-.02em]"
            >
              Today between 14:00 and 15:00
            </h3>
            <ol className="grid grid-cols-3 mx-0 mt-auto mb-0 px-0 pt-4.5 pb-0 list-none [&_li_span]:row-3">
              <li
                className="relative grid grid-rows-[112px_auto_auto] justify-items-center items-end gap-2.5 text-[14.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal] max-[560px]:grid-rows-[80px_auto_auto] max-[560px]:text-[13px] before:rounded-[2px] before:row-2 before:w-full before:h-1 before:bg-(--ink-strong)"
              >
                <img
                  className="cf-em block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-18 motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/cardboard-box.webp"
                  width="92"
                  height="92"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Packed</span>
              </li>
              <li
                className="relative grid grid-rows-[112px_auto_auto] justify-items-center items-end gap-2.5 text-[14.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal] max-[560px]:grid-rows-[80px_auto_auto] max-[560px]:text-[13px] before:rounded-[2px] before:row-2 before:w-full before:h-1 before:bg-[linear-gradient(90deg,var(--ink-strong)_58%,var(--surface-hover)_58%)] before:bg-transparent"
              >
                <img
                  className="cf-em block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-18 motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/delivery-van.webp"
                  width="112"
                  height="112"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>On its way</span>
              </li>
              <li
                className="relative grid grid-rows-[112px_auto_auto] justify-items-center items-end gap-2.5 text-[14.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal] max-[560px]:grid-rows-[80px_auto_auto] max-[560px]:text-[13px] before:rounded-[2px] before:row-2 before:w-full before:h-1 before:bg-(--surface-hover)"
              >
                <img
                  className="cf-em block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] opacity-50 max-[560px]:size-18 motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/front-door.webp"
                  width="92"
                  height="92"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Delivered</span>
              </li>
            </ol>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-5 min-w-0 p-6.5 overflow-hidden rounded-[28px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(90%_80%_at_0%_100%,#8fc7f8_0%,transparent_70%),radial-gradient(80%_80%_at_100%_0%,#ffe3d2_0%,transparent_66%),linear-gradient(#cfe5f7,#cfe5f7)] max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            data-em-play=""
          >
            <div className="flex-1 flex! flex-row! items-center gap-6 max-[560px]:gap-3.5">
              <img
                className="cf-em block flex-none my-0 mr-0 -ml-2 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-24 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/microphone.webp"
                width="128"
                height="128"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div className="flex-1 min-w-0">
                <h3
                  className="m-0 text-[24px]/[29px] font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [.cf-ec-num+&]:text-[18px]/[24px] [.cf-ec-num+&]:tracking-[-.02em] [&&&]:max-[560px]:text-[20px]/[25px]"
                >
                  Episode 12
                </h3>
                <div className="flex items-center gap-1 h-8 mt-3" aria-hidden="true">
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "9px", animationDelay: "0ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "16px", animationDelay: "-90ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "24px", animationDelay: "-180ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "14px", animationDelay: "-270ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "28px", animationDelay: "-360ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "20px", animationDelay: "-450ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "11px", animationDelay: "-540ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "25px", animationDelay: "-630ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "17px", animationDelay: "-720ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "30px", animationDelay: "-810ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "13px", animationDelay: "-900ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "22px", animationDelay: "-990ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "10px", animationDelay: "-1080ms" }}
                  />
                  <i
                    className="w-1 rounded-[2px] bg-[#0a0a0b] opacity-28 transform-[scaleY(.45)] transition-[transform,opacity] duration-300 ease-[ease] [.is-on_&]:opacity-90 [.is-on_&]:animate-[cf-em-wave_.9s_ease-in-out_infinite_alternate]"
                    style={{ height: "18px", animationDelay: "-1170ms" }}
                  />
                </div>
                <button
                  data-part="play"
                  className="relative grid items-center justify-items-center size-10.5 mt-3.5 p-0 rounded-full border-0 bg-[rgba(255,255,255,.72)] text-[#0a0a0b] cursor-pointer [transition:background-color_.2s,transform_.2s_var(--ease-out)] [&>span]:[grid-area:1_/_1] [&>span]:grid [&>span]:[transition:opacity_.2s,transform_.3s_var(--ease-spring)] [&>span+span]:opacity-0 [&>span+span]:transform-[scale(.5)_rotate(-30deg)] hover:bg-white active:transform-[scale(.94)] [&[aria-pressed=true]>span+span]:opacity-100 [&[aria-pressed=true]>span+span]:transform-none [&[aria-pressed=true]>span:first-child]:opacity-0 [&[aria-pressed=true]>span:first-child]:transform-[scale(.5)_rotate(-30deg)]"
                  type="button"
                  aria-pressed="false"
                  aria-label="Play"
                  data-tip="Play"
                  data-em-toggle=""
                >
                  <span>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M8 5.5v13l10.5-6.5z" />
                    </svg>
                  </span>
                  <span>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M9 6v12M15 6v12" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-5 min-w-0 p-6.5 overflow-hidden rounded-[28px] bg-(--surface-sunk) text-(--ink) isolate max-[560px]:p-5 max-[560px]:rounded-[24px] [&&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            data-em-state="ask"
          >
            <div className="flex-1 flex! flex-row! items-center gap-6 max-[560px]:gap-3.5" data-when="ask">
              <img
                className="cf-em block flex-none my-0 mr-0 -ml-2 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-24 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/cookie-tin.webp"
                width="128"
                height="128"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div className="flex-1 min-w-0">
                <h3
                  className="m-0 text-[24px]/[29px] font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [.cf-ec-num+&]:text-[18px]/[24px] [.cf-ec-num+&]:tracking-[-.02em] [&&&]:max-[560px]:text-[20px]/[25px]"
                >
                  One cookie to count visits
                </h3>
                <div className="flex flex-wrap items-center gap-4 mt-4.5">
                  <button
                    data-part="fine"
                    className="inline-flex items-center justify-center gap-(--space-2) h-9.5 py-0 px-4 rounded-(--radius-pill) border-0 text-[13.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&&&]:bg-(--surface-chip) [&&&]:text-(--ink-strong) [&&]:hover:bg-(--surface-hover)"
                    type="button"
                    data-em-to="yes"
                  >
                    Fine
                  </button>
                  <button
                    data-part="rather-not"
                    className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer transition-[color] duration-150 ease-[ease] [font-feature-settings:normal] hover:text-(--ink-strong)"
                    type="button"
                    data-em-to="no"
                  >
                    Rather not
                  </button>
                </div>
              </div>
            </div>
            <div
              className="flex-1 flex! flex-row! items-center gap-6 max-[560px]:gap-3.5"
              data-when="yes"
              hidden
            >
              <img
                className="cf-em block flex-none my-0 mr-0 -ml-2 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-24 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/cookie-cutter.webp"
                width="128"
                height="128"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div className="flex-1 min-w-0">
                <h3
                  className="m-0 text-[24px]/[29px] font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [.cf-ec-num+&]:text-[18px]/[24px] [.cf-ec-num+&]:tracking-[-.02em] [&&&]:max-[560px]:text-[20px]/[25px]"
                >
                  Kept for a year
                </h3>
                <div className="flex flex-wrap items-center gap-4 mt-4.5">
                  <button
                    data-part="change"
                    className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer transition-[color] duration-150 ease-[ease] [font-feature-settings:normal] hover:text-(--ink-strong)"
                    type="button"
                    data-em-to="ask"
                  >
                    Change
                  </button>
                </div>
              </div>
            </div>
            <div
              className="flex-1 flex! flex-row! items-center gap-6 max-[560px]:gap-3.5"
              data-when="no"
              hidden
            >
              <img
                className="cf-em block flex-none my-0 mr-0 -ml-2 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-24 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/cookie-tin.webp"
                width="128"
                height="128"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div className="flex-1 min-w-0">
                <h3
                  className="m-0 text-[24px]/[29px] font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [.cf-ec-num+&]:text-[18px]/[24px] [.cf-ec-num+&]:tracking-[-.02em] [&&&]:max-[560px]:text-[20px]/[25px]"
                >
                  The tin stays closed
                </h3>
                <div className="flex flex-wrap items-center gap-4 mt-4.5">
                  <button
                    data-part="change"
                    className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer transition-[color] duration-150 ease-[ease] [font-feature-settings:normal] hover:text-(--ink-strong)"
                    type="button"
                    data-em-to="ask"
                  >
                    Change
                  </button>
                </div>
              </div>
            </div>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-7 min-w-0 p-6.5 overflow-hidden rounded-[28px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_100%_0%,#ffd9b8_0%,transparent_68%),radial-gradient(90%_80%_at_0%_100%,#ffa9b4_0%,transparent_72%),linear-gradient(#ffd0d2,#ffd0d2)] max-[560px]:p-5 max-[560px]:rounded-[24px] [&&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <div className="flex-1 flex! flex-row! items-center gap-6 max-[560px]:gap-3.5">
              <img
                className="cf-em block flex-none my-0 mr-0 -ml-2 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-24 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/price-tag.webp"
                width="150"
                height="150"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div className="flex-1 min-w-0">
                <h3
                  className="m-0 text-[24px]/[29px] font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [.cf-ec-num+&]:text-[18px]/[24px] [.cf-ec-num+&]:tracking-[-.02em] [&&&]:max-[560px]:text-[20px]/[25px]"
                >
                  20% off your first order
                </h3>
                <div className="flex flex-wrap items-center gap-4 mt-4.5">
                  <button
                    data-part="season"
                    className="inline-flex items-center justify-center gap-2.5 min-w-37 h-9.5 py-0 px-4 rounded-(--radius-pill) border-0 whitespace-nowrap no-underline text-[14px]/[20px] font-normal font-(family-name:--font-mono) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&&&]:bg-(--surface-chip) [&&&]:text-(--ink-strong) [&&]:hover:bg-(--surface-hover)"
                    type="button"
                    data-em-copy="WINTER20"
                  >
                    <span>WINTER20</span>
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="8" y="8" width="12" height="12" rx="2.5" />
                      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
