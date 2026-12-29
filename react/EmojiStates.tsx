// @ts-nocheck
"use client";
/* EmojiStates from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiStates. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiStates.css";

export function EmojiStates() {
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
    <div className="okk" data-okk="EmojiStates" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="grid grid-cols-12 gap-4 font-(family-name:--font-sans) max-[560px]:gap-3">
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6 overflow-hidden rounded-[24px] bg-(--surface-sunk) text-(--ink) text-center isolate max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <div className="flex [&&&]:flex-col [&&&]:flex-1">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none! first:mx-auto! first:mt-auto! first:mb-0!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/coffee-cup.webp"
                width="140"
                height="140"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-auto mt-4 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[20px]/[28px] tracking-[-.02em] [font-feature-settings:normal] [&:has(+.cf-ec-acts)]:mb-0"
              >
                All read
              </h3>
            </div>
          </article>
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6 overflow-hidden rounded-[24px] bg-(--surface-sunk) text-(--ink) text-center isolate max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            data-em-state="empty"
          >
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="empty">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none! first:mx-auto! first:mt-auto! first:mb-0!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/magnifying-glass.webp"
                width="140"
                height="140"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-auto mt-4 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[20px]/[28px] tracking-[-.02em] [font-feature-settings:normal] [&:has(+.cf-ec-acts)]:mb-0"
              >
                Nothing found for lamp
              </h3>
              <div
                className="cf-ec-acts flex flex-wrap items-center justify-center gap-4 min-h-9.5 mt-3 mb-auto"
              >
                <button
                  data-part="clear-the-search"
                  className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                  type="button"
                  data-em-to="clear"
                >
                  Clear the search
                </button>
              </div>
            </div>
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="clear" hidden>
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none! first:mx-auto! first:mt-auto! first:mb-0!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/desk-lamp.webp"
                width="140"
                height="140"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-auto mt-4 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[20px]/[28px] tracking-[-.02em] [font-feature-settings:normal] [&:has(+.cf-ec-acts)]:mb-0"
              >
                48 products
              </h3>
              <div
                className="cf-ec-acts flex flex-wrap items-center justify-center gap-4 min-h-9.5 mt-3 mb-auto"
              >
                <button
                  data-part="search-again"
                  className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                  type="button"
                  data-em-to="empty"
                >
                  Search again
                </button>
              </div>
            </div>
          </article>
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6 overflow-hidden rounded-[24px] bg-(--surface-sunk) text-(--ink) text-center isolate max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            data-em-state="off"
          >
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="off">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none! first:mx-auto! first:mt-auto! first:mb-0!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/plug.webp"
                width="140"
                height="140"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-auto mt-4 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[20px]/[28px] tracking-[-.02em] [font-feature-settings:normal] [&:has(+.cf-ec-acts)]:mb-0"
              >
                No connection
              </h3>
              <div
                className="cf-ec-acts flex flex-wrap items-center justify-center gap-4 min-h-9.5 mt-3 mb-auto"
              >
                <button
                  data-part="option"
                  className="inline-flex items-center justify-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 text-[14px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&&&]:bg-(--surface-chip) [&&&]:text-(--ink-strong) [&&]:hover:bg-(--surface-hover)"
                  type="button"
                  data-em-to="on"
                  data-em-busy=""
                >
                  Try again
                </button>
              </div>
            </div>
            <div className="flex [&&&]:flex-col [&&&]:flex-1" data-when="on" hidden>
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [.cf-ec--mid>[data-when]>&]:-mt-1.5 [.cf-ec--mid>[data-when]>&]:mr-0 [.cf-ec--mid>[data-when]>&]:mb-auto [.cf-ec--mid>[data-when]>&]:-ml-1.5 motion-reduce:animate-none! motion-reduce:transition-none! first:mx-auto! first:mt-auto! first:mb-0!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/router.webp"
                width="140"
                height="140"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3
                className="mx-0 mb-auto mt-4 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[20px]/[28px] tracking-[-.02em] [font-feature-settings:normal] [&:has(+.cf-ec-acts)]:mb-0"
              >
                You are online again
              </h3>
              <div
                className="cf-ec-acts flex flex-wrap items-center justify-center gap-4 min-h-9.5 mt-3 mb-auto"
              >
                <button
                  data-part="disconnect"
                  className="py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:color_.15s,scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong)"
                  type="button"
                  data-em-to="off"
                >
                  Disconnect
                </button>
              </div>
            </div>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-6 min-w-0 p-6 overflow-hidden rounded-[24px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(90%_80%_at_0%_100%,#ffc983_0%,transparent_70%),radial-gradient(80%_80%_at_100%_0%,#fff3cf_0%,transparent_70%),linear-gradient(#ffe3ae,#ffe3ae)] max-[560px]:p-5 max-[560px]:rounded-[24px] [&&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <div className="flex-1 flex! flex-row! items-center gap-6 max-[560px]:gap-3">
              <img
                className="block flex-none my-0 mr-0 -ml-2 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-24 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/map.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div className="flex-1 min-w-0">
                <h3
                  className="m-0 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal] max-[560px]:text-[20px]/[24px]"
                >
                  This page has moved
                </h3>
                <div className="cf-ec-acts flex flex-wrap items-center gap-4 mt-4">
                  <button
                    data-part="option"
                    className="inline-flex items-center justify-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 text-[14px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&&&]:bg-(--surface-chip) [&&&]:text-(--ink-strong) [&&]:hover:bg-(--surface-hover)"
                    type="button"
                    aria-pressed="false"
                    data-em-press=""
                  >
                    To the front page
                  </button>
                </div>
              </div>
            </div>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-6 min-w-0 p-6 overflow-hidden rounded-[24px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(90%_80%_at_100%_100%,#8fd9c4_0%,transparent_72%),radial-gradient(80%_80%_at_0%_0%,#f3f8d8_0%,transparent_70%),linear-gradient(#cdeee1,#cdeee1)] max-[560px]:p-5 max-[560px]:rounded-[24px] [&&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <div className="flex-1 flex! flex-row! items-center gap-6 max-[560px]:gap-3">
              <img
                className="block flex-none my-0 mr-0 -ml-2 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-24 motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/receipt.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div className="flex-1 min-w-0">
                <h3
                  className="m-0 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal] max-[560px]:text-[20px]/[24px]"
                >
                  Paid
                </h3>
                <p
                  className="mx-0 mt-1.5 mb-0 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
                >
                  $64.00 on December 21.
                </p>
                <div className="cf-ec-acts flex flex-wrap items-center gap-4 mt-4">
                  <button
                    data-part="option"
                    className="inline-flex items-center justify-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 text-[14px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&&&]:bg-(--surface-chip) [&&&]:text-(--ink-strong) [&&]:hover:bg-(--surface-hover)"
                    type="button"
                    aria-pressed="false"
                    data-em-press=""
                  >
                    See the invoice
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
