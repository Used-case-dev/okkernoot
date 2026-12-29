// @ts-nocheck
"use client";
/* SelectionToolbar from Okkernoot, https://okkernoot.dev/lib/#/c/SelectionToolbar. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./SelectionToolbar.css";

export function SelectionToolbar() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var L = query("#st"),
      T = query("#stb"),
      n = T.querySelector("b");
    function draw() {
      var on = L.querySelectorAll("input:checked").length;
      L.querySelectorAll("label").forEach(function (l) {
        l.classList.toggle("is-sel", l.querySelector("input").checked);
      });
      n.textContent = on + " selected";
      T.classList.toggle("is-on", on > 0);
    }
    L.addEventListener("change", draw);
    function clear() {
      L.querySelectorAll("input").forEach(function (x) {
        x.checked = false;
      });
      draw();
    }
    T.addEventListener("click", function (e) {
      var b = e.target.closest(".cf-btn");
      if (!b) return;
      var a = b.querySelector("[data-a]").dataset.a,
        on = [].filter.call(L.querySelectorAll("label"), function (l) {
          return l.querySelector("input").checked;
        }),
        w = on.length === 1 ? "1 invoice" : on.length + " invoices";
      if (a === "e") {
        ContentFirst.toast(w + " downloaded");
        clear();
      }
      if (a === "l") {
        e.stopPropagation();
        ContentFirst.menu(b, ["Paid", "Waiting for client", "Check again"], function (x) {
          on.forEach(function (l) {
            var s = l.querySelectorAll("span")[1].querySelector("small");
            s.textContent = s.textContent.split(" · ")[0] + " · " + x;
          });
          clear();
        });
      }
      if (a === "d") {
        on.forEach(function (l) {
          l.hidden = true;
          l.style.display = "none";
        });
        clear();
        ContentFirst.toast(w + " deleted", "Undo", function () {
          on.forEach(function (l) {
            l.hidden = false;
            l.style.display = "";
          });
        });
      }
    });
    T.querySelector("[data-x]").onclick = clear;
    onPage(document, "keydown", function (e) {
      if (e.key === "Escape") clear();
    });
    draw();
  }), []);
  return (
    <div className="okk" data-okk="SelectionToolbar" ref={root}>
      <div
        style={{ position: "relative", height: "400px", padding: "22px 28px", width: "100%", maxWidth: "704px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="m-0 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
          style={{ marginBottom: "10px" }}
        >
          Invoices
        </div>
        <div
          className="flex flex-col [&>label]:py-0 [&>label]:px-2 [&>label]:my-0 [&>label]:-mx-2 [&>label]:gap-3 [&>label]:rounded-(--radius-md) [&>label]:text-[14px]/[20px] [&>label]:flex [&>label]:items-center [&>label]:min-h-12 [&>label]:cursor-pointer [&>label]:[transition:background-color_var(--dur-fast)] [&>label]:font-normal [&>label]:text-(--ink-strong) [&>label]:[font-feature-settings:normal] [&_small]:text-[14px] [&_small]:text-(--ink-muted) [&>label+label]:shadow-[0_-1px_0_var(--line)] [&>label:hover]:bg-(--surface-hover) [&&>label.is-sel]:bg-(--surface-sunk) [&>label>span:not(.cf-check)]:flex-1"
          id="st"
          style={{ maxWidth: "640px" }}
        >
          <label>
            <span
              className="cf-check flex flex-none items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="option" type="checkbox" defaultChecked />
            </span>
            <span>2026-118{" "}<small>Light Room</small></span>
            <small>$640</small>
          </label>
          <label>
            <span
              className="cf-check flex flex-none items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="option" type="checkbox" />
            </span>
            <span>2026-117{" "}<small>Garden Works Hoorn</small></span>
            <small>$1,210</small>
          </label>
          <label>
            <span
              className="cf-check flex flex-none items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="option" type="checkbox" defaultChecked />
            </span>
            <span>2026-116{" "}<small>Smith Bakery</small></span>
            <small>$320</small>
          </label>
          <label>
            <span
              className="cf-check flex flex-none items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="option" type="checkbox" />
            </span>
            <span>2026-115{" "}<small>Clay Atelier</small></span>
            <small>$95</small>
          </label>
          <label>
            <span
              className="cf-check flex flex-none items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="option" type="checkbox" />
            </span>
            <span>2026-114{" "}<small>Jansen Bikes</small></span>
            <small>$410</small>
          </label>
        </div>
        <div
          className="absolute left-1/2 bottom-5 flex items-center gap-1 py-1.5 pr-1.5 pl-3 rounded-(--radius-pill) bg-(--surface-raised) whitespace-nowrap shadow-(--shadow-pop) transform-[translate(-50%,24px)] opacity-0 pointer-events-none [transition:transform_360ms_var(--ease-out),opacity_240ms] max-[520px]:inset-x-3 max-[520px]:transform-[translateY(24px)] max-[520px]:justify-between max-[520px]:pl-3 [&>b]:text-[14px]/[20px] [&>b]:font-medium [&>b]:text-(--ink-strong) [&>b]:mr-2 [&>b]:tabular-nums [&>b]:[font-feature-settings:normal] [&.is-on]:transform-[translate(-50%,0)] [&.is-on]:opacity-100 [&.is-on]:pointer-events-auto max-[520px]:[&&.is-on]:transform-none"
          id="stb"
          role="toolbar"
          aria-label="Selection"
        >
          <b />
          <button
            data-part="export"
            className="cf-btn inline-flex items-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent font-medium text-(--ink) whitespace-nowrap no-underline text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none max-[520px]:py-0 max-[520px]:px-2 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11M8 11l4 4 4-4M5 19h14" />
            </svg>
            <span className="max-[520px]:hidden" data-a="e">Export</span>
          </button>
          <button
            data-part="label"
            className="cf-btn inline-flex items-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent font-medium text-(--ink) whitespace-nowrap no-underline text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none max-[520px]:py-0 max-[520px]:px-2 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 4h9l7 7-9 9-7-7z" />
              <circle cx="8.5" cy="8.5" r="1.3" />
            </svg>
            <span className="max-[520px]:hidden" data-a="l">Label</span>
          </button>
          <button
            data-part="delete"
            className="cf-btn inline-flex items-center gap-(--space-2) h-9 py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent font-medium text-(--ink) whitespace-nowrap no-underline text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none max-[520px]:py-0 max-[520px]:px-2 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            style={{ color: "var(--danger)" }}
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
            </svg>
            <span className="max-[520px]:hidden" data-a="d">Delete</span>
          </button>
          <i className="w-px h-4.5 my-0 mx-1 [background:var(--line)]" />
          <button
            data-part="clear-selection"
            className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
            type="button"
            data-tip="Clear selection"
            data-tip-align="end"
            aria-label="Clear selection"
            data-x=""
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
