// @ts-nocheck
"use client";
/* JsonViewer from Okkernoot, https://okkernoot.dev/lib/#/c/JsonViewer. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./JsonViewer.css";

export function JsonViewer() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var J = {
      id: "evt_3Q8x2",
      type: "booking.created",
      created: "2026-12-21T09:12:44Z",
      livemode: true,
      data: {
        booking: {
          id: "bk_118",
          class: "Vinyasa flow",
          starts_at: "2026-12-22T07:30:00+01:00",
          spots_left: 3,
          paid: true,
          member: { name: "Fleur de Boer", email: "fleur@example.com", cards_left: 7 },
          tags: ["morning", "beginner"],
          note: null,
        },
      },
    };
    function esc(s) {
      return String(s).replace(/[&<>]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
      });
    }
    function val(v) {
      if (v === null) return '<span class="z">null</span>';
      if (typeof v === "string") return '<span class="s">"' + esc(v) + '"</span>';
      if (typeof v === "number") return '<span class="n">' + v + "</span>";
      if (typeof v === "boolean") return '<span class="b">' + v + "</span>";
      return node(v);
    }
    function node(o) {
      var arr = Array.isArray(o),
        ks = Object.keys(o),
        op = arr ? "[" : "{",
        cl = arr ? "]" : "}";
      return (
        '<button data-part=expand-or-collapse class="tg" type="button" aria-label="Expand or collapse" aria-expanded="true">▾</button>' +
        op +
        '<span class="dots"> ' +
        ks.length +
        (arr ? " items " : " fields ") +
        "</span><ul>" +
        ks
          .map(function (k, i) {
            return (
              "<li>" +
              (arr ? "" : '<span class="k">"' + k + '"</span>: ') +
              val(o[k]) +
              (i < ks.length - 1 ? "," : "") +
              "</li>"
            );
          })
          .join("") +
        "</ul>" +
        cl
      );
    }
    var b = query("#jvb");
    b.innerHTML = "<ul><li>" + node(J) + "</li></ul>";
    function tog(t) {
      var c = t.getAttribute("aria-expanded") === "true";
      t.setAttribute("aria-expanded", !c);
      t.nextElementSibling.style.display = c ? "inline" : "none";
      t.nextElementSibling.nextElementSibling.style.display = c ? "none" : "";
    }
    b.addEventListener("click", function (e) {
      var t = e.target.closest(".tg");
      if (t) tog(t);
    });
    var tags = b.querySelectorAll(".tg");
    tog(tags[3]);
    tog(tags[4]);
    var c = query("#jv .cf-ib"),
      ic = c.innerHTML;
    c.onclick = function () {
      try {
        navigator.clipboard.writeText(JSON.stringify(J, null, 2));
      } catch (x) {}
      c.dataset.tip = "Copied";
      c.classList.add("is-tip");
      setTimeout(function () {
        c.dataset.tip = "Copy";
        c.classList.remove("is-tip");
      }, 1400);
    };
  }), []);
  return (
    <div className="okk" data-okk="JsonViewer" ref={root}>
      <div
        style={{ padding: "22px 28px", width: "100%", maxWidth: "640px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-meta" style={{ marginBottom: "8px" }}>booking.created</div>
        <div className="cf-json" id="jv">
          <button
            data-part="copy"
            className="cf-ib"
            type="button"
            data-tip="Copy"
            data-tip-align="end"
            aria-label="Copy"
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
              <rect x="8" y="8" width="12" height="12" rx="2.5" />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </svg>
          </button>
          <div id="jvb" />
        </div>
      </div>
    </div>
  );
}
