// @ts-nocheck
"use client";
/* Kbd from Okkernoot, https://okkernoot.dev/lib/#/c/Kbd. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Kbd() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ onPage }) => {
    var w = document.currentScript.previousElementSibling, mac = /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent);
    /* Everybody gets the names of his own keyboard. */
    if (!mac) w.querySelectorAll('[data-k="meta"]').forEach(function (k) { k.textContent = "Ctrl"; });
    /* The keys go down when you press them. */
    function lit(e, on) { var n = e.key === "Control" ? "meta" : e.key.toLowerCase(); w.querySelectorAll("kbd").forEach(function (k) { if (k.dataset.k === n) k.classList.toggle("is-on", on); }); }
    onPage(window, "keydown", function (e) { lit(e, true); }); onPage(window, "keyup", function (e) { lit(e, false); if (e.key === "Meta") w.querySelectorAll(".is-on").forEach(function (k) { k.classList.remove("is-on"); }); }); onPage(window, "blur", function () { w.querySelectorAll(".is-on").forEach(function (k) { k.classList.remove("is-on"); }); });
  }), []);
  return (
    <div className="okk" data-okk="Kbd" ref={root}>
      <div
        className="grid gap-3 w-[min(420px,100%)] my-0 mx-auto p-8 text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal] [&_kbd]:px-2 [&_kbd]:rounded-[8px] [&_kbd]:text-[14px]/[20px] [&_kbd]:relative [&_kbd]:inline-grid [&_kbd]:items-center [&_kbd]:justify-items-center [&_kbd]:min-w-7.5 [&_kbd]:h-7.5 [&_kbd]:ml-1 [&_kbd]:pt-0 [&_kbd]:pb-px [&_kbd]:bg-(--surface-raised) [&_kbd]:shadow-[inset_0_0_0_1px_var(--line),inset_0_-2.5px_0_var(--surface-chip)] [&_kbd]:font-medium [&_kbd]:font-(family-name:--font-sans) [&_kbd]:tracking-normal [&_kbd]:transition-[translate,box-shadow] [&_kbd]:duration-100 [&_kbd]:ease-[ease] [&_kbd.is-on]:[translate:0_1.5px] [&_kbd.is-on]:bg-(--action) [&_kbd.is-on]:shadow-none [&_kbd.is-on]:text-(--on-action)"
      >
        <ul className="grid gap-1 m-0 p-0 list-none">
          <li className="flex items-center justify-between gap-4 min-h-11">
            Search<span>
              <kbd data-k="meta">⌘</kbd>
              <kbd data-k="k">K</kbd>
            </span>
          </li>
          <li className="flex items-center justify-between gap-4 min-h-11">
            Save<span>
              <kbd data-k="meta">⌘</kbd>
              <kbd data-k="s">S</kbd>
            </span>
          </li>
          <li className="flex items-center justify-between gap-4 min-h-11">
            Undo<span>
              <kbd data-k="meta">⌘</kbd>
              <kbd data-k="z">Z</kbd>
            </span>
          </li>
          <li className="flex items-center justify-between gap-4 min-h-11">
            One back<span>
              <kbd data-k="shift">⇧</kbd>
              <kbd data-k="tab">Tab</kbd>
            </span>
          </li>
          <li className="flex items-center justify-between gap-4 min-h-11">Close<span><kbd data-k="escape">Esc</kbd></span></li>
        </ul>
      </div>
    </div>
  );
}
