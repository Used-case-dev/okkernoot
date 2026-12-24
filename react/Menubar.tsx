// @ts-nocheck
"use client";
/* Menubar from Okkernoot, https://okkernoot.dev/lib/#/c/Menubar. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Menubar() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var mb = query("#mb"),
      tops = [].slice.call(mb.children),
      openI = 1,
      since = 0;
    function show(i) {
      if (i !== openI) since = Date.now();
      openI = i;
      tops.forEach(function (t, k) {
        var on = k === i;
        t.querySelector("button").setAttribute("aria-expanded", on);
        t.querySelector(".cf-menu").hidden = !on;
      });
    }
    mb.addEventListener("click", function (e) {
      var b = e.target.closest("[role=menuitem]");
      if (b) {
        var i = tops.indexOf(b.parentNode);
        // hovering already opened it a moment ago: this click means open, not close
        show(openI === i && Date.now() - since > 400 ? -1 : i);
        return;
      }
      var it = e.target.closest(".cf-menu-item");
      if (!it) return;
      if (it.hasAttribute("data-tick")) {
        var t = it.querySelector(".tick");
        t.textContent = t.textContent ? "" : "✓";
        return;
      }
      show(-1);
    });
    mb.addEventListener("mouseover", function (e) {
      var b = e.target.closest("[role=menuitem]");
      if (b && openI > -1) show(tops.indexOf(b.parentNode));
    });
    onPage(document, "click", function (e) {
      if (!mb.contains(e.target)) show(-1);
    });
    onPage(document, "keydown", function (e) {
      if (openI < 0) return;
      if (e.key === "ArrowRight") show((openI + 1) % tops.length);
      if (e.key === "ArrowLeft") show((openI - 1 + tops.length) % tops.length);
      if (e.key === "Escape") show(-1);
    });
  }), []);
  return (
    <div className="okk" data-okk="Menubar" ref={root}>
      <div
        style={{ padding: "18px 22px", width: "100%", maxWidth: "332px", margin: "0 auto", boxSizing: "border-box", minHeight: "313px" }}
      >
        <div
          className="cf-menubar relative inline-flex items-center gap-0.5 p-[3px] rounded-(--radius-md) [&>div>button]:py-0 [&>div>button]:px-2.5 [&>div>button]:rounded-[6px] [&>div>button]:border-0 [&>div>button]:text-[13.5px]/[20px] [&>div>button]:h-7 [&>div>button]:bg-transparent [&>div>button]:bg-none [&>div>button]:font-medium [&>div>button]:font-(family-name:--font-sans) [&>div>button]:text-(--ink) [&>div>button]:cursor-default [&>div>button]:[transition:background-color_var(--dur-fast)] [&>div>button]:[font-feature-settings:normal] [&>div>button:hover]:bg-(--surface-hover) [&>div>button[aria-expanded=true]]:bg-(--surface-hover)"
          id="mb"
          role="menubar"
        >
          <div className="relative">
            <button data-part="file" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">File</button>
            <div
              className="cf-menu absolute left-0 top-[calc(100%_+_6px)] z-20 w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px] [&[hidden]]:hidden max-[480px]:[.cf-menubar>div:last-child_&]:left-auto max-[480px]:[.cf-menubar>div:last-child_&]:right-0 max-[480px]:[.cf-menubar>div:nth-last-child(2)_&]:-left-23 max-[480px]:[.cf-menubar>div:nth-last-child(3)_&]:-left-12"
              hidden
            >
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                New document<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘N
                </span>
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Open<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘O
                </span>
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Make a copy
              </div>
              <hr className="h-px my-1.5 mx-1 border-0 [background:var(--line)]" />
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Export as PDF
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Print<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘P
                </span>
              </div>
            </div>
          </div>
          <div className="relative">
            <button data-part="edit" type="button" role="menuitem" aria-haspopup="true" aria-expanded="true">Edit</button>
            <div
              className="cf-menu absolute left-0 top-[calc(100%_+_6px)] z-20 w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px] [&[hidden]]:hidden max-[480px]:[.cf-menubar>div:last-child_&]:left-auto max-[480px]:[.cf-menubar>div:last-child_&]:right-0 max-[480px]:[.cf-menubar>div:nth-last-child(2)_&]:-left-23 max-[480px]:[.cf-menubar>div:nth-last-child(3)_&]:-left-12"
            >
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Undo<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘Z
                </span>
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                aria-disabled="true"
              >
                Again<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⇧⌘Z
                </span>
              </div>
              <hr className="h-px my-1.5 mx-1 border-0 [background:var(--line)]" />
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Cut<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘X
                </span>
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) bg-(--surface-hover) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Copy<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘C
                </span>
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Paste<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘V
                </span>
              </div>
              <hr className="h-px my-1.5 mx-1 border-0 [background:var(--line)]" />
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Find and replace<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘F
                </span>
              </div>
            </div>
          </div>
          <div className="relative">
            <button data-part="view" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">View</button>
            <div
              className="cf-menu absolute left-0 top-[calc(100%_+_6px)] z-20 w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px] [&[hidden]]:hidden max-[480px]:[.cf-menubar>div:last-child_&]:left-auto max-[480px]:[.cf-menubar>div:last-child_&]:right-0 max-[480px]:[.cf-menubar>div:nth-last-child(2)_&]:-left-23 max-[480px]:[.cf-menubar>div:nth-last-child(3)_&]:-left-12"
              hidden
            >
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                data-tick=""
              >
                <span className="tick inline-grid items-center justify-items-center w-4 text-(--ink-strong)">✓</span>Sidebar<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘\
                </span>
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                data-tick=""
              >
                <span className="tick inline-grid items-center justify-items-center w-4 text-(--ink-strong)" />Count words
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                data-tick=""
              >
                <span className="tick inline-grid items-center justify-items-center w-4 text-(--ink-strong)">✓</span>Comments
              </div>
              <hr className="h-px my-1.5 mx-1 border-0 [background:var(--line)]" />
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Zoom in<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘+
                </span>
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Zoom out<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ⌘-
                </span>
              </div>
            </div>
          </div>
          <div className="relative">
            <button
              data-part="insert"
              type="button"
              role="menuitem"
              aria-haspopup="true"
              aria-expanded="false"
            >
              Insert
            </button>
            <div
              className="cf-menu absolute left-0 top-[calc(100%_+_6px)] z-20 w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px] [&[hidden]]:hidden max-[480px]:[.cf-menubar>div:last-child_&]:left-auto max-[480px]:[.cf-menubar>div:last-child_&]:right-0 max-[480px]:[.cf-menubar>div:nth-last-child(2)_&]:-left-23 max-[480px]:[.cf-menubar>div:nth-last-child(3)_&]:-left-12"
              hidden
            >
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Image
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Table
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Task list
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Code
              </div>
            </div>
          </div>
          <div className="relative">
            <button data-part="help" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">Help</button>
            <div
              className="cf-menu absolute left-0 top-[calc(100%_+_6px)] z-20 w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px] [&[hidden]]:hidden max-[480px]:[.cf-menubar>div:last-child_&]:left-auto max-[480px]:[.cf-menubar>div:last-child_&]:right-0 max-[480px]:[.cf-menubar>div:nth-last-child(2)_&]:-left-23 max-[480px]:[.cf-menubar>div:nth-last-child(3)_&]:-left-12"
              hidden
            >
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Shortcuts<span
                  className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
                >
                  ?
                </span>
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                What is new
              </div>
              <div
                data-part="menu-item"
                className="cf-menu-item flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              >
                Contact
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
