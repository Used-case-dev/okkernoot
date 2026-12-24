// @ts-nocheck
"use client";
/* Menubar from Okkernoot, https://okkernoot.dev/lib/#/c/Menubar. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Menubar.css";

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
      var it = e.target.closest(".cf-menu__item");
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
        <div className="cf-menubar" id="mb" role="menubar">
          <div>
            <button data-part="file" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">File</button>
            <div className="cf-menu" hidden>
              <div data-part="menu-item" className="cf-menu__item">New document<span className="cf-kbd">⌘N</span></div>
              <div data-part="menu-item" className="cf-menu__item">Open<span className="cf-kbd">⌘O</span></div>
              <div data-part="menu-item" className="cf-menu__item">Make a copy</div>
              <hr />
              <div data-part="menu-item" className="cf-menu__item">Export as PDF</div>
              <div data-part="menu-item" className="cf-menu__item">Print<span className="cf-kbd">⌘P</span></div>
            </div>
          </div>
          <div>
            <button data-part="edit" type="button" role="menuitem" aria-haspopup="true" aria-expanded="true">Edit</button>
            <div className="cf-menu">
              <div data-part="menu-item" className="cf-menu__item">Undo<span className="cf-kbd">⌘Z</span></div>
              <div data-part="menu-item" className="cf-menu__item" aria-disabled="true">Again<span className="cf-kbd">⇧⌘Z</span></div>
              <hr />
              <div data-part="menu-item" className="cf-menu__item">Cut<span className="cf-kbd">⌘X</span></div>
              <div data-part="menu-item" className="cf-menu__item on">Copy<span className="cf-kbd">⌘C</span></div>
              <div data-part="menu-item" className="cf-menu__item">Paste<span className="cf-kbd">⌘V</span></div>
              <hr />
              <div data-part="menu-item" className="cf-menu__item">Find and replace<span className="cf-kbd">⌘F</span></div>
            </div>
          </div>
          <div>
            <button data-part="view" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">View</button>
            <div className="cf-menu" hidden>
              <div data-part="menu-item" className="cf-menu__item" data-tick="">
                <span className="tick">✓</span>Sidebar<span className="cf-kbd">⌘\</span>
              </div>
              <div data-part="menu-item" className="cf-menu__item" data-tick=""><span className="tick" />Count words</div>
              <div data-part="menu-item" className="cf-menu__item" data-tick=""><span className="tick">✓</span>Comments</div>
              <hr />
              <div data-part="menu-item" className="cf-menu__item">Zoom in<span className="cf-kbd">⌘+</span></div>
              <div data-part="menu-item" className="cf-menu__item">Zoom out<span className="cf-kbd">⌘-</span></div>
            </div>
          </div>
          <div>
            <button
              data-part="insert"
              type="button"
              role="menuitem"
              aria-haspopup="true"
              aria-expanded="false"
            >
              Insert
            </button>
            <div className="cf-menu" hidden>
              <div data-part="menu-item" className="cf-menu__item">Image</div>
              <div data-part="menu-item" className="cf-menu__item">Table</div>
              <div data-part="menu-item" className="cf-menu__item">Task list</div>
              <div data-part="menu-item" className="cf-menu__item">Code</div>
            </div>
          </div>
          <div>
            <button data-part="help" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">Help</button>
            <div className="cf-menu" hidden>
              <div data-part="menu-item" className="cf-menu__item">Shortcuts<span className="cf-kbd">?</span></div>
              <div data-part="menu-item" className="cf-menu__item">What is new</div>
              <div data-part="menu-item" className="cf-menu__item">Contact</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
