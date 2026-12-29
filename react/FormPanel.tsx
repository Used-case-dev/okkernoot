// @ts-nocheck
"use client";
/* FormPanel from Okkernoot, https://okkernoot.dev/lib/#/c/FormPanel. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./FormPanel.css";

export function FormPanel() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var K = {
        "figma.com": ["Figma", "Design software, San Francisco", "figma"],
        "notion.so": ["Notion", "Notes and documents, San Francisco", "notion"],
        "stripe.com": ["Stripe", "Payments, Dublin", "stripe"],
        "linear.app": ["Linear", "Planning for software teams", "linear"],
        "slack.com": ["Slack", "Chat for teams", "slack"],
      },
      L = [
        ["Notion", "notion"],
        ["Linear", "linear"],
        ["Slack", "slack"],
        ["GitHub", "github"],
        ["Stripe", "stripe"],
        ["Zoom", "zoom"],
      ],
      w = query("#fp"),
      f = w.querySelector("form"),
      h = w.querySelector(".cf-fpanel-hit"),
      l = query("#fpl");
    function row() {
      l.innerHTML = L.map(function (c) {
        return (
          '<div class="cf-item flex items-center gap-(--space-3) min-h-14 py-2 px-0 [&>div]:flex-1 [&>div]:min-w-0 [&>svg]:text-(--ink-strong) [&[hidden]]:hidden">' +
          (c[1]
            ? '<img src="https://okkernoot.dev/lib/media/brands-color/' + c[1] + '.svg" width="22" height="22" alt="">'
            : '<span class="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip) [&_img]:size-full [&_img]:object-cover [&_img]:block [&_img]:rounded-full">' + c[0][0] + "</span>") +
          '<div><div class="cf-item-t text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"></div></div></div>'
        );
      }).join("");
      l.querySelectorAll(".cf-item-t").forEach(function (t, i) {
        t.textContent = L[i][0];
      });
    }
    function look() {
      var u = f.url.value
          .trim()
          .toLowerCase()
          .replace(/^https?:\/\//, "")
          .replace(/^www\./, "")
          .replace(/\/.*$/, ""),
        k = K[u];
      if (k) {
        h.innerHTML =
          '<img src="https://okkernoot.dev/lib/media/brands-color/' +
          k[2] +
          '.svg" width="26" height="26" alt=""><span>' +
          k[0] +
          "<small>" +
          k[1] +
          "</small></span>";
        f.name.value = k[0];
      } else
        h.innerHTML =
          "<span>" +
          (u.indexOf(".") > 0 ? "We do not know this one yet" : "Type a web address") +
          "<small>" +
          (u.indexOf(".") > 0 ? "Fill in the name yourself" : "For example notion.so") +
          "</small></span>";
      h.dataset.b = k ? k[2] : "";
    }
    function open(o) {
      w.classList.toggle("is-shut", !o);
      f.inert = !o;
      if (o) f.url.focus({ preventScroll: true });
      else w.querySelector("[data-o]").focus({ preventScroll: true });
    }
    f.url.addEventListener("input", look);
    w.addEventListener("click", function (e) {
      if (e.target.closest("[data-o]")) open(true);
      if (e.target.closest("[data-x]")) open(false);
    });
    w.addEventListener("keydown", function (e) {
      if (e.key === "Escape") open(false);
    });
    f.onsubmit = function (e) {
      e.preventDefault();
      if (!f.name.value.trim()) {
        f.name.focus();
        return;
      }
      L.unshift([f.name.value.trim(), h.dataset.b]);
      row();
      open(false);
      ContentFirst.toast("Company added");
    };
    row();
    look();
  }), []);
  return (
    <div className="okk" data-okk="FormPanel" ref={root}>
      <div className="cf-fpanel relative h-160 overflow-hidden bg-(--surface)" id="fp">
        <div
          className="p-6 transition-[filter,opacity] duration-300 ease-[ease] [.cf-fpanel:not(.is-shut)_&]:opacity-50"
        >
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <h2
              className="my-0 mr-auto ml-0 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
              style={{ margin: "0 auto 0 0", font: "400 24px/28px var(--font-sans)", letterSpacing: "-0.04em" }}
            >
              Companies
            </h2>
            <button
              data-part="add-company"
              className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              data-o=""
            >
              Add a company
            </button>
          </div>
          <div className="[&>*+*]:shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden" id="fpl" />
        </div>
        <form
          data-part="add-company"
          className="absolute inset-y-3 right-3 flex flex-col gap-3 w-[min(420px,calc(100%_-_24px))] p-6 overflow-auto rounded-[24px] bg-(--surface-raised) shadow-(--shadow-pop) transition-[transform] duration-450 ease-[cubic-bezier(.3,1.1,.35,1)] max-[480px]:inset-0 max-[480px]:rounded-none max-[480px]:w-full max-[480px]:shadow-none [.cf-fpanel.is-shut_&]:transform-[translateX(calc(100%_+_30px))]"
          aria-label="Add a company"
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              className="m-0 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
              style={{ marginRight: "auto" }}
            >
              New company
            </div>
            <button
              data-part="close"
              className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
              type="button"
              aria-label="Close"
              data-x=""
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
                <path d="m7 7 10 10M17 7 7 17" />
              </svg>
            </button>
          </div>
          <label
            className="grid gap-1.5 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Website<input
              data-part="url"
              className="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
              name="url"
              defaultValue="figma.com"
              autoComplete="off"
            />
          </label>
          <div
            className="cf-fpanel-hit flex items-center gap-3 p-3 rounded-[16px] bg-(--surface-sunk) text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal] [&_small]:text-[12px]/[16px] [&_small]:block [&_small]:font-normal [&_small]:text-(--ink-muted) [&_small]:[font-feature-settings:normal]"
          />
          <div className="grid grid-cols-[1fr_1fr] gap-3">
            <label
              className="grid gap-1.5 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Name<input
                data-part="name"
                className="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
                name="name"
                defaultValue="Figma"
              />
            </label>
            <label
              className="grid gap-1.5 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              People<button
                data-part="more-than"
                className="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [&>span]:overflow-hidden [&>span]:text-ellipsis [&>span]:whitespace-nowrap active:opacity-72 focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
                type="button"
                data-do="menu:1 to 10|11 to 50|51 to 200|More than 200"
                data-set=""
              >
                More than 200{" "}<svg
                  className="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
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
                  <path d="m7 10 5 5 5-5" />
                </svg>
              </button>
            </label>
          </div>
          <label
            className="grid gap-1.5 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Who looks after them<button
              data-part="person"
              className="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [&>span]:overflow-hidden [&>span]:text-ellipsis [&>span]:whitespace-nowrap active:opacity-72 focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
              type="button"
              data-do="menu:Emma Jansen|David Smith|Lina Baker"
              data-set=""
            >
              Emma Jansen{" "}<svg
                className="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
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
                <path d="m7 10 5 5 5-5" />
              </svg>
            </button>
          </label>
          <label
            className="grid gap-1.5 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Note<textarea
              data-part="note"
              className="block w-full min-h-24 py-2 px-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[24px] font-normal text-(--ink) resize-y outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] placeholder:text-(--ink-faint) focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
              rows={3}
              placeholder="How did you meet them?"
            />
          </label>
          <div style={{ display: "flex", gap: "8px", marginTop: "auto", justifyContent: "flex-end" }}>
            <button
              data-part="cancel"
              className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[14px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              data-x=""
            >
              Cancel
            </button>
            <button
              data-part="add"
              className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="submit"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
