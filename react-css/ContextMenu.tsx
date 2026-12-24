// @ts-nocheck
"use client";
/* ContextMenu from Okkernoot, https://okkernoot.dev/lib/#/c/ContextMenu. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ContextMenu.css";

export function ContextMenu() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var a = query("#cx"),
      m = query("#cxm");
    if (a.clientWidth < 640) {
      m.classList.add("is-narrow");
      m.style.left = "16px";
      m.style.top = "130px";
      m.querySelector(".has-sub").classList.remove("is-open");
    }
    function close() {
      m.hidden = true;
      a.querySelectorAll(".cf-filecard").forEach(function (f) {
        f.classList.remove("is-on");
      });
      m.querySelectorAll(".is-open").forEach(function (x) {
        x.classList.remove("is-open");
      });
    }
    a.addEventListener("contextmenu", function (e) {
      var f = e.target.closest(".cf-filecard");
      if (!f) return;
      e.preventDefault();
      close();
      f.classList.add("is-on");
      m.hidden = false;
      var r = a.getBoundingClientRect(),
        x = e.clientX - r.left,
        y = e.clientY - r.top,
        mw = 240,
        mh = m.offsetHeight;
      x = Math.min(x, r.width - mw - 8);
      y = Math.min(y, r.height - mh - 8);
      m.style.left = Math.max(8, x) + "px";
      m.style.top = Math.max(8, y) + "px";
      m.classList.toggle("is-left", x + mw + 210 > r.width && x > 220);
      m.classList.toggle("is-narrow", r.width < 640);
    });
    m.addEventListener("mouseover", function () {
      m.querySelectorAll(".is-open").forEach(function (x) {
        x.classList.remove("is-open");
      });
    });
    m.addEventListener("click", function (e) {
      if (e.target.closest(".cf-menu__item:not(.has-sub)")) close();
    });
    onPage(document, "click", function (e) {
      if (!m.contains(e.target)) close();
    });
    onPage(document, "keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }), []);
  return (
    <div className="okk" data-okk="ContextMenu" ref={root}>
      <div
        className="cf-ctxarea"
        id="cx"
        style={{ height: "420px", width: "100%", maxWidth: "794px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-meta" style={{ marginBottom: "14px" }}>Right click on a file</div>
        <div className="cf-files">
          <div className="cf-filecard" tabIndex={0}>
            <i style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/photos/sun-woman.jpg)" }} />
            <b>summer-hero.jpg</b>
            <small>2.4 MB</small>
          </div>
          <div className="cf-filecard is-on" tabIndex={0}>
            <i style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/photos/cafe-latte.jpg)" }} />
            <b>menu-winter.jpg</b>
            <small>1.1 MB</small>
          </div>
          <div className="cf-filecard" tabIndex={0}>
            <i style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/chair.jpg)" }} />
            <b>stoel-eiken.jpg</b>
            <small>860 kB</small>
          </div>
          <div className="cf-filecard" tabIndex={0}>
            <i style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/photos/home-living.jpg)" }} />
            <b>woonkamer.jpg</b>
            <small>3.0 MB</small>
          </div>
          <div className="cf-filecard" tabIndex={0}>
            <i style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/plant.jpg)" }} />
            <b>office-plant.jpg</b>
            <small>740 kB</small>
          </div>
        </div>
        <div className="cf-ctx" id="cxm" style={{ left: "330px", top: "150px" }}>
          <div className="cf-menu">
            <div data-part="menu-item" className="cf-menu__item" role="menuitem">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 4h6v6M20 4l-8 8M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
              </svg>Open
            </div>
            <div data-part="menu-item" className="cf-menu__item" role="menuitem">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3" />
              </svg>Rename<span className="cf-kbd">R</span>
            </div>
            <div data-part="menu-item" className="cf-menu__item" role="menuitem">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="8" y="8" width="12" height="12" rx="2.5" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
              </svg>Duplicate<span className="cf-kbd">⌘D</span>
            </div>
            <div
              data-part="menu-item"
              className="cf-menu__item has-sub is-open"
              role="menuitem"
              aria-haspopup="true"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>Move to{" "}<div className="cf-menu__sub">
                <div className="cf-menu" style={{ width: "200px" }}>
                  <div data-part="menu-item" className="cf-menu__item on">Campaigns</div>
                  <div data-part="menu-item" className="cf-menu__item">Customers</div>
                  <div data-part="menu-item" className="cf-menu__item">Website</div>
                  <div data-part="menu-item" className="cf-menu__item">Archive</div>
                </div>
              </div>
            </div>
            <div data-part="menu-item" className="cf-menu__item" role="menuitem">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"
                />
              </svg>Copy link
            </div>
            <hr />
            <div data-part="menu-item" className="cf-menu__item is-danger" role="menuitem">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
              </svg>Delete<span className="cf-kbd">⌫</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
