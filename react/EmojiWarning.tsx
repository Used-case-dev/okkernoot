// @ts-nocheck
"use client";
/* EmojiWarning from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiWarning. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiWarning.css";

export function EmojiWarning() {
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
    <div className="okk" data-okk="EmojiWarning" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="grid grid-cols-12 gap-4 font-(family-name:--font-sans) max-[560px]:gap-3">
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6 overflow-hidden rounded-[24px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_100%_0%,#ffd9b8_0%,transparent_68%),radial-gradient(90%_80%_at_0%_100%,#ffa9b4_0%,transparent_72%),linear-gradient(#ffd0d2,#ffd0d2)] max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            role="alert"
            data-em-state="open"
          >
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="open">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 first:-mt-1.5 first:mr-0 first:mb-auto first:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/credit-card.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-0 mt-4 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
              >
                Payment failed
              </h3>
              <p
                className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                Your card expired on November 30.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-4">
                <button
                  data-part="renew-card"
                  className="inline-flex items-center justify-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 text-[14px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&&&]:bg-(--surface-chip) [&&&]:text-(--ink-strong) [&&]:hover:bg-(--surface-hover)"
                  type="button"
                  data-em-to="done"
                  data-em-busy=""
                >
                  Renew card
                </button>
              </div>
            </div>
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="done" hidden>
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 first:-mt-1.5 first:mr-0 first:mb-auto first:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/check-mark.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-0 mt-4 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
              >
                Paid again
              </h3>
              <p
                className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                The invoice is in your mail.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-4">
                <button
                  data-part="back"
                  className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                  type="button"
                  data-em-to="open"
                >
                  Back
                </button>
              </div>
            </div>
          </article>
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6 overflow-hidden rounded-[24px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_100%_100%,#ffb9a8_0%,transparent_66%),radial-gradient(90%_90%_at_0%_0%,#d9ecff_0%,transparent_70%),linear-gradient(180deg,#b9dbff,#c9e2ff)] max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            role="alert"
            data-em-state="open"
          >
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="open">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 first:-mt-1.5 first:mr-0 first:mb-auto first:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/security-camera.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-0 mt-4 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
              >
                Is this you?
              </h3>
              <p
                className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                Signed in from Utrecht at 9:41.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-4">
                <button
                  data-part="that-was-me"
                  className="inline-flex items-center justify-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 text-[14px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&&&]:bg-(--surface-chip) [&&&]:text-(--ink-strong) [&&]:hover:bg-(--surface-hover)"
                  type="button"
                  data-em-to="yes"
                >
                  That was me
                </button>
                <button
                  data-part="block"
                  className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                  type="button"
                  data-em-to="no"
                >
                  Block
                </button>
              </div>
            </div>
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="yes" hidden>
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 first:-mt-1.5 first:mr-0 first:mb-auto first:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/shield.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-0 mt-4 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
              >
                Noted
              </h3>
              <p
                className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                This device can come in from now on.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-4">
                <button
                  data-part="undo"
                  className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                  type="button"
                  data-em-to="open"
                >
                  Undo
                </button>
              </div>
            </div>
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="no" hidden>
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 first:-mt-1.5 first:mr-0 first:mb-auto first:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/padlock.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-0 mt-4 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
              >
                Locked
              </h3>
              <p
                className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                Choose a new password now.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-4">
                <button
                  data-part="undo"
                  className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                  type="button"
                  data-em-to="open"
                >
                  Undo
                </button>
              </div>
            </div>
          </article>
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6 overflow-hidden rounded-[24px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(90%_80%_at_0%_100%,#ffc983_0%,transparent_70%),radial-gradient(80%_80%_at_100%_0%,#fff3cf_0%,transparent_70%),linear-gradient(#ffe3ae,#ffe3ae)] max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <div className="flex [&&&]:flex-col [&&&]:flex-1">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 first:-mt-1.5 first:mr-0 first:mb-auto first:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/filing-cabinet.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-0 mt-4 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
              >
                Almost full
              </h3>
              <p
                className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                9.2 of 10 GB used.
              </p>
              <div
                className="h-px mt-4 overflow-hidden rounded-full bg-[rgba(10,10,11,.1)]"
                role="meter"
                aria-label="Storage"
                aria-valuenow="92"
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <i
                  className="block h-full rounded-[3px] bg-(--data) transition-[width] duration-500 ease-(--ease-out)"
                  style={{ width: "92%" }}
                />
              </div>
            </div>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-12 min-w-0 py-3 px-4 overflow-hidden rounded-[24px] bg-(--surface-sunk) text-(--ink) isolate max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            data-em-state="open"
          >
            <div className="flex-row! items-center gap-3 min-h-13" data-when="open">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/traffic-cone.webp"
                width="52"
                height="52"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="flex-1 m-0 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[16px]/[20px] tracking-[-.01em] [font-feature-settings:normal]"
              >
                Maintenance tonight from 2:00 to 3:00
              </h3>
              <button
                data-part="close"
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
                type="button"
                aria-label="Close"
                data-tip="Close"
                data-tip-align="end"
                data-em-to="closed"
              >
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
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <div className="flex-row! items-center gap-3 min-h-13" data-when="closed" hidden>
              <button
                data-part="bring-it-back"
                className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                type="button"
                data-em-to="open"
              >
                Bring it back
              </button>
            </div>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-6 min-w-0 p-6 overflow-hidden rounded-[24px] bg-(--surface-sunk) text-(--ink) isolate max-[560px]:p-5 max-[560px]:rounded-[24px] [&&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            data-em-state="open"
          >
            <div className="flex-1 flex! flex-row! items-center gap-6 max-[560px]:gap-3" data-when="open">
              <img
                className="block flex-none my-0 mr-0 -ml-2 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-24 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/trash-can.webp"
                width="132"
                height="132"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div className="flex-1 min-w-0">
                <h3
                  className="m-0 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal] max-[560px]:text-[20px]/[24px]"
                >
                  Delete this project?
                </h3>
                <p
                  className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
                >
                  You can undo this for thirty days.
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <button
                    data-part="delete"
                    className="inline-flex items-center justify-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 text-[14px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&&&]:bg-(--surface-chip) [&&&]:text-(--ink-strong) [&&]:hover:bg-(--surface-hover)"
                    type="button"
                    data-em-to="gone"
                  >
                    Delete
                  </button>
                  <button
                    data-part="keep"
                    className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                    type="button"
                    data-em-to="open"
                    data-em-nudge=""
                  >
                    Keep
                  </button>
                </div>
              </div>
            </div>
            <div
              className="flex-1 flex! flex-row! items-center gap-6 max-[560px]:gap-3"
              data-when="gone"
              hidden
            >
              <img
                className="block flex-none my-0 mr-0 -ml-2 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-24 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/check-mark.webp"
                width="132"
                height="132"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div className="flex-1 min-w-0">
                <h3
                  className="m-0 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal] max-[560px]:text-[20px]/[24px]"
                >
                  Deleted
                </h3>
                <p
                  className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
                >
                  You can get it back until January 20.
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <button
                    data-part="get-it-back"
                    className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                    type="button"
                    data-em-to="open"
                  >
                    Get it back
                  </button>
                </div>
              </div>
            </div>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-6 min-w-0 p-6 overflow-hidden rounded-[24px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(75%_90%_at_100%_100%,#86bbff_0%,transparent_68%),radial-gradient(80%_90%_at_0%_100%,#ffc2a3_0%,transparent_70%),radial-gradient(90%_90%_at_70%_0%,#ffd9a0_0%,transparent_72%),linear-gradient(#ffcdb4,#ffcdb4)] max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            role="status"
          >
            <div className="flex-1 flex! flex-row! items-center gap-6 max-[560px]:gap-3">
              <img
                className="block flex-none my-0 mr-0 -ml-2 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-24 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/fire-extinguisher.webp"
                width="132"
                height="132"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div className="flex-1 min-w-0">
                <h3
                  className="m-0 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal] max-[560px]:text-[20px]/[24px]"
                >
                  Payments are down
                </h3>
                <p
                  className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
                >
                  <i
                    className="inline-block size-[7px] mt-0 mr-2 mb-0.5 ml-px rounded-full bg-[#d64a2b] animate-[cf-em-dot_1.8s_ease-in-out_infinite]"
                  />We have been on it since 14:05.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
