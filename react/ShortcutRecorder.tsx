// @ts-nocheck
"use client";
/* ShortcutRecorder from Okkernoot, https://okkernoot.dev/lib/#/c/ShortcutRecorder. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ShortcutRecorder() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var L = query("#scl"),
      msg = query("#scm"),
      rec = null,
      old = "";
    var N = {
      Meta: "⌘",
      Control: "⌃",
      Alt: "⌥",
      Shift: "⇧",
      ArrowUp: "↑",
      ArrowDown: "↓",
      ArrowLeft: "←",
      ArrowRight: "→",
      Enter: "↵",
      " ": "Space",
    };
    function keys(a) {
      return (
        '<span class="cf-keys inline-flex items-center gap-1">' +
        a
          .map(function (k) {
            return '<span class="cf-key-c inline-grid items-center justify-items-center min-w-6.5 h-6.5 py-0 px-1.5 rounded-[4px] bg-(--surface-raised) text-[12px]/none font-medium font-(family-name:--font-mono) text-(--ink-strong) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [font-feature-settings:normal] [&&]:shadow-[0_0_0_1px_var(--line),0_1px_0_var(--line)]">' + k + "</span>";
          })
          .join("") +
        "</span>"
      );
    }
    function used() {
      return [].map.call(L.querySelectorAll(".cf-shortcut"), function (r) {
        return [r.querySelector(".cf-shortcut-t").textContent, r.querySelector(".cf-shortcut-rec").textContent];
      });
    }
    L.addEventListener("click", function (e) {
      var b = e.target.closest(".cf-shortcut-rec");
      if (!b) return;
      if (rec) {
        rec.classList.remove("is-rec");
        rec.innerHTML = old;
      }
      rec = b;
      old = b.innerHTML;
      b.classList.add("is-rec");
      b.textContent = "Press your keys";
      msg.textContent = "";
    });
    onPage(document, "keydown", function (e) {
      if (!rec) return;
      e.preventDefault();
      if (e.key === "Escape") {
        rec.classList.remove("is-rec");
        rec.innerHTML = old;
        rec = null;
        return;
      }
      if (["Meta", "Control", "Alt", "Shift"].indexOf(e.key) > -1) return;
      var a = [];
      if (e.metaKey) a.push("⌘");
      if (e.ctrlKey) a.push("⌃");
      if (e.altKey) a.push("⌥");
      if (e.shiftKey) a.push("⇧");
      if (!a.length) {
        msg.textContent = "Use a combination with ⌘, ⌃ or ⌥.";
        return;
      }
      a.push(N[e.key] || e.key.toUpperCase());
      var t = a.join(""),
        me = rec.closest(".cf-shortcut").querySelector(".cf-shortcut-t").textContent,
        hit = used().filter(function (u) {
          return u[1] === t && u[0] !== me;
        })[0];
      if (hit) {
        msg.textContent = "Already used for " + hit[0] + ".";
        return;
      }
      rec.classList.remove("is-rec");
      rec.innerHTML = keys(a);
      rec = null;
      msg.textContent = "Saved.";
    });
  }), []);
  return (
    <div className="okk" data-okk="ShortcutRecorder" ref={root}>
      <div
        style={{ padding: "20px 28px", width: "100%", maxWidth: "560px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="[&>*+*]:shadow-[0_-1px_0_var(--line)]" id="scl">
          <div className="cf-shortcut flex items-center justify-between gap-3 min-h-13">
            <span
              className="cf-shortcut-t text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            >
              New task
            </span>
            <button
              data-part="record"
              className="cf-shortcut-rec inline-flex items-center gap-2 h-9 min-w-33 py-0 px-2 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover) [&.is-rec]:bg-(--surface-raised) [&.is-rec]:shadow-[0_0_0_1px_var(--control-line)] [&.is-rec]:text-(--ink-strong) [&.is-rec]:before:size-[7px] [&.is-rec]:before:rounded-full [&.is-rec]:before:[background:var(--danger)] [&.is-rec]:before:animate-[cf-caret_1s_steps(1)_infinite]"
              type="button"
            >
              <span className="cf-keys inline-flex items-center gap-1">
                <span
                  className="cf-key-c inline-grid items-center justify-items-center min-w-6.5 h-6.5 py-0 px-1.5 rounded-[4px] bg-(--surface-raised) text-[12px]/none font-medium font-(family-name:--font-mono) text-(--ink-strong) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [&&]:shadow-[0_0_0_1px_var(--line),0_1px_0_var(--line)]"
                >
                  ⌘
                </span>
                <span
                  className="cf-key-c inline-grid items-center justify-items-center min-w-6.5 h-6.5 py-0 px-1.5 rounded-[4px] bg-(--surface-raised) text-[12px]/none font-medium font-(family-name:--font-mono) text-(--ink-strong) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [&&]:shadow-[0_0_0_1px_var(--line),0_1px_0_var(--line)]"
                >
                  N
                </span>
              </span>
            </button>
          </div>
          <div className="cf-shortcut flex items-center justify-between gap-3 min-h-13">
            <span
              className="cf-shortcut-t text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            >
              Search
            </span>
            <button
              data-part="record"
              className="cf-shortcut-rec inline-flex items-center gap-2 h-9 min-w-33 py-0 px-2 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover) [&.is-rec]:bg-(--surface-raised) [&.is-rec]:shadow-[0_0_0_1px_var(--control-line)] [&.is-rec]:text-(--ink-strong) [&.is-rec]:before:size-[7px] [&.is-rec]:before:rounded-full [&.is-rec]:before:[background:var(--danger)] [&.is-rec]:before:animate-[cf-caret_1s_steps(1)_infinite]"
              type="button"
            >
              <span className="cf-keys inline-flex items-center gap-1">
                <span
                  className="cf-key-c inline-grid items-center justify-items-center min-w-6.5 h-6.5 py-0 px-1.5 rounded-[4px] bg-(--surface-raised) text-[12px]/none font-medium font-(family-name:--font-mono) text-(--ink-strong) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [&&]:shadow-[0_0_0_1px_var(--line),0_1px_0_var(--line)]"
                >
                  ⌘
                </span>
                <span
                  className="cf-key-c inline-grid items-center justify-items-center min-w-6.5 h-6.5 py-0 px-1.5 rounded-[4px] bg-(--surface-raised) text-[12px]/none font-medium font-(family-name:--font-mono) text-(--ink-strong) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [&&]:shadow-[0_0_0_1px_var(--line),0_1px_0_var(--line)]"
                >
                  K
                </span>
              </span>
            </button>
          </div>
          <div className="cf-shortcut flex items-center justify-between gap-3 min-h-13">
            <span
              className="cf-shortcut-t text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            >
              Start timer
            </span>
            <button
              data-part="record"
              className="cf-shortcut-rec inline-flex items-center gap-2 h-9 min-w-33 py-0 px-2 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover) [&.is-rec]:bg-(--surface-raised) [&.is-rec]:shadow-[0_0_0_1px_var(--control-line)] [&.is-rec]:text-(--ink-strong) [&.is-rec]:before:size-[7px] [&.is-rec]:before:rounded-full [&.is-rec]:before:[background:var(--danger)] [&.is-rec]:before:animate-[cf-caret_1s_steps(1)_infinite]"
              type="button"
            >
              Click to record
            </button>
          </div>
        </div>
        <p
          className="text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          id="scm"
          style={{ margin: "10px 0 0", minHeight: "18px" }}
        />
      </div>
    </div>
  );
}
