// @ts-nocheck
"use client";
/* Kbd from Okkernoot, https://okkernoot.dev/lib/#/c/Kbd. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Kbd.css";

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
      <div className="x-kb">
        <ul>
          <li>
            Search<span>
              <kbd data-k="meta">⌘</kbd>
              <kbd data-k="k">K</kbd>
            </span>
          </li>
          <li>
            Save<span>
              <kbd data-k="meta">⌘</kbd>
              <kbd data-k="s">S</kbd>
            </span>
          </li>
          <li>
            Undo<span>
              <kbd data-k="meta">⌘</kbd>
              <kbd data-k="z">Z</kbd>
            </span>
          </li>
          <li>
            One back<span>
              <kbd data-k="shift">⇧</kbd>
              <kbd data-k="tab">Tab</kbd>
            </span>
          </li>
          <li>Close<span><kbd data-k="escape">Esc</kbd></span></li>
        </ul>
      </div>
    </div>
  );
}
