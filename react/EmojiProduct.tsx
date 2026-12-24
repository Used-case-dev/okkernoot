// @ts-nocheck
"use client";
/* EmojiProduct from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiProduct. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiProduct.css";

export function EmojiProduct() {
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
    <div className="okk" data-okk="EmojiProduct" ref={root}>
      <div style={{ padding: "24px" }}>
        <div
          className="grid grid-cols-12 gap-4 font-(family-name:--font-sans) max-[560px]:gap-3"
          data-em-shop=""
        >
          <article
            className="cf-ep col-span-3 min-w-0 max-[960px]:col-span-6 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px]"
          >
            <div
              className="relative grid items-center justify-items-center aspect-square overflow-hidden rounded-[28px] [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(90%_80%_at_0%_100%,#8fc7f8_0%,transparent_70%),radial-gradient(80%_80%_at_100%_0%,#ffe3d2_0%,transparent_66%),linear-gradient(#cfe5f7,#cfe5f7)] isolate max-[560px]:rounded-[24px] after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light"
            >
              <img
                className="block flex-none w-[68%] h-auto object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [@media(hover:hover)]:[.cf-ep:hover_&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/headphones.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <button
                data-part="option"
                className="absolute right-3 bottom-3 grid items-center justify-items-center size-10.5 m-0 p-0 rounded-full border-0 bg-[rgba(255,255,255,.72)] text-[#0a0a0b] cursor-pointer [transition:background-color_.2s,transform_.2s_var(--ease-out)] [&>span]:[grid-area:1_/_1] [&>span]:grid [&>span]:[transition:opacity_.2s,transform_.3s_var(--ease-spring)] [&>span+span]:opacity-0 [&>span+span]:transform-[scale(.5)_rotate(-30deg)] hover:bg-white active:transform-[scale(.94)] [&[aria-pressed=true]>span+span]:opacity-100 [&[aria-pressed=true]>span+span]:transform-none [&[aria-pressed=true]>span:first-child]:opacity-0 [&[aria-pressed=true]>span:first-child]:transform-[scale(.5)_rotate(-30deg)]"
                type="button"
                aria-pressed="true"
                aria-label="Nova headphones in the bag"
                data-tip="In the bag"
                data-em-add="headphones"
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
                    <path d="M12 5v14M5 12h14" />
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
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </button>
            </div>
            <div
              className="flex justify-between gap-2.5 px-1.5 pt-3 pb-2.5 text-[15px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal] max-[560px]:gap-0 max-[560px]:flex-col [&_span]:text-(--ink-muted) [&_span]:whitespace-nowrap"
            >
              <b className="font-normal">Nova headphones</b>
              <span>$129</span>
            </div>
          </article>
          <article
            className="cf-ep col-span-3 min-w-0 max-[960px]:col-span-6 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px]"
          >
            <div
              className="relative grid items-center justify-items-center aspect-square overflow-hidden rounded-[28px] [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_0%_100%,#a8dc9b_0%,transparent_72%),radial-gradient(80%_80%_at_100%_0%,#fff0a8_0%,transparent_70%),linear-gradient(#d9efc0,#d9efc0)] isolate max-[560px]:rounded-[24px] after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light"
            >
              <img
                className="block flex-none w-[68%] h-auto object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [@media(hover:hover)]:[.cf-ep:hover_&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/backpack.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <button
                data-part="option"
                className="absolute right-3 bottom-3 grid items-center justify-items-center size-10.5 m-0 p-0 rounded-full border-0 bg-[rgba(255,255,255,.72)] text-[#0a0a0b] cursor-pointer [transition:background-color_.2s,transform_.2s_var(--ease-out)] [&>span]:[grid-area:1_/_1] [&>span]:grid [&>span]:[transition:opacity_.2s,transform_.3s_var(--ease-spring)] [&>span+span]:opacity-0 [&>span+span]:transform-[scale(.5)_rotate(-30deg)] hover:bg-white active:transform-[scale(.94)] [&[aria-pressed=true]>span+span]:opacity-100 [&[aria-pressed=true]>span+span]:transform-none [&[aria-pressed=true]>span:first-child]:opacity-0 [&[aria-pressed=true]>span:first-child]:transform-[scale(.5)_rotate(-30deg)]"
                type="button"
                aria-pressed="true"
                aria-label="North backpack in the bag"
                data-tip="In the bag"
                data-em-add="backpack"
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
                    <path d="M12 5v14M5 12h14" />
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
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </button>
            </div>
            <div
              className="flex justify-between gap-2.5 px-1.5 pt-3 pb-2.5 text-[15px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal] max-[560px]:gap-0 max-[560px]:flex-col [&_span]:text-(--ink-muted) [&_span]:whitespace-nowrap"
            >
              <b className="font-normal">North backpack</b>
              <span>$89</span>
            </div>
          </article>
          <article
            className="cf-ep col-span-3 min-w-0 max-[960px]:col-span-6 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px]"
          >
            <div
              className="relative grid items-center justify-items-center aspect-square overflow-hidden rounded-[28px] [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(90%_80%_at_0%_100%,#ffc983_0%,transparent_70%),radial-gradient(80%_80%_at_100%_0%,#fff3cf_0%,transparent_70%),linear-gradient(#ffe3ae,#ffe3ae)] isolate max-[560px]:rounded-[24px] after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light"
            >
              <img
                className="block flex-none w-[68%] h-auto object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [@media(hover:hover)]:[.cf-ep:hover_&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/desk-lamp.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <button
                data-part="option"
                className="absolute right-3 bottom-3 grid items-center justify-items-center size-10.5 m-0 p-0 rounded-full border-0 bg-[rgba(255,255,255,.72)] text-[#0a0a0b] cursor-pointer [transition:background-color_.2s,transform_.2s_var(--ease-out)] [&>span]:[grid-area:1_/_1] [&>span]:grid [&>span]:[transition:opacity_.2s,transform_.3s_var(--ease-spring)] [&>span+span]:opacity-0 [&>span+span]:transform-[scale(.5)_rotate(-30deg)] hover:bg-white active:transform-[scale(.94)] [&[aria-pressed=true]>span+span]:opacity-100 [&[aria-pressed=true]>span+span]:transform-none [&[aria-pressed=true]>span:first-child]:opacity-0 [&[aria-pressed=true]>span:first-child]:transform-[scale(.5)_rotate(-30deg)]"
                type="button"
                aria-pressed="false"
                aria-label="Arc desk lamp in the bag"
                data-tip="In the bag"
                data-em-add="desk-lamp"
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
                    <path d="M12 5v14M5 12h14" />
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
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </button>
            </div>
            <div
              className="flex justify-between gap-2.5 px-1.5 pt-3 pb-2.5 text-[15px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal] max-[560px]:gap-0 max-[560px]:flex-col [&_span]:text-(--ink-muted) [&_span]:whitespace-nowrap"
            >
              <b className="font-normal">Arc desk lamp</b>
              <span>$64</span>
            </div>
          </article>
          <article
            className="cf-ep col-span-3 min-w-0 max-[960px]:col-span-6 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px]"
          >
            <div
              className="relative grid items-center justify-items-center aspect-square overflow-hidden rounded-[28px] [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:rgba(10,10,11,.64)] [--surface-chip:rgba(255,255,255,.62)] [--surface-hover:rgba(255,255,255,.9)] [background:radial-gradient(80%_80%_at_100%_0%,#ffd9b8_0%,transparent_68%),radial-gradient(90%_80%_at_0%_100%,#ffa9b4_0%,transparent_72%),linear-gradient(#ffd0d2,#ffd0d2)] isolate max-[560px]:rounded-[24px] after:inset-0 after:absolute after:-z-1 after:pointer-events-none after:[background-image:var(--grain)] after:opacity-30 after:mix-blend-soft-light"
            >
              <img
                className="block flex-none w-[68%] h-auto object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [@media(hover:hover)]:[.cf-ep:hover_&]:transform-[translateY(-6px)_scale(1.035)] motion-reduce:animate-none! motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/armchair.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <button
                data-part="option"
                className="absolute right-3 bottom-3 grid items-center justify-items-center size-10.5 m-0 p-0 rounded-full border-0 bg-[rgba(255,255,255,.72)] text-[#0a0a0b] cursor-pointer [transition:background-color_.2s,transform_.2s_var(--ease-out)] [&>span]:[grid-area:1_/_1] [&>span]:grid [&>span]:[transition:opacity_.2s,transform_.3s_var(--ease-spring)] [&>span+span]:opacity-0 [&>span+span]:transform-[scale(.5)_rotate(-30deg)] hover:bg-white active:transform-[scale(.94)] [&[aria-pressed=true]>span+span]:opacity-100 [&[aria-pressed=true]>span+span]:transform-none [&[aria-pressed=true]>span:first-child]:opacity-0 [&[aria-pressed=true]>span:first-child]:transform-[scale(.5)_rotate(-30deg)]"
                type="button"
                aria-pressed="false"
                aria-label="Luna armchair in the bag"
                data-tip="In the bag"
                data-em-add="armchair"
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
                    <path d="M12 5v14M5 12h14" />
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
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </button>
            </div>
            <div
              className="flex justify-between gap-2.5 px-1.5 pt-3 pb-2.5 text-[15px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal] max-[560px]:gap-0 max-[560px]:flex-col [&_span]:text-(--ink-muted) [&_span]:whitespace-nowrap"
            >
              <b className="font-normal">Luna armchair</b>
              <span>$349</span>
            </div>
          </article>
          <article
            className="cf-ec cf-ec--plain relative flex flex-row col-span-7 justify-between min-w-0 min-h-82.5 p-6.5 overflow-hidden rounded-[28px] bg-(--surface-sunk) text-(--ink) isolate max-[560px]:p-5 max-[560px]:rounded-[24px] max-[560px]:min-h-0 [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
            data-em-hue-card=""
          >
            <div>
              <h3
                className="m-0 font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance text-[30px]/[34px] [font-feature-settings:normal] max-[560px]:text-[24px]"
              >
                Alto guitar
              </h3>
              <span
                className="block mt-1.5 text-[17px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                $240
              </span>
              <div
                className="flex gap-2.5 mt-5.5 max-[560px]:gap-0.5 [&_button]:p-0 [&_button]:size-7.5 [&_button]:rounded-full [&_button]:border-0 [&_button]:relative [&_button]:bg-[radial-gradient(circle,var(--c)_0_10px,transparent_10.6px)] [&_button]:bg-transparent [&_button]:shadow-[inset_0_0_0_1.5px_transparent] [&_button]:cursor-pointer [&_button]:transition-[box-shadow] [&_button]:duration-200 [&_button]:ease-[ease] [&_button[aria-checked=true]]:shadow-[inset_0_0_0_1px_var(--ink-strong)]"
                role="radiogroup"
                aria-label="Color"
                data-em-group=""
              >
                <button
                  data-part="color"
                  type="button"
                  role="radio"
                  aria-checked="true"
                  aria-label="Honey"
                  data-tip="Honey"
                  data-em-hue="0deg"
                  style={{ "--c": "#f2a35c" }}
                />
                <button
                  data-part="color"
                  type="button"
                  role="radio"
                  aria-checked="false"
                  aria-label="Sea green"
                  data-tip="Sea green"
                  data-em-hue="118deg"
                  style={{ "--c": "#5cc99a" }}
                />
                <button
                  data-part="color"
                  type="button"
                  role="radio"
                  aria-checked="false"
                  aria-label="Blue"
                  data-tip="Blue"
                  data-em-hue="182deg"
                  style={{ "--c": "#6aa6f2" }}
                />
                <button
                  data-part="color"
                  type="button"
                  role="radio"
                  aria-checked="false"
                  aria-label="Pink"
                  data-tip="Pink"
                  data-em-hue="310deg"
                  style={{ "--c": "#ef7f9d" }}
                />
              </div>
            </div>
            <img
              className="block flex-none my-auto mx-0 object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] [filter:hue-rotate(var(--hue,0deg))] max-[560px]:size-43 max-[560px]:-mr-3.5 motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/realistic/guitar.webp"
              width="290"
              height="290"
              alt=""
              loading="lazy"
              draggable="false"
            />
          </article>
          <article
            className="cf-ec cf-ec--plain relative flex flex-col col-span-5 min-w-0 p-6.5 overflow-hidden rounded-[28px] bg-(--surface-sunk) text-(--ink) isolate max-[560px]:p-5 max-[560px]:rounded-[24px] [&>[data-when]]:flex [&>[data-when]]:flex-col [&>[data-when]]:flex-1 [&>[data-when]]:animate-[cf-em-in_.42s_var(--ease-out)_both] [&.is-nudge]:animate-[cf-em-nudge_.4s_var(--ease-out)] max-[960px]:col-span-12 [&_button:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_button:focus-visible]:[outline-offset:2px] [&&_[role]:focus-visible]:[outline:1px_solid_#0a0a0b] [&&_[role]:focus-visible]:[outline-offset:2px] motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! [&>[data-when][hidden]]:hidden!"
          >
            <h3
              className="m-0 text-[24px]/[29px] font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal]"
            >
              Bag
            </h3>
            <ul className="grid gap-1 mx-0 mt-3.5 mb-0 p-0 list-none [&_li>span]:flex-1 [&_li>span]:min-w-0">
              <li
                className="flex items-center gap-3.5 min-h-14 text-[15.5px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
                data-em-row="headphones"
                data-price="129"
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/headphones.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Nova headphones</span>
                <b className="font-normal text-[14px] text-(--ink-muted) whitespace-nowrap">$129</b>
              </li>
              <li
                className="flex items-center gap-3.5 min-h-14 text-[15.5px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
                data-em-row="backpack"
                data-price="89"
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/backpack.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>North backpack</span>
                <b className="font-normal text-[14px] text-(--ink-muted) whitespace-nowrap">$89</b>
              </li>
              <li
                className="flex items-center gap-3.5 min-h-14 text-[15.5px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
                data-em-row="desk-lamp"
                data-price="64"
                hidden
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/desk-lamp.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Arc desk lamp</span>
                <b className="font-normal text-[14px] text-(--ink-muted) whitespace-nowrap">$64</b>
              </li>
              <li
                className="flex items-center gap-3.5 min-h-14 text-[15.5px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink-strong) animate-[cf-em-in_.35s_var(--ease-out)_both] [font-feature-settings:normal] [&[hidden]]:hidden"
                data-em-row="armchair"
                data-price="349"
                hidden
              >
                <img
                  className="block flex-none object-contain select-none pointer-events-none [transition:transform_.5s_var(--ease-out),opacity_.2s,filter_.5s] motion-reduce:animate-none! motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/armchair.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Luna armchair</span>
                <b className="font-normal text-[14px] text-(--ink-muted) whitespace-nowrap">$349</b>
              </li>
            </ul>
            <div
              className="flex justify-between mt-auto pt-4 text-[16px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
            >
              <span>Total</span>
              <b className="font-normal text-[24px] tracking-[-.03em] text-(--ink-strong)" data-em-total="">$218</b>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
