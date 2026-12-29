// @ts-nocheck
"use client";
/* SharpButtons from Okkernoot, https://okkernoot.dev/lib/#/c/SharpButtons. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function SharpButtons() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage, repeat }) => {
    var w = query("#sb"), pickOne = function (q) { return w.querySelector(q); }, send = pickOne(".send"), bar = send.querySelector("i"), menu = pickOne(".split ul"), more = pickOne("[data-part=export-kind]"), hold = pickOne(".hold"), p = 0, t = 0;
    for (var i = 0; i < 10; i++) { var u = document.createElement("u"); u.style.setProperty("--i", i); bar.appendChild(u); }
    send.onclick = function () { var s = send.querySelector("span"); if (send.classList.contains("is-on")) return; send.classList.add("is-on"); s.textContent = "Sending"; setTimeout(function () { s.textContent = "Sent"; }, 1350); setTimeout(function () { send.classList.remove("is-on"); s.textContent = "Send €1,240.00"; }, 3000); };
    function open(on) { menu.hidden = !on; more.setAttribute("aria-expanded", on); }
    more.onclick = function () { open(menu.hidden); };
    menu.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; pickOne("[data-part=export]").textContent = "Export as " + b.dataset.k; open(false); more.focus(); };
    onPage(document, "click", function (e) { if (!e.target.closest || !e.target.closest(".x-sb .split")) open(false); }); w.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
    pickOne(".seg").onclick = function (e) { var b = e.target.closest("button"); if (b) [].forEach.call(this.children, function (x) { x.setAttribute("aria-checked", x === b); }); };
    pickOne(".cmd").onclick = function () { var s = this.querySelector("span"); if (navigator.clipboard) navigator.clipboard.writeText("npm i @quay/sdk").catch(function () {}); s.textContent = "Copied"; setTimeout(function () { s.textContent = "Copy"; }, 1500); };
    /* Ten steps in a bit over a second. Let go too early and it is empty again; press once more and the card works again. */
    function step() { p++; hold.style.setProperty("--p", p); if (p >= 10) { stop(); hold.classList.add("is-done"); hold.querySelector("span").textContent = "The card is frozen"; } }
    function start(e) { if (e.type === "keydown" && (e.repeat || (e.key !== " " && e.key !== "Enter"))) return; if (hold.classList.contains("is-done")) { hold.classList.remove("is-done"); hold.querySelector("span").textContent = "Hold to freeze the card"; p = 0; hold.style.setProperty("--p", 0); return; } stop(); t = repeat(step, 120); }
    function stop() { clearInterval(t); t = 0; if (p < 10) { p = 0; hold.style.setProperty("--p", 0); } }
    hold.addEventListener("pointerdown", start); hold.addEventListener("keydown", start); ["pointerup", "pointerleave", "pointercancel", "keyup", "blur"].forEach(function (n) { hold.addEventListener(n, stop); });
  }), []);
  return (
    <div className="okk" data-okk="SharpButtons" ref={root}>
      <div
        className="x-sb relative grid grid-cols-3 gap-px max-w-270 my-0 mx-auto bg-(--h) text-[16px]/[24px] font-normal font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-muted) [--h:color-mix(in_srgb,var(--ink-strong)_12%,transparent)] [--a:#2745f2] [--b:#93a7ff] [--c:#dde4ff] [--w:var(--surface-raised)] [font-feature-settings:normal] shadow-[0_0_0_1px_var(--h)] max-[860px]:grid-cols-2 max-[560px]:grid-cols-[minmax(0,1fr)] [&_button]:p-0 [&_button]:m-0 [&_button]:rounded-none [&_button]:border-0 [&_button]:[font:inherit] [&_button]:bg-transparent [&_button]:bg-none [&_button]:[letter-spacing:inherit] [&_button]:text-inherit [&_button]:[text-align:inherit] [&_button]:cursor-pointer [[data-theme=dark]_&]:[--a:#7890ff] [[data-theme=dark]_&]:[--b:#4a60d6] [[data-theme=dark]_&]:[--c:#28315f] [&_button:focus-visible]:[outline:1px_solid_var(--a)] [&&_button:focus-visible]:[outline-offset:-2px] motion-reduce:[&_*]:[animation-duration:.01s]!"
        id="sb"
      >
        <div
          className="relative grid items-center justify-items-center min-h-47.5 p-6 bg-(--w) max-[560px]:min-h-33"
        >
          <button
            className="b go inline-flex items-center gap-3 h-11 whitespace-nowrap [transition:background-color_.15s,scale_.3s_var(--spring)] [&&]:py-0 [&&]:px-5 [&&]:bg-(--action) [&&]:font-medium [&&]:text-[16px] [&&]:text-(--on-action) [&_i]:gap-0.5 [&_i]:flex [&_i]:before:size-[5px] [&_i]:before:bg-current [&_i]:before:opacity-28 [&_i]:after:size-[5px] [&_i]:after:bg-current [&_i]:after:opacity-100 active:scale-97 [&&]:hover:bg-[color-mix(in_srgb,var(--action)_84%,var(--surface))] [&:hover_i]:before:animate-[xsb_.6s_steps(1)_infinite] [&:hover_i]:after:animate-[xsb_.6s_-.2s_steps(1)_infinite] [.x-sb_.split_.b+&]:py-0 [.x-sb_.split_.b+&]:px-3 [.x-sb_.split_.b+&]:ml-px [.x-sb_.split_.b+&:active]:scale-97"
            type="button"
            data-part="open-an-account"
          >
            Open an account<i aria-hidden="true">
              <b
                className="content-[''] size-[5px] bg-current opacity-28 [.go:hover_&]:animate-[xsb_.6s_-.4s_steps(1)_infinite]"
              />
            </i>
          </button>
        </div>
        <div
          className="relative grid items-center justify-items-center min-h-47.5 p-6 bg-(--w) max-[560px]:min-h-33"
        >
          <button
            className="b send relative inline-flex items-center justify-center gap-3 h-11 min-w-47.5 whitespace-nowrap [transition:background-color_.15s,scale_.3s_var(--spring)] [&&]:py-0 [&&]:px-5 [&&]:bg-(--action) [&&]:font-medium [&&]:text-[16px] [&&]:text-(--on-action) [&_i]:px-0.5 [&_i]:inset-x-0 [&_i]:gap-0.5 [&_i]:absolute [&_i]:top-auto [&_i]:bottom-0 [&_i]:flex [&_i]:h-1 [&_i]:pt-0 [&_i]:pb-0.5 [&_i_u]:flex-1 [&_i_u]:bg-(--b) [&_i_u]:opacity-0 active:scale-97 [&&]:hover:bg-[color-mix(in_srgb,var(--action)_84%,var(--surface))] [&.is-on_i_u]:animate-[xsb2_1.3s_steps(1)_forwards] [&.is-on_i_u]:[animation-delay:calc(var(--i)_*_120ms)] [.x-sb_.split_.b+&]:py-0 [.x-sb_.split_.b+&]:px-3 [.x-sb_.split_.b+&]:ml-px [.x-sb_.split_.b+&:active]:scale-97"
            type="button"
            data-part="send"
          >
            <span aria-live="polite">Send €1,240.00</span>
            <i aria-hidden="true" />
          </button>
        </div>
        <div
          className="relative grid items-center justify-items-center min-h-47.5 p-6 bg-(--w) max-[560px]:min-h-33"
        >
          <div
            className="split relative flex [&&_li_button]:py-2 [&&_li_button]:px-4 [&_li_button]:flex [&_li_button]:justify-between [&_li_button]:w-full [&_li_button]:text-(--ink-strong) [&_li_button:hover]:bg-(--surface-sunk)"
          >
            <button
              className="b inline-flex items-center gap-3 h-11 bg-transparent bg-none whitespace-nowrap [transition:background-color_.15s,scale_.3s_var(--spring)] shadow-[inset_0_0_0_1px_var(--h)] [&&]:py-0 [&&]:px-5 [&&]:font-medium [&&]:text-[16px] [&&]:text-(--ink-strong) active:scale-97 hover:bg-(--surface-sunk) [.x-sb_.split_.b+&]:py-0 [.x-sb_.split_.b+&]:px-3 [.x-sb_.split_.b+&]:ml-px [.x-sb_.split_.b+&:active]:scale-97"
              type="button"
              data-part="export"
            >
              Export as CSV
            </button>
            <button
              className="b inline-flex items-center gap-3 h-11 bg-transparent bg-none whitespace-nowrap [transition:background-color_.15s,scale_.3s_var(--spring)] shadow-[inset_0_0_0_1px_var(--h)] [&&]:font-medium [&&]:text-[16px] [&&]:text-(--ink-strong) hover:bg-(--surface-sunk) [&&&]:py-0 [&&&]:px-3 [&&]:ml-px active:scale-97"
              type="button"
              data-part="export-kind"
              aria-label="Another kind of file"
              aria-expanded="false"
            >
              <svg
                className="block"
                viewBox="0 0 12 12"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M2 4.500l4 4 4-4" />
              </svg>
            </button>
            <ul
              className="absolute inset-x-0 top-[calc(100%_+_6px)] z-2 m-0 p-0 bg-(--w) list-none shadow-(--shadow-pop) [&[hidden]]:hidden"
              hidden
            >
              <li>
                <button type="button" data-part="kind" data-k="CSV">
                  CSV<small
                    className="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-faint)"
                  >
                    .csv
                  </small>
                </button>
              </li>
              <li className="shadow-[0_-1px_0_var(--h)]">
                <button type="button" data-part="kind" data-k="Excel">
                  Excel<small
                    className="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-faint)"
                  >
                    .xlsx
                  </small>
                </button>
              </li>
              <li className="shadow-[0_-1px_0_var(--h)]">
                <button type="button" data-part="kind" data-k="PDF">
                  PDF<small
                    className="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-faint)"
                  >
                    .pdf
                  </small>
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div
          className="relative grid items-center justify-items-center min-h-47.5 p-6 bg-(--w) max-[560px]:min-h-33"
        >
          <div
            className="seg flex shadow-[inset_0_0_0_1px_var(--h)] [&&_button]:py-0 [&&_button]:px-5 [&_button]:h-11 [&_button+button]:shadow-[-1px_0_0_var(--h)] [&_[aria-checked=true]]:bg-(--action) [&_button:active]:scale-97 [&_button:hover]:text-(--ink-strong) [&_[aria-checked=true]]:text-(--on-action)!"
            role="radiogroup"
            aria-label="Period"
          >
            <button type="button" role="radio" data-part="period" aria-checked="false">Day</button>
            <button type="button" role="radio" data-part="period" aria-checked="true">Week</button>
            <button type="button" role="radio" data-part="period" aria-checked="false">Month</button>
            <button type="button" role="radio" data-part="period" aria-checked="false">Year</button>
          </div>
        </div>
        <div
          className="relative grid items-center justify-items-center min-h-47.5 p-6 bg-(--w) max-[560px]:min-h-33"
        >
          <button
            className="cmd flex items-center gap-4 h-11 shadow-[inset_0_0_0_1px_var(--h)] [&&]:py-0 [&&]:text-[16px]/[20px] [&&]:pr-1.5 [&&]:pl-4 [&&]:font-normal [&&]:font-(family-name:--font-mono) [&&]:tracking-normal [&&]:text-(--ink-strong) [&_span]:py-0 [&_span]:px-2 [&_span]:text-[14px]/[20px] [&_span]:grid [&_span]:items-center [&_span]:justify-items-center [&_span]:min-w-17 [&_span]:h-8.5 [&_span]:bg-(--surface-sunk) [&_span]:font-medium [&_span]:font-(family-name:--font-sans) active:scale-97 [&:hover_span]:bg-(--surface-chip)"
            type="button"
            data-part="copy-command"
          >
            npm i @quay/sdk<span aria-live="polite">Copy</span>
          </button>
        </div>
        <div
          className="relative grid items-center justify-items-center min-h-47.5 p-6 bg-(--w) max-[560px]:min-h-33"
        >
          <button
            className="b hold relative inline-flex items-center justify-center gap-3 h-11 min-w-51.5 bg-transparent bg-none whitespace-nowrap [transition:background-color_.15s,scale_.3s_var(--spring)] shadow-[inset_0_0_0_1px_var(--h)] touch-none select-none [&&]:py-0 [&&]:px-5 [&&]:font-medium [&&]:text-[16px] [&&]:text-(--ink-strong) [&>i]:inset-0 [&>i]:absolute [&>i]:w-[calc(var(--p,0)_*_10%)] [&>i]:bg-(--c) [&>span]:relative active:scale-97 hover:bg-(--surface-sunk) [&.is-done>i]:w-full [.x-sb_.split_.b+&]:py-0 [.x-sb_.split_.b+&]:px-3 [.x-sb_.split_.b+&]:ml-px [.x-sb_.split_.b+&:active]:scale-97"
            type="button"
            data-part="hold-to-freeze"
          >
            <i aria-hidden="true" />
            <span aria-live="polite">Hold to freeze the card</span>
          </button>
        </div>
      </div>
    </div>
  );
}
