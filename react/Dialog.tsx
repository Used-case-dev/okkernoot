// @ts-nocheck
"use client";
/* Dialog from Okkernoot, https://okkernoot.dev/lib/#/c/Dialog. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Dialog() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var d = query(".cf-dialog"),
      s = query(".cf-scrim"),
      w = d.parentNode,
      b = d.querySelectorAll("button"),
      o = document.createElement("button"); o.dataset.part = "delete-project";
    o.className = "inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]";
    o.type = "button";
    o.textContent = "Delete project";
    o.style.position = "absolute";
    o.hidden = true;
    w.appendChild(o);
    d.setAttribute("role", "alertdialog");
    d.setAttribute("aria-modal", "true");
    function set(v) {
      d.hidden = s.hidden = !v;
      d.style.display = s.style.display = v ? "" : "none";
      o.hidden = v;
      (v ? b[0] : o).focus({ preventScroll: true });
    }
    b[0].onclick = function () {
      ContentFirst.smooth(function () {
        set(false);
      });
    };
    b[1].onclick = function () {
      ContentFirst.smooth(function () {
        set(false);
      });
      ContentFirst.toast("Project deleted");
    };
    o.onclick = function () {
      set(true);
    };
    onPage(document, "keydown", function (e) {
      if (e.key === "Escape" && o.hidden) set(false);
    });
  }), []);
  return (
    <div className="okk" data-okk="Dialog" ref={root}>
      <div
        style={{ position: "relative", minHeight: "max(300px, 100vh)", display: "grid", placeItems: "center" }}
      >
        <div
          className="cf-scrim absolute inset-0 bg-[rgba(10,10,11,.18)] backdrop-blur-[2px] animate-[cf-fade_var(--dur-base)_ease_backwards] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none"
        />
        <div
          className="cf-dialog relative w-[min(420px,100%)] p-6 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] max-[480px]:w-[calc(100%_-_32px)] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none"
        >
          <div
            className="mx-0 mt-0 mb-1.5 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
          >
            Delete project?
          </div>
          <p
            className="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ fontSize: "14px" }}
          >
            Project framework and its 11 tasks will be deleted. You cannot undo this.
          </p>
          <div className="flex justify-end gap-2 mt-6">
            <button
              data-part="cancel"
              className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[13.5px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            >
              Cancel
            </button>
            <button
              data-part="delete"
              className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-[#c4332d] text-[13.5px]/[20px] font-medium text-white whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-[#c4332d] [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
