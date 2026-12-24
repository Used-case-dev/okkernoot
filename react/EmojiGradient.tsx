// @ts-nocheck
"use client";
/* EmojiGradient from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiGradient. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiGradient.css";

export function EmojiGradient() {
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
    <div className="okk" data-okk="EmojiGradient" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="grid grid-cols-12 gap-4 font-(family-name:--font-sans) max-[560px]:gap-3">
          <article
            className="cf-ec relative flex flex-col col-span-7 min-w-0 min-h-93 p-6.5 overflow-hidden rounded-[28px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(75%_90%_at_100%_100%,#86bbff_0%,transparent_68%),radial-gradient(80%_90%_at_0%_100%,#ffc2a3_0%,transparent_70%),radial-gradient(90%_90%_at_70%_0%,#ffd9a0_0%,transparent_72%),linear-gradient(#ffcdb4,#ffcdb4)] max-[560px]:p-5 max-[560px]:rounded-[24px] max-[560px]:min-h-85 [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <h3
              className="max-w-67.5 m-0 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[32px]/[36px] tracking-[-.038em] [font-feature-settings:normal] max-[560px]:text-[27px]/[31px] max-[560px]:max-w-57.5"
            >
              Order today, at your door tomorrow
            </h3>
            <button
              data-part="see-delivery-times"
              className="relative grid items-center justify-items-center size-10.5 mt-4.5 p-0 rounded-full border-0 bg-[rgba(255,255,255,.72)] text-[#0a0a0b] cursor-pointer [transition:background-color_.2s,transform_.2s_var(--ease-out)] [&>span]:[grid-area:1_/_1] [&>span]:grid [&>span]:[transition:opacity_.2s,transform_.3s_var(--ease-spring)] [&>span+span]:opacity-0 [&>span+span]:transform-[scale(.5)_rotate(-30deg)] hover:bg-white active:transform-[scale(.94)] [&[aria-pressed=true]>span+span]:opacity-100 [&[aria-pressed=true]>span+span]:transform-none [&[aria-pressed=true]>span:first-child]:opacity-0 [&[aria-pressed=true]>span:first-child]:transform-[scale(.5)_rotate(-30deg)]"
              type="button"
              aria-label="See the delivery times"
              data-tip="Delivery times"
              aria-pressed="false"
              data-em-press=""
            >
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
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <img
              className="cf-em absolute -right-5.5 -bottom-6.5 -z-1 block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-59 [@media(hover:hover)]:[.cf-ec:hover>&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/delivery-van.webp"
              width="340"
              height="340"
              alt=""
              loading="lazy"
              draggable="false"
            />
            <img
              className="cf-em absolute left-8.5 bottom-11 block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] transform-[rotate(-9deg)] max-[560px]:size-18.5 max-[560px]:left-4.5 max-[560px]:bottom-6.5 [@media(hover:hover)]:[.cf-ec:hover>&]:transform-[rotate(-3deg)_translate(6px,-10px)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/cardboard-box.webp"
              width="104"
              height="104"
              alt=""
              loading="lazy"
              draggable="false"
            />
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-5 min-w-0 min-h-93 p-6.5 overflow-hidden rounded-[28px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_100%_100%,#ffb9a8_0%,transparent_66%),radial-gradient(90%_90%_at_0%_0%,#d9ecff_0%,transparent_70%),linear-gradient(180deg,#b9dbff,#c9e2ff)] max-[560px]:p-5 max-[560px]:rounded-[24px] max-[560px]:min-h-85 [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <h3
              className="max-w-67.5 m-0 font-normal font-(family-name:--font-sans) text-(--ink-strong) text-balance text-[32px]/[36px] tracking-[-.038em] [font-feature-settings:normal] max-[560px]:text-[27px]/[31px] max-[560px]:max-w-57.5"
            >
              Your week is ready
            </h3>
            <img
              className="cf-em absolute -right-5.5 -bottom-6.5 -z-1 block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] max-[560px]:size-59 [@media(hover:hover)]:[.cf-ec:hover>&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/calendar.webp"
              width="250"
              height="250"
              alt=""
              loading="lazy"
              draggable="false"
            />
            <img
              className="cf-em absolute left-6 bottom-6.5 block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] transform-[rotate(-8deg)] max-[560px]:size-18.5 max-[560px]:left-4.5 max-[560px]:bottom-6.5 [@media(hover:hover)]:[.cf-ec:hover>&]:transform-[rotate(3deg)_translateY(-10px)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/alarm-clock.webp"
              width="96"
              height="96"
              alt=""
              loading="lazy"
              draggable="false"
            />
          </article>
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6.5 overflow-hidden rounded-[28px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_100%_0%,#ffd9b8_0%,transparent_68%),radial-gradient(90%_80%_at_0%_100%,#ffa9b4_0%,transparent_72%),linear-gradient(#ffd0d2,#ffd0d2)] max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <img
              className="cf-em block flex-none mx-auto mt-auto mb-3.5 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [@media(hover:hover)]:[.cf-ec:hover>&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/gift.webp"
              width="190"
              height="190"
              alt=""
              loading="lazy"
              draggable="false"
            />
            <h3
              className="m-0 text-[24px]/[29px] font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
            >
              A present for your team
            </h3>
          </article>
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6.5 overflow-hidden rounded-[28px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(90%_80%_at_0%_100%,#8fc7f8_0%,transparent_70%),radial-gradient(80%_80%_at_100%_0%,#ffe3d2_0%,transparent_66%),linear-gradient(#cfe5f7,#cfe5f7)] max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <img
              className="cf-em block flex-none mx-auto mt-auto mb-3.5 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [@media(hover:hover)]:[.cf-ec:hover>&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/headphones.webp"
              width="190"
              height="190"
              alt=""
              loading="lazy"
              draggable="false"
            />
            <h3
              className="m-0 text-[24px]/[29px] font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
            >
              Keep listening
            </h3>
          </article>
          <article
            className="cf-ec cf-ec--mid relative flex flex-col col-span-4 min-w-0 min-h-74 p-6.5 overflow-hidden rounded-[28px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_0%_100%,#a8dc9b_0%,transparent_72%),radial-gradient(80%_80%_at_100%_0%,#fff0a8_0%,transparent_70%),linear-gradient(#d9efc0,#d9efc0)] max-[960px]:min-h-62.5 max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <img
              className="cf-em block flex-none mx-auto mt-auto mb-3.5 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [@media(hover:hover)]:[.cf-ec:hover>&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/light-bulb.webp"
              width="190"
              height="190"
              alt=""
              loading="lazy"
              draggable="false"
            />
            <h3
              className="m-0 text-[24px]/[29px] font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
            >
              Green power at home
            </h3>
          </article>
        </div>
      </div>
    </div>
  );
}
