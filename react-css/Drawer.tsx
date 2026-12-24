// @ts-nocheck
"use client";
/* Drawer from Okkernoot, https://okkernoot.dev/lib/#/c/Drawer. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Drawer.css";

export function Drawer() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var d = query("#drw"),
      sh = d.querySelector(".cf-drawer__sheet"),
      b = query("#drwb"),
      y0 = 0,
      dy = 0,
      drag = false;
    function count() {
      var n = d.querySelectorAll(".cf-filter[aria-pressed=true]").length;
      b.textContent = "Show " + (n ? n * 4 + 2 : 31) + " classes";
    }
    function set(o) {
      d.classList.toggle("is-open", o);
      sh.style.transform = "";
    }
    d.querySelectorAll("[data-chips]").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var x = e.target.closest(".cf-filter");
        if (x) {
          x.setAttribute("aria-pressed", x.getAttribute("aria-pressed") !== "true");
          count();
        }
      });
    });
    query("#drwx").onclick = function () {
      d.querySelectorAll(".cf-filter").forEach(function (x) {
        x.setAttribute("aria-pressed", "false");
      });
      count();
    };
    query("#drwo").onclick = function () {
      set(true);
    };
    d.querySelector(".cf-scrim").onclick = function () {
      set(false);
    };
    b.onclick = function () {
      set(false);
    };
    sh.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      drag = true;
      y0 = e.clientY;
      dy = 0;
      sh.setPointerCapture(e.pointerId);
      sh.classList.add("is-drag");
    });
    sh.addEventListener("pointermove", function (e) {
      if (!drag) return;
      dy = Math.max(0, e.clientY - y0);
      sh.style.transform = "translateY(" + dy + "px)";
    });
    sh.addEventListener("pointerup", function () {
      if (!drag) return;
      drag = false;
      sh.classList.remove("is-drag");
      set(dy < 90);
    });
    count();
  }), []);
  return (
    <div className="okk" data-okk="Drawer" ref={root}>
      <div className="cf-screenbox" style={{ padding: "20px", display: "grid", placeItems: "center" }}>
        <div
          className="cf-drawer is-open"
          id="drw"
          style={{ width: "360px", height: "580px", background: "var(--surface-sunk)" }}
        >
          <div style={{ padding: "22px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "14px" }}>
              <div className="cf-h1" style={{ marginRight: "auto" }}>Classes</div>
              <button data-part="filters" className="cf-btn cf-btn--soft" type="button" id="drwo">Filters</button>
            </div>
            <div className="cf-rows">
              <div className="cf-item">
                <div>
                  <div className="cf-item__t">Vinyasa flow</div>
                  <div className="cf-item__s">Tue 07:30, Sanne</div>
                </div>
              </div>
              <div className="cf-item">
                <div>
                  <div className="cf-item__t">Yin yoga</div>
                  <div className="cf-item__s">Tue 19:00, Lina</div>
                </div>
              </div>
              <div className="cf-item">
                <div>
                  <div className="cf-item__t">Hatha for beginners</div>
                  <div className="cf-item__s">Wed 09:00, Sanne</div>
                </div>
              </div>
            </div>
          </div>
          <div className="cf-scrim" />
          <div className="cf-drawer__sheet" role="dialog" aria-label="Filters">
            <div className="cf-drawer__handle" data-part="drawer" data-drag="" />
            <div className="cf-drawer__body">
              <div className="cf-h2" style={{ marginBottom: "16px" }}>Filters</div>
              <div className="cf-meta" style={{ marginBottom: "8px" }}>Kind of class</div>
              <div className="cf-chips" data-chips="" style={{ marginBottom: "18px" }}>
                <button data-part="filter" className="cf-filter" type="button" aria-pressed="true">Vinyasa</button>
                <button data-part="filter" className="cf-filter" type="button" aria-pressed="false">Yin</button>
                <button data-part="filter" className="cf-filter" type="button" aria-pressed="true">Hatha</button>
                <button data-part="filter" className="cf-filter" type="button" aria-pressed="false">Meditation</button>
              </div>
              <div className="cf-meta" style={{ marginBottom: "8px" }}>Time of day</div>
              <div className="cf-chips" data-chips="" style={{ marginBottom: "18px" }}>
                <button data-part="filter" className="cf-filter" type="button" aria-pressed="true">Morning</button>
                <button data-part="filter" className="cf-filter" type="button" aria-pressed="false">Afternoon</button>
                <button data-part="filter" className="cf-filter" type="button" aria-pressed="false">Evening</button>
              </div>
              <div className="cf-meta" style={{ marginBottom: "8px" }}>Level</div>
              <div className="cf-chips" data-chips="">
                <button data-part="filter" className="cf-filter" type="button" aria-pressed="false">Beginner</button>
                <button data-part="filter" className="cf-filter" type="button" aria-pressed="false">Advanced</button>
              </div>
            </div>
            <div className="cf-drawer__foot">
              <button
                data-part="clear"
                className="cf-btn cf-btn--text"
                type="button"
                id="drwx"
                style={{ marginRight: "auto" }}
              >
                Clear
              </button>
              <button data-part="show-classes" className="cf-btn cf-btn--primary" type="button" id="drwb">Show 14 classes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
