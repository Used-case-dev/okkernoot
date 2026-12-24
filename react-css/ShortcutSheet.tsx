// @ts-nocheck
"use client";
/* ShortcutSheet from Okkernoot, https://okkernoot.dev/lib/#/c/ShortcutSheet. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ShortcutSheet.css";

export function ShortcutSheet() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var G = [
      [
        "General",
        [
          ["Search", "⌘ K"],
          ["Shortcuts", "?"],
          ["Settings", "⌘ ,"],
          ["Sidebar", "⌘ \\"],
        ],
      ],
      [
        "Tasks",
        [
          ["New task", "N"],
          ["Finish", "⌘ ↵"],
          ["Assign", "A"],
          ["Deadline", "D"],
        ],
      ],
      [
        "Go to",
        [
          ["Dashboard", "G D"],
          ["Schedule", "G R"],
          ["Customers", "G K"],
        ],
      ],
      [
        "Text",
        [
          ["Bold", "⌘ B"],
          ["Italic", "⌘ I"],
          ["Link", "⌘ K"],
          ["Task list", "⌘ ⇧ 7"],
        ],
      ],
    ];
    var C = query("#ssc"),
      q = query("#ssq");
    function draw() {
      var s = q.value.trim().toLowerCase();
      C.innerHTML =
        G.map(function (g) {
          var rows = g[1].filter(function (r) {
            return !s || r[0].toLowerCase().indexOf(s) > -1;
          });
          if (!rows.length) return "";
          return (
            '<div><div class="cf-meta">' +
            g[0] +
            "</div>" +
            rows
              .map(function (r) {
                var k = r[0].toLowerCase().indexOf(s),
                  t = s
                    ? r[0].slice(0, k) + "<mark>" + r[0].slice(k, k + s.length) + "</mark>" + r[0].slice(k + s.length)
                    : r[0];
                return (
                  '<div class="cf-shortcuts__row"><span>' +
                  t +
                  '</span><span class="cf-keys">' +
                  r[1]
                    .split(" ")
                    .map(function (x) {
                      return '<span class="cf-key-c">' + x + "</span>";
                    })
                    .join("") +
                  "</span></div>"
                );
              })
              .join("") +
            "</div>"
          );
        }).join("") || '<p class="cf-item__s">No shortcut with "' + q.value.replace(/</g, "&lt;") + '".</p>';
    }
    q.addEventListener("input", draw);
    draw();
  }), []);
  return (
    <div className="okk" data-okk="ShortcutSheet" ref={root}>
      <div
        style={{ position: "relative", minHeight: "max(480px, 100vh)", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", placeItems: "center", padding: "20px" }}
      >
        <div className="cf-scrim" />
        <div className="cf-dialog cf-shortcuts" role="dialog" aria-label="Shortcuts">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div className="cf-h2" style={{ margin: "0 auto 0 0" }}>Shortcuts</div>
            <label className="cf-search" style={{ width: "200px" }}>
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
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                data-part="search-shortcut"
                className="cf-input"
                id="ssq"
                placeholder="Search"
                aria-label="Search a shortcut"
              />
            </label>
          </div>
          <div className="cf-shortcuts__cols" id="ssc" />
        </div>
      </div>
    </div>
  );
}
