// @ts-nocheck
"use client";
/* Toast from Okkernoot, https://okkernoot.dev/lib/#/c/Toast. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Toast() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    query('.cf-toast button').addEventListener('click',function(){this.parentNode.firstChild.data='Task restored';this.remove()});
  }), []);
  return (
    <div className="okk" data-okk="Toast" ref={root}>
      <div
        style={{ padding: "32px 24px", display: "flex", gap: "12px", flexWrap: "wrap", width: "100%", maxWidth: "320px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="cf-toast inline-flex items-center justify-center gap-3 h-10 py-0 px-4 rounded-(--radius-md) bg-(--action) text-[14px]/[20px] text-(--on-action) font-normal shadow-(--shadow-pop) animate-[cf-toast-in_var(--dur-slow)_var(--ease-out)_backwards] [font-feature-settings:normal] [&:has(button)]:pr-1.5"
        >
          Task archived<button
            className="h-7 py-0 px-2 rounded-[4px] border-0 bg-transparent text-[14px]/[20px] font-medium text-(--on-action) opacity-70 cursor-pointer active:scale-97 hover:opacity-100 hover:bg-[rgba(127,127,127,.18)]"
            data-part="undo"
            type="button"
          >
            Undo
          </button>
        </div>
        <div
          className="cf-toast inline-flex items-center justify-center gap-3 h-10 py-0 px-4 rounded-(--radius-md) bg-(--action) text-[14px]/[20px] text-(--on-action) font-normal shadow-(--shadow-pop) animate-[cf-toast-in_var(--dur-slow)_var(--ease-out)_backwards] [font-feature-settings:normal] [&:has(button)]:pr-1.5"
          style={{ animationDelay: ".2s" }}
        >
          Link copied
        </div>
      </div>
    </div>
  );
}
