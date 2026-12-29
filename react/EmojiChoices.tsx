// @ts-nocheck
"use client";
/* EmojiChoices from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiChoices. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiChoices.css";

export function EmojiChoices() {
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
    <div className="okk" data-okk="EmojiChoices" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="grid grid-cols-12 gap-4 font-(family-name:--font-sans) max-[560px]:gap-3">
          <div
            className="flex col-span-12 gap-1.5 pb-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&_button]:px-2 [&_button]:gap-2 [&_button]:rounded-[24px] [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:flex-[1_0_96px] [&_button]:grid [&_button]:justify-items-center [&_button]:pt-4 [&_button]:pb-3 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-normal [&_button]:font-(family-name:--font-sans) [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:background-color_.2s,color_.2s,scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_[aria-checked=true]]:bg-(--surface-sunk) [&_[aria-checked=true]]:text-(--ink-strong) [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-sunk) [&_button:hover]:text-(--ink-strong) [&_[aria-checked=true]:hover]:bg-(--surface-sunk) [&_[aria-checked=true]:hover]:text-(--ink-strong) motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none!"
            role="radiogroup"
            aria-label="Category"
            data-em-group=""
          >
            <button data-part="category" type="button" role="radio" aria-checked="true">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/house.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Homes</span>
            </button>{" "}
            <button data-part="category" type="button" role="radio" aria-checked="false">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/bed.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Rooms</span>
            </button>{" "}
            <button data-part="category" type="button" role="radio" aria-checked="false">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/sailboat.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Boats</span>
            </button>{" "}
            <button data-part="category" type="button" role="radio" aria-checked="false">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/bicycle.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Bikes</span>
            </button>{" "}
            <button data-part="category" type="button" role="radio" aria-checked="false">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/guitar.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Music</span>
            </button>{" "}
            <button data-part="option" type="button" role="radio" aria-checked="false">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/cake.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Party</span>
            </button>{" "}
            <button data-part="option" type="button" role="radio" aria-checked="false">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/camera.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Photo</span>
            </button>{" "}
            <button data-part="option" type="button" role="radio" aria-checked="false">
              <img
                className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [[aria-checked=true]_&]:animate-[cf-em-hop_.5s_var(--ease-spring)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/coffee-cup.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Cafes</span>
            </button>
          </div>
          <article
            className="cf-ec relative flex flex-col col-span-6 min-w-0 p-6 overflow-hidden rounded-[24px] bg-(--surface-sunk) text-(--ink) isolate max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <h3
              className="m-0 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
            >
              Settings
            </h3>
            <ul
              className="cf-el--set grid gap-1 mx-0 mt-3 mb-0 p-0 list-none [&_li>span]:flex-1 [&_li>span]:min-w-0"
            >
              <li
                className="flex items-center gap-3 min-h-14 text-[16px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/bell.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Notifications</span>
                <button
                  data-part="toggle"
                  className="relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out),scale_.3s_var(--spring)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] active:scale-97 aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]"
                  type="button"
                  role="switch"
                  aria-checked="true"
                  aria-label="Notifications"
                  data-em-switch=""
                />
              </li>
              <li
                className="flex items-center gap-3 min-h-14 text-[16px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/padlock.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Sign in with a code</span>
                <button
                  data-part="toggle"
                  className="relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out),scale_.3s_var(--spring)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] active:scale-97 aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]"
                  type="button"
                  role="switch"
                  aria-checked="true"
                  aria-label="Sign in with a code"
                  data-em-switch=""
                />
              </li>
              <li
                className="flex items-center gap-3 min-h-14 text-[16px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/cloud.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Backup every night</span>
                <button
                  data-part="toggle"
                  className="relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out),scale_.3s_var(--spring)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] active:scale-97 aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]"
                  type="button"
                  role="switch"
                  aria-checked="false"
                  aria-label="Backup every night"
                  data-em-switch=""
                />
              </li>
              <li
                className="flex items-center gap-3 min-h-14 text-[16px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/globe.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Language</span>
                <b className="font-normal text-[14px] text-(--ink-muted) whitespace-nowrap">English</b>
              </li>
            </ul>
          </article>
          <article
            className="cf-ec relative flex flex-col col-span-6 min-w-0 p-6 overflow-hidden rounded-[24px] text-(--ink) isolate [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_0%_0%,#ffe6d4_0%,transparent_70%),radial-gradient(90%_90%_at_100%_100%,#bcdcff_0%,transparent_72%),linear-gradient(#f3e6ea,#f3e6ea)] max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <h3
              className="m-0 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
            >
              Today
            </h3>
            <ul
              className="cf-el--note grid gap-1 mx-0 mt-3 mb-0 p-0 list-none [&_li>span]:flex-1 [&_li>span]:min-w-0"
            >
              <li
                className="flex items-center gap-3 min-h-14 text-[16px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/delivery-van.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Your parcel is on its way</span>
                <time className="font-normal text-[14px] text-(--ink-muted) whitespace-nowrap">5 min</time>
              </li>
              <li
                className="flex items-center gap-3 min-h-14 text-[16px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/speech-bubble.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Nora replied to your design</span>
                <time className="font-normal text-[14px] text-(--ink-muted) whitespace-nowrap">22 min</time>
              </li>
              <li
                className="flex items-center gap-3 min-h-14 text-[16px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/calendar.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Meeting at 11:00</span>
                <time className="font-normal text-[14px] text-(--ink-muted) whitespace-nowrap">1 hour</time>
              </li>
              <li
                className="flex items-center gap-3 min-h-14 text-[16px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/trophy.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>This week's goal is done</span>
                <time className="font-normal text-[14px] text-(--ink-muted) whitespace-nowrap">3 hours</time>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  );
}
