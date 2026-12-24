// @ts-nocheck
"use client";
/* Dialog from Okkernoot, https://okkernoot.dev/lib/#/c/Dialog. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Dialog.css";

export function Dialog() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var d = query(".cf-dialog"),
      s = query(".cf-scrim"),
      w = d.parentNode,
      b = d.querySelectorAll("button"),
      o = document.createElement("button"); o.dataset.part = "delete-project";
    o.className = "cf-btn cf-btn--soft";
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
        <div className="cf-scrim" />
        <div className="cf-dialog">
          <div className="cf-h2">Delete project?</div>
          <p className="cf-sub" style={{ fontSize: "14px" }}>Project framework and its 11 tasks will be deleted. You cannot undo this.</p>
          <div className="cf-dialog__actions">
            <button data-part="cancel" className="cf-btn">Cancel</button>
            <button data-part="delete" className="cf-btn cf-btn--danger">Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}
